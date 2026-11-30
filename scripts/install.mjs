#!/usr/bin/env node
/**
 * install.mjs — 把套件安装到某个平台的 skills 根目录
 *
 * 为什么需要它：本套件是"成套"的，全部目录必须装进同一个 skills 根，
 * 模块间的 `../` 相对引用才成立。手工复制容易漏目录、容易把旧副本覆盖掉。
 *
 * 用法：
 *   node scripts/install.mjs --target workbuddy
 *   node scripts/install.mjs --target doubao
 *   node scripts/install.mjs --dest "D:\some\skills"     # 任意路径
 *   node scripts/install.mjs --target workbuddy --dry-run
 *
 * 安全策略：默认不删除目标里已有的目录，而是**先备份再覆盖**；
 * 目标里存在但本仓库没有的目录，一律不动。
 */

import { cpSync, existsSync, mkdirSync, readdirSync, renameSync, rmSync, statSync } from 'node:fs'
import { join, resolve, dirname } from 'node:path'
import { homedir } from 'node:os'
import { fileURLToPath } from 'node:url'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')

const TARGETS = {
  workbuddy: join(homedir(), '.workbuddy', 'skills'),
  doubao: join(
    process.env.LOCALAPPDATA ?? join(homedir(), 'AppData', 'Local'),
    'Doubao', 'User Data', 'Default', '.doubao', 'agent_mode', 'workspace', '.skills',
  ),
  claude: join(homedir(), '.claude', 'skills'),
  dsh: join(homedir(), '.dsh', 'skills'),
}

const argv = process.argv.slice(2)
const getFlag = (name) => {
  const i = argv.indexOf(name)
  return i >= 0 ? argv[i + 1] : null
}
const DRY = argv.includes('--dry-run')
const destArg = getFlag('--dest')
const targetName = getFlag('--target')

let dest = destArg
if (!dest && targetName) {
  if (!TARGETS[targetName]) {
    console.error(`未知 target："${targetName}"。可选：${Object.keys(TARGETS).join(' / ')}，或改用 --dest <路径>`)
    process.exit(1)
  }
  dest = TARGETS[targetName]
}
if (!dest) {
  console.error('用法：node scripts/install.mjs --target <workbuddy|doubao|claude|dsh> [--dry-run]')
  console.error('   或：node scripts/install.mjs --dest <skills 根目录> [--dry-run]')
  process.exit(1)
}

dest = resolve(dest)

/* ---------- 找出要安装的模块 ---------- */

const modules = readdirSync(ROOT)
  .filter((n) => {
    if (['.git', 'node_modules', 'scripts', 'docs', 'template'].includes(n)) return false
    const p = join(ROOT, n)
    return statSync(p).isDirectory() && existsSync(join(p, 'SKILL.md'))
  })
  .sort()

if (modules.length === 0) {
  console.error('仓库里没有找到任何模块目录，中止。')
  process.exit(1)
}

console.log(`源    ：${ROOT}`)
console.log(`目标  ：${dest}`)
console.log(`模块  ：${modules.length} 个 — ${modules.join(', ')}`)
if (DRY) console.log('模式  ：dry-run（不改动任何文件）')
console.log('')

if (!existsSync(dest)) {
  if (DRY) {
    console.log(`[dry] 目标目录不存在，将创建：${dest}`)
  } else {
    mkdirSync(dest, { recursive: true })
    console.log(`已创建目标目录：${dest}`)
  }
}

/* ---------- 备份根目录 ---------- */

/**
 * 备份必须放在 skills 根目录**之外**。
 * 放进 skills 根里虽然因为缺顶层 SKILL.md 而不会被当成技能，
 * 但会污染技能扫描目录、也会被用户的技能管理器列出来，属于给自己埋雷。
 * 所以备份到 skills 根的同级目录：<skills 的父目录>/skills-backup-<时间戳>/
 */
const now = new Date()
const pad = (n) => String(n).padStart(2, '0')
const stamp =
  `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}` +
  `-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`
const backupRoot = join(dirname(dest), `skills-backup-${stamp}`)

/* ---------- 逐个安装 ---------- */

let installed = 0
let backedUp = 0

for (const name of modules) {
  const src = join(ROOT, name)
  const out = join(dest, name)

  if (existsSync(out)) {
    backedUp++
    if (DRY) {
      console.log(`[dry] ${name}：目标已存在，将先备份再覆盖`)
    } else {
      mkdirSync(backupRoot, { recursive: true })
      renameSync(out, join(backupRoot, name))
      console.log(`  ${name}：旧副本已备份到 ${backupRoot}`)
    }
  }

  if (!DRY) {
    cpSync(src, out, { recursive: true })
  }
  console.log(`  ${name}：${DRY ? '[dry] 将复制' : '已安装'}`)
  installed++
}

/* ---------- 结果 ---------- */

console.log('')
if (DRY) {
  console.log(`dry-run 完成：将安装 ${installed} 个模块，${backedUp} 个旧副本会被备份。`)
} else {
  console.log(`完成：安装 ${installed} 个模块${backedUp > 0 ? `，备份 ${backedUp} 个旧副本到 ${backupRoot}` : ''}。`)
  console.log('')
  console.log('提示：')
  console.log(`  · ${modules.length} 个目录必须在同一个 skills 根目录下，跨目录引用才成立`)
  console.log('  · 装完若 skill 未立即出现，是技能目录监听的刷新延迟，等一会儿或重启会话')
  console.log('  · 个人档案 / 风格 / 路由记忆都在 ~/.workbuddy/ 下，不受覆盖影响')
  console.log('  · 装完先跑 node scripts/verify.mjs，它检查的是仓库契约不是安装结果')
}
