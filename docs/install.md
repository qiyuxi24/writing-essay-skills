# 安装

> 本套件按"套件"设计：**`writing-hub` 与全部模块需安装到同一 skills 根目录**，
> 模块间的跨目录引用（`../writing-hub/...`）才能生效。缺模块不会报错，但对应
> 路由会退化为门面的通用闸门。

## 一条命令（推荐）

```bash
git clone https://github.com/qiyuxi24/writing-essay-skills.git
cd writing-essay-skills
node scripts/install.mjs --target workbuddy
```

安装器会先备份旧副本、再逐个目录复制，不碰目标里其它 skill。可选 target：

| target | 安装位置 |
|---|---|
| `workbuddy` | `~/.workbuddy/skills/` |
| `doubao` | `%LOCALAPPDATA%/Doubao/User Data/Default/.doubao/agent_mode/workspace/.skills/` |
| `claude` | `~/.claude/skills/` |
| `dsh` | `~/.dsh/skills/` |

任意其它路径用 `--dest`，预演用 `--dry-run`：

```bash
node scripts/install.mjs --dest "D:\some\skills" --dry-run
```

## 手动安装

把全部目录（`writing-hub` + 各模块）复制到目标 skills 根目录即可：

- **豆包**：`C:\Users\<用户名>\AppData\Local\Doubao\User Data\Default\.doubao\agent_mode\workspace\.skills\`
- **WorkBuddy**：`C:\Users\<用户名>\.workbuddy\skills\`
- macOS / Linux 对应 `~/.doubao/...` 与 `~/.workbuddy/skills/`

## 只装部分模块？

- 只想写议论文 → `writing-hub` + `essay-writing`
- 只想用求职材料 → `writing-hub` + `job-writing`
- 只想写 Skill → `skill-authoring` 可单独装（它不依赖 `writing-hub`）

核心资产（反 AI 腔、用户档案、隐私审核）都在 `writing-hub` 里，**建议总是装它**。

## 平台兼容性

支持 `SKILL.md`（含 `name` / `description` frontmatter）的平台均可安装。
`disable-model-invocation` 是 DSH / Claude Code 系的字段，**不认它的平台会忽略
该键**，六个按需模块退化为普通 skill——功能不减，只是常驻 token 会回来。

## 更新与自检

```bash
cd writing-essay-skills && git pull
node scripts/install.mjs --target workbuddy   # 自动备份旧副本后覆盖
node scripts/verify.mjs                        # 契约检查，非 0 就是有硬伤
```

`verify.mjs` 会拦住这些事故：name 与目录名不一致、description 超预算、
`../` 引用断链、路由表与磁盘目录不符、通道标注与实际 frontmatter 矛盾、
版本号没同步。它只读文件、不改任何东西，加进 CI 或 git pre-commit 都行。

## 装完技能没出现？

**这是技能目录监听的刷新延迟，不是装错了。** 已实测：装完立刻调用会返回
`Error: skill "..." is unknown or no longer available`，等几分钟或重启会话即可。

DSH 环境下有个更快的办法：在 `~/.dsh/skills/` 下建一个临时探针
（`zz-probe/SKILL.md`），会立即触发 catalog 重扫，随后删掉探针即可。

## 卸载

删掉安装进去的那些目录即可。个人数据（`~/.workbuddy/essay_writing_profile.md`、
`writing_styles/`、`routing_memory.md`）不在 skills 目录里，不受影响。
