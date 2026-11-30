#!/usr/bin/env node
/**
 * verify.mjs — 仓库自检
 *
 * 单一事实来源是各模块的 SKILL.md frontmatter 与正文结构，本脚本只读取、不复制，
 * 避免"清单与实际不一致"这种漂移病。
 *
 * 用法：
 *   node scripts/verify.mjs          人类可读报告
 *   node scripts/verify.mjs --json   机器可读
 *
 * 退出码：0 全通过 / 1 有 error 级问题
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs'
import { join, dirname, resolve, relative } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const JSON_OUT = process.argv.includes('--json')

/** description 长度预算（字符） */
const BUDGET = {
  auto: 110,      // 常驻 catalog 的模块，单个上限
  manual: 90,     // 按需模块，单个上限
  totalAuto: 300, // 常驻总量上限
}

/** 正文长度上限（行） */
const MAX_LINES = {
  module: 150,
  hub: 160,
  tactics: 120,
}

/** 每个模块必须具备的二级标题，且 Verify 必须在 Do not 之前、两者必须在文末 */
const REQUIRED_SECTIONS = ['核心方法', '写作流程', 'Verify', 'Do not']

const results = []
const add = (level, scope, msg) => results.push({ level, scope, msg })
const pass = (scope, msg) => add('pass', scope, msg)
const warn = (scope, msg) => add('warn', scope, msg)
const fail = (scope, msg) => add('error', scope, msg)

/* ---------- 工具 ---------- */

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (name === '.git' || name === 'node_modules') continue
    const p = join(dir, name)
    const st = statSync(p)
    if (st.isDirectory()) walk(p, out)
    else if (name.endsWith('.md')) out.push(p)
  }
  return out
}

function parseFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/)
  if (!m) return null
  const data = {}
  for (const line of m[1].split(/\r?\n/)) {
    const mm = line.match(/^([A-Za-z0-9_-]+):[ \t]*(.*)$/)
    if (!mm) continue
    let v = mm[2].trim()
    if (v.length >= 2 && ((v[0] === '"' && v.at(-1) === '"') || (v[0] === "'" && v.at(-1) === "'"))) {
      v = v.slice(1, -1)
    }
    data[mm[1]] = v
  }
  return { data, body: raw.slice(m[0].length) }
}

/**
 * 取出正文里的二级标题，跳过 fenced code block。
 * 不跳过的话，模板代码块里的 `## 核心方法` 会被当成真标题。
 */
