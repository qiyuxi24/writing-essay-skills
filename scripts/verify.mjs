#!/usr/bin/env node
/**
 * verify.mjs — 仓库自检
 *
 * 单一事实来源是各模块的 SKILL.md frontmatter，本脚本只读取、不复制，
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

/* ---------- 发现模块 ---------- */

const skillDirs = readdirSync(ROOT)
  .filter((n) => {
    if (n === '.git' || n === 'node_modules' || n === 'scripts' || n === 'docs') return false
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
  const { data } = fm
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

  modules.push({ dir, name: data.name ?? dir, description: data.description ?? '', channel, file })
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

/* ---------- 检查 3：相对引用可解析 ---------- */

const mdFiles = walk(ROOT)
let refCount = 0
for (const file of mdFiles) {
  const txt = readFileSync(file, 'utf8')
  const rel = relative(ROOT, file)
  for (const m of txt.matchAll(/`(\.\.?\/[^`]+?\.md)`/g)) {
    refCount++
    const target = resolve(dirname(file), m[1])
    if (!existsSync(target)) fail(rel, `引用无法解析：${m[1]}`)
  }
}
pass('repo', `相对引用 ${refCount} 处全部可解析`)

/* ---------- 检查 4：hub 表格里的模块都真实存在 ---------- */

/**
 * 平台自带的 skill 不算本地模块：装了才有，没装就该走兜底。
 * 约定：doubao-* 是豆包平台官方 skill，不在本仓库内。
 */
const PLATFORM_SKILL = /^doubao-/

const hub = modules.find((m) => m.name === 'writing-hub')
if (!hub) {
  fail('repo', '缺少 writing-hub 模块')
} else {
  const txt = readFileSync(hub.file, 'utf8')
  const referenced = new Set()
  const platformRefs = new Set()
  for (const m of txt.matchAll(/`([a-z0-9-]+-writing)`/g)) {
    if (PLATFORM_SKILL.test(m[1])) platformRefs.add(m[1])
    else referenced.add(m[1])
  }
  for (const name of referenced) {
    if (!byName.has(name)) fail('writing-hub', `正文引用了不存在的模块：${name}`)
  }
  if (referenced.size > 0) pass('writing-hub', `引用的 ${referenced.size} 个本地模块均存在`)
  if (platformRefs.size > 0) {
    pass('writing-hub', `另有 ${platformRefs.size} 个平台自带 skill 引用（不要求本地存在）`)
  }
}

/* ---------- 检查 5：版本号一致 ---------- */

let pkgVersion = null
if (existsSync(join(ROOT, 'package.json'))) {
  pkgVersion = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version
  const readme = readFileSync(join(ROOT, 'README.md'), 'utf8')
  if (!readme.includes(pkgVersion)) {
    warn('README.md', `README 里没有出现当前版本号 ${pkgVersion}，记得更新变更说明`)
  } else {
    pass('repo', `版本号 ${pkgVersion} 与 README 一致`)
  }
}

/* ---------- 输出 ---------- */

const errors = results.filter((r) => r.level === 'error')
const warns = results.filter((r) => r.level === 'warn')

if (JSON_OUT) {
  console.log(JSON.stringify({ ok: errors.length === 0, version: pkgVersion, modules, results }, null, 2))
} else {
  const icon = { pass: '  ok  ', warn: ' warn ', error: ' FAIL ' }
  for (const r of results) {
    console.log(`[${icon[r.level]}] ${r.scope.padEnd(20)} ${r.msg}`)
  }
  console.log('')
  console.log(`模块 ${modules.length} 个：` + modules.map((m) => `${m.name}(${m.channel})`).join('  '))
  console.log('')
  if (errors.length === 0 && warns.length === 0) {
    console.log('全部检查通过。')
  } else {
    console.log(`${errors.length} 个错误，${warns.length} 个警告。`)
  }
}

process.exit(errors.length === 0 ? 0 : 1)