function sectionTitles(body) {
  const out = []
  let fenced = false
  for (const line of body.split(/\r?\n/)) {
    if (/^\s*```/.test(line)) { fenced = !fenced; continue }
    if (fenced) continue
    const m = line.match(/^##\s+(.+?)\s*$/)
    if (m) out.push(m[1])
  }
  return out
}

/* ---------- 发现模块 ---------- */

/**
 * 模块 = 含 SKILL.md 的顶层目录。
 * 这些目录不是模块：scripts/docs 是工具与文档，template 是骨架（它的 frontmatter
 * 故意写成占位符，不参与契约检查）。
 */
const NON_MODULE_DIRS = new Set(['.git', 'node_modules', 'scripts', 'docs', 'template'])

const skillDirs = readdirSync(ROOT)
  .filter((n) => {
    if (NON_MODULE_DIRS.has(n)) return false
    const p = join(ROOT, n)
    return statSync(p).isDirectory() && existsSync(join(p, 'SKILL.md'))
  })
  .sort()

if (skillDirs.length === 0) fail('repo', '没有找到任何模块目录（含 SKILL.md 的子目录）')

const modules = []
for (const dir of skillDirs) {
  const file = join(ROOT, dir, 'SKILL.md')
  const raw = readFileSync(file, 'utf8')
  const fm = parseFrontmatter(raw)
  if (!fm) {
    fail(dir, 'SKILL.md 缺少 frontmatter（--- 包裹的头部）')
    continue
  }
  const { data, body } = fm
  if (!data.name) fail(dir, 'frontmatter 缺少 name')
  if (!data.description) fail(dir, 'frontmatter 缺少 description')

  if (data.name && data.name !== dir) {
    fail(dir, `frontmatter name "${data.name}" 与目录名不一致`)
  }
  if (data.name && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.name)) {
    fail(dir, `name "${data.name}" 不是 kebab-case（只允许小写字母、数字、连字符）`)
  }

  // disable-model-invocation 必须是布尔字面量或不存在；写错会让整个 skill 被丢弃
  let channel = 'auto'
  if ('disable-model-invocation' in data) {
    const v = data['disable-model-invocation']
    if (v === 'true') channel = 'manual'
    else fail(dir, `disable-model-invocation 值非法："${v}"（只接受 true，写 false 应直接删掉该行）`)
  }

  const lines = raw.split(/\r?\n/).length
  modules.push({
    dir,
    name: data.name ?? dir,
    description: data.description ?? '',
    channel,
    file,
    body,
    lines,
    sections: sectionTitles(body),
  })
}

/* ---------- 检查 1：name 唯一 ---------- */

const byName = new Map()
for (const m of modules) {
  if (byName.has(m.name)) fail('repo', `模块名重复：${m.name}（${byName.get(m.name).dir} 与 ${m.dir}）`)
  else byName.set(m.name, m)
}

/* ---------- 检查 2：description 预算 ---------- */

let autoTotal = 0
for (const m of modules) {
  const len = m.description.length
  if (m.channel === 'auto') {
    autoTotal += len
    if (len > BUDGET.auto) fail(m.dir, `description ${len} 字符，超出常驻预算 ${BUDGET.auto}`)
  } else if (len > BUDGET.manual) {
    fail(m.dir, `description ${len} 字符，超出按需预算 ${BUDGET.manual}`)
  }
}
if (autoTotal > BUDGET.totalAuto) {
  fail('repo', `常驻 description 合计 ${autoTotal} 字符，超出总预算 ${BUDGET.totalAuto}`)
} else {
  pass('repo', `常驻 description 合计 ${autoTotal} / ${BUDGET.totalAuto} 字符`)
}

/* ---------- 检查 3：正文长度 ---------- */

for (const m of modules) {
  const limit = m.name === 'writing-hub' ? MAX_LINES.hub : MAX_LINES.module
  if (m.lines > limit) {
    fail(m.dir, `正文 ${m.lines} 行，超出上限 ${limit} 行（该把长清单外置到 references 了）`)
  }
}
pass('repo', `正文长度均在限内（模块 ≤${MAX_LINES.module}，hub ≤${MAX_LINES.hub}）`)

/* ---------- 检查 4：正文结构 ---------- */

for (const m of modules) {
  if (m.name === 'writing-hub') continue // 门面不套模块骨架

  const missing = REQUIRED_SECTIONS.filter((s) => !m.sections.includes(s))
  if (missing.length > 0) {
    fail(m.dir, `缺少必需章节：${missing.join('、')}（见 references/module_contract.md §二）`)
    continue
  }

  // Verify 必须在 Do not 之前，且两者必须是全文最后两节
  const vi = m.sections.indexOf('Verify')
  const di = m.sections.indexOf('Do not')
  if (vi > di) {
    fail(m.dir, '章节顺序错误：Verify 必须在 Do not 之前')
  }
  if (di !== m.sections.length - 1) {
    const after = m.sections.slice(di + 1).join('、')
    fail(m.dir, `Do not 必须是最后一节，其后还有：${after}`)
  }
}
pass('repo', `模块结构检查完成（${REQUIRED_SECTIONS.join(' / ')}）`)

/* ---------- 检查 5：相对引用可解析 ---------- */

/**
 * 引用有两种合法写法：
 *   1. 相对当前文件所在目录（模块正文、reference 之间互引）
 *   2. 相对模块目录（共享件文档里写 `../writing-hub/...`，是给模块看的，
 *      从文档自身位置解析会变成 writing-hub/writing-hub/...）
 * 所以解析失败时，再按"去掉前导 ../ 后的仓库根相对路径"试一次。
 */
function resolves(ref, fromFile) {
  if (existsSync(resolve(dirname(fromFile), ref))) return true
  const rooted = ref.replace(/^(\.\.\/)+/, '')
  return existsSync(resolve(ROOT, rooted))
}

const mdFiles = walk(ROOT)
let refCount = 0
for (const file of mdFiles) {
  const txt = readFileSync(file, 'utf8')
  const rel = relative(ROOT, file)
  for (const m of txt.matchAll(/`(\.\.?\/[^`]+?\.md)`/g)) {
    refCount++
    if (!resolves(m[1], file)) fail(rel, `引用无法解析：${m[1]}`)
  }
}
pass('repo', `相对引用 ${refCount} 处全部可解析`)

/* ---------- 检查 6：路由表与磁盘目录一致 ---------- */

/**
 * 路由的唯一出处是 routing_table.md，不是门面正文。
 * 所以这里检查的是路由表，门面只负责指路。
 * 平台自带 skill 不算本地模块：装了才有，没装就该走兜底（约定 doubao-* 为平台自带）。
 */
const PLATFORM_SKILL = /^doubao-/

const hub = modules.find((m) => m.name === 'writing-hub')
if (!hub) fail('repo', '缺少 writing-hub 模块')

const routingPath = join(ROOT, 'writing-hub', 'references', 'routing_table.md')
let routingRows = []
if (!existsSync(routingPath)) {
  fail('writing-hub', '缺少 references/routing_table.md（路由唯一出处）')
} else {
  const txt = readFileSync(routingPath, 'utf8')
  // 只认模块清单表：行首是 `模块名` 且第二列是「自动」或「按需」
  for (const line of txt.split(/\r?\n/)) {
    const m = line.match(/^\|\s*`([a-z0-9-]+)`\s*\|\s*(自动|按需)\s*\|/)
    if (m) routingRows.push({ name: m[1], channel: m[2] === '自动' ? 'auto' : 'manual' })
  }

  const localNames = modules.map((m) => m.name).filter((n) => n !== 'writing-hub')
  const listed = routingRows.map((r) => r.name)

  const missingInTable = localNames.filter((n) => !listed.includes(n))
  const missingOnDisk = listed.filter((n) => !byName.has(n))
  if (missingInTable.length > 0) fail('routing_table.md', `路由表漏了磁盘上的模块：${missingInTable.join('、')}`)
  if (missingOnDisk.length > 0) fail('routing_table.md', `路由表列了磁盘上没有的模块：${missingOnDisk.join('、')}`)

  // 通道声明必须与 frontmatter 一致，否则用户按表操作会撞 "not available"
  for (const r of routingRows) {
    const mod = byName.get(r.name)
    if (mod && mod.channel !== r.channel) {
      fail('routing_table.md',
        `${r.name} 通道标注为「${r.channel === 'auto' ? '自动' : '按需'}」，` +
        `但 frontmatter 实际是「${mod.channel === 'auto' ? '自动' : '按需'}」`)
    }
  }

  // 正文路径列必须能解析
  for (const line of txt.split(/\r?\n/)) {
    const m = line.match(/^\|\s*`([a-z0-9-]+)`\s*\|\s*(?:自动|按需)\s*\|\s*`([^`]+)`/)
    if (!m) continue
    if (!resolves(m[2], routingPath)) {
      fail('routing_table.md', `${m[1]} 的正文路径无法解析：${m[2]}`)
    }
  }

  if (missingInTable.length === 0 && missingOnDisk.length === 0) {
    pass('routing_table.md', `路由表 ${listed.length} 个模块与磁盘一致，通道标注相符`)
  }
}

/* ---------- 检查 11：每个模块都要有按文体路由的触发词行 ---------- */

/**
 * 检查 6 只保证「模块出现在清单里」，不保证「用户说出来时能判到它」。
 * 模型实际用来做判定的是 §二「按文体路由」：模块进了清单却没进 §二，
 * 用户提需求时门面查不到关键词，会静默落进兜底——模块建了但永不触发，
 * 而且没有任何报错。这是加模块最容易漏、也最难发现的一步。
 */
if (existsSync(routingPath)) {
  const txt = readFileSync(routingPath, 'utf8')
  const sec2 = txt.split(/^## 二、/m)[1]?.split(/^## /m)[0] ?? ''
  if (!sec2.trim()) {
    fail('routing_table.md', '缺少「## 二、按文体路由」一节（模型靠它判文体）')
  } else {
    const noRow = modules
      .filter((m) => m.name !== 'writing-hub')
      .filter((m) => !sec2.includes('`' + m.name + '`'))
      .map((m) => m.name)
    if (noRow.length > 0) {
      fail('routing_table.md',
        `「按文体路由」没有这些模块的触发词行：${noRow.join('、')}` +
        '（模块在清单里但判不到，会静默落进兜底）')
    } else {
      pass('routing_table.md', `按文体路由覆盖全部 ${modules.length - 1} 个模块`)
    }
  }
}

/* ---------- 检查 7：根目录文档引用的路径存在 ---------- */

for (const doc of ['README.md', 'AGENTS.md']) {
  const p = join(ROOT, doc)
  if (!existsSync(p)) continue
  const txt = readFileSync(p, 'utf8')
  let n = 0
  // 反引号里的仓库内相对路径（含目录），逐个检查
  for (const m of txt.matchAll(/`((?:docs|scripts|template|writing-hub)\/[^`\s]+)`/g)) {
    n++
    if (!existsSync(join(ROOT, m[1]))) fail(doc, `引用了不存在的路径：${m[1]}`)
  }
  if (n > 0) pass(doc, `${n} 处仓库内路径引用均存在`)
}

/* ---------- 检查 8：版本号一致 ---------- */

let pkgVersion = null
if (existsSync(join(ROOT, 'package.json'))) {
  pkgVersion = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version
  const changelogPath = join(ROOT, 'CHANGELOG.md')
  if (!existsSync(changelogPath)) {
    fail('CHANGELOG.md', '缺少 CHANGELOG.md（版本历史的唯一出处）')
  } else if (!readFileSync(changelogPath, 'utf8').includes(pkgVersion)) {
    fail('CHANGELOG.md', `没有当前版本号 ${pkgVersion} 的条目`)
  } else {
    pass('repo', `版本号 ${pkgVersion} 与 CHANGELOG 一致`)
  }
}

/* ---------- 检查 9：经验层 ---------- */

/**
 * 经验层（references/tactics.md）是追加式容器，格式不统一就会退化成随笔集。
 * 这里强制四件事：
 *   1. 有 tactics.md 的模块，正文必须有一句指针——否则文件存在但没人读
 *   2. 每条经验必须是 `### 标题` + 五个字段（场景/做法/为什么/来源/验证）
 *   3. 单文件 ≤ MAX_LINES.tactics 行（只限主文件；拆出来的 tactics-*.md 不限行）
 *   4. 拆出来的 tactics-*.md 里的条目，同样要过字段检查——
 *      否则一拆分就等于逃出了校验，经验层会从这里开始烂
 */
const TACTIC_FIELDS = ['场景', '做法', '为什么', '来源', '验证']

let tacticsCount = 0
let tacticsEntries = 0
for (const m of modules) {
  const tp = join(ROOT, m.dir, 'references', 'tactics.md')
  if (!existsSync(tp)) continue
  tacticsCount++

  const txt = readFileSync(tp, 'utf8')
  const tlines = txt.split(/\r?\n/).length
  if (tlines > MAX_LINES.tactics) {
    fail(m.dir, `references/tactics.md ${tlines} 行，超出上限 ${MAX_LINES.tactics} 行（按子场景拆分）`)
  }

  // 正文指针
  if (!/references\/tactics\.md/.test(m.body)) {
    fail(m.dir, '有 references/tactics.md，但 SKILL.md 正文没有指向它的指针（文件存在也不会被读）')
  }

  // 条目字段：主文件 + 所有 tactics-*.md 拆分文件
  const refDir = join(ROOT, m.dir, 'references')
  const parts = readdirSync(refDir).filter((f) => /^tactics-.*\.md$/.test(f)).sort()
  for (const file of ['tactics.md', ...parts]) {
    const body = file === 'tactics.md' ? txt : readFileSync(join(refDir, file), 'utf8')
    const entries = []
    let cur = null
    for (const line of body.split(/\r?\n/)) {
      const h = line.match(/^###\s+(.+?)\s*$/)
      if (h) { if (cur) entries.push(cur); cur = { title: h[1], fields: [] }; continue }
      if (/^##\s+/.test(line) && cur) { entries.push(cur); cur = null; continue }
      if (!cur) continue
      const f = line.match(/^-\s+\*\*(.+?)\*\*/)
      if (f) cur.fields.push(f[1])
    }
    if (cur) entries.push(cur)

    if (entries.length === 0) {
      fail(m.dir, `references/${file} 没有任何 \`### 条目\`（空文件不如删掉）`)
    }
    for (const e of entries) {
      tacticsEntries++
      const missing = TACTIC_FIELDS.filter((f) => !e.fields.includes(f))
      if (missing.length > 0) {
        fail(m.dir, `经验条目「${e.title}」（${file}）缺少字段：${missing.join('、')}（见 references/experience_layer.md §三）`)
      }
    }
  }
}
if (tacticsCount > 0) {
  pass('repo', `经验层 ${tacticsCount} 个模块、${tacticsEntries} 条经验，字段齐全`)
}

/* ---------- 检查 10：经验层规则被引用 ---------- */

const contractPath = join(ROOT, 'writing-hub', 'references', 'module_contract.md')
const experiencePath = join(ROOT, 'writing-hub', 'references', 'experience_layer.md')
if (!existsSync(experiencePath)) {
  fail('writing-hub', '缺少 references/experience_layer.md（经验往哪加的规则）')
} else if (existsSync(contractPath)) {
  const ct = readFileSync(contractPath, 'utf8')
  if (!ct.includes('experience_layer.md')) {
    fail('module_contract.md', '没有指向 experience_layer.md（模块不知道经验该往哪加）')
  } else {
    pass('repo', '经验层规则已接入模块契约')
  }
}

/* ---------- 检查 12：文档里的模块/目录数量不能写死错 ---------- */

/**
 * 加一个模块要改 12 处「九个模块」「十个目录」，漏一处就永久说谎，
 * 而且没有任何报错。这里把数量变成可校验的：凡是在这几个面向使用者的文件里
 * 写了「N 个模块 / N 个目录」，N 必须等于磁盘真实数量。
 * CHANGELOG 不检查——它记录的是历史，当时的数字本就该是旧的。
 */
const CN_DIGIT = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10,
  十一: 11, 十二: 12, 十三: 13, 十四: 14, 十五: 15 }

const realModules = modules.length - 1 // 不含 writing-hub 门面
const realDirs = modules.length // 含门面

const countDocs = [
  'README.md',
  'AGENTS.md',
  'package.json',
  'writing-hub/SKILL.md',
  'docs/install.md',
  'docs/personalize.md',
].filter((f) => existsSync(join(ROOT, f)))

let countChecked = 0
for (const doc of countDocs) {
  const txt = readFileSync(join(ROOT, doc), 'utf8')
  // 负向后顾排除「每一个模块」「任一个目录」这类泛指——它们不是数量断言
  for (const m of txt.matchAll(/(?<![每任某这那单])([0-9]+|[一二三四五六七八九十]+)\s*个\s*(文体)?(模块|目录)/g)) {
    const raw = m[1]
    const n = /^[0-9]+$/.test(raw) ? Number(raw) : CN_DIGIT[raw]
    if (n === undefined) continue
    countChecked++
    const isDir = m[3] === '目录'
    const want = isDir ? realDirs : realModules
    if (n !== want) {
      fail(doc, `写了「${raw} 个${m[2] ?? ''}${m[3]}」，实际是 ${want} 个` +
        (isDir ? '（含 writing-hub 门面）' : '（不含 writing-hub 门面）'))
    }
  }
}
if (countChecked > 0) pass('repo', `${countChecked} 处模块/目录数量表述与磁盘一致`)

/* ---------- 输出 ---------- */

const errors = results.filter((r) => r.level === 'error')
const warns = results.filter((r) => r.level === 'warn')

if (JSON_OUT) {
  console.log(JSON.stringify({
    ok: errors.length === 0,
    version: pkgVersion,
    modules: modules.map(({ body, sections, ...rest }) => rest),
    results,
  }, null, 2))
} else {
  const icon = { pass: '  ok  ', warn: ' warn ', error: ' FAIL ' }
  for (const r of results) {
    console.log(`[${icon[r.level]}] ${r.scope.padEnd(20)} ${r.msg}`)
  }
  console.log('')
  console.log(`模块 ${modules.length} 个：` + modules.map((m) => `${m.name}(${m.channel}, ${m.lines}行)`).join('  '))
  console.log('')
  if (errors.length === 0 && warns.length === 0) {
    console.log('全部检查通过。')
  } else {
    console.log(`${errors.length} 个错误，${warns.length} 个警告。`)
  }
}

process.exit(errors.length === 0 ? 0 : 1)
