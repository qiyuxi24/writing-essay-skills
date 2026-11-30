# AGENTS.md — writing-essay-skills

给**在本仓库里干活的 agent** 看的：仓库地图、硬性契约、改动流程。
使用者文档在 `README.md`，写作方法论在 `writing-hub/references/`，两者不重复。

## 这是什么

中文写作 Skill 套件：一个门面（`writing-hub`）+ 若干文体模块 + 一个技能创作模块。
纯 markdown，无运行时依赖；除两个脚本（自检、安装）外不含可执行代码。

## 仓库地图

```
writing-essay-skills/
├── AGENTS.md                 # 本文件：仓库契约，改代码的人看
├── README.md                 # 使用者入口：是什么、怎么装、文档去哪找
├── CHANGELOG.md              # 全部版本历史
├── docs/
│   ├── install.md            # 各平台安装细节、只装部分模块、更新
│   └── personalize.md        # 身份档案 / 专属风格 / 路由记忆 / 隐私审核
├── template/SKILL.md         # 新模块骨架，复制它开始
├── template/references/tactics.md  # 经验库骨架
├── scripts/
│   ├── verify.mjs            # 门禁：契约检查，退出码 0/1
│   └── install.mjs           # 安装：备份旧副本后复制到 skills 根
├── writing-hub/              # 门面（自动通道）
│   ├── SKILL.md              #   判体 → 编排 → 兜底，不写任何文体方法
│   └── references/           #   流水线、模块契约、路由表、共享闸门
├── essay-writing/            # 议论文/观点文（自动通道）
├── transcript-writing/       # 逐字稿成文（自动通道）
├── skill-authoring/          # 怎么写 Skill（自动通道）
├── science-writing/          # 科普（按需通道）
├── story-writing/            # 故事（按需通道）
├── job-writing/              # 求职材料（按需通道）
├── campus-writing/           # 校园行政（按需通道）
├── course-report/            # 课程报告：思政/读书/论文（按需通道）
├── english-writing/          # 英文写作（按需通道）
└── gaokao-essay/             # 高考议论文（按需通道）
```

## 谁回答什么问题

| 问题 | 唯一出处 |
|---|---|
| 什么场景用哪个模块 | `writing-hub/references/routing_table.md` |
| 写作分几步、每步交什么卡 | `writing-hub/references/writing_pipeline.md` |
| 模块正文必须长什么样 | `writing-hub/references/module_contract.md` |
| 新经验往哪加、怎么记 | `writing-hub/references/experience_layer.md` |
| 怎么装、装哪里 | `README.md` → `docs/install.md` |
| 怎么改自己的风格 / 路由习惯 | `docs/personalize.md` |
| 以前改过什么 | `CHANGELOG.md` |

**为什么路由表在 skill 目录里、不在本文件**：安装时只复制含 `SKILL.md` 的目录，
根目录的 `AGENTS.md` 不会进用户机器。所以凡**运行时需要**的东西必须留在模块目录内；
根目录只放「改这个仓库时需要知道」的东西。这条约束决定了下面所有布局。

## 模块契约（由 `scripts/verify.mjs` 强制，不合规退出码 1）

1. `name` 与目录名一致，且是 kebab-case
2. `description` 含三要素（做什么 / 何时用 / 不做什么）；预算：自动通道 ≤110 字符、
   按需通道 ≤90、常驻合计 ≤300
3. 正文四节齐全：`## 核心方法` `## 写作流程` `## Verify` `## Do not`；
   后两节必须在文末，且 `Verify` 在 `Do not` 之前
4. 正文 ≤150 行（`writing-hub` 放宽到 160）
5. 正文里每个以 ../ 开头的 .md 引用必须能解析到真实文件
6. `routing_table.md` §一 的模块行必须与磁盘目录一一对应，且通道标注与 frontmatter 一致
7. `routing_table.md` §二「按文体路由」必须覆盖每一个模块——**只有清单行不够**，
   模型判文体读的是 §二；缺了它模块建了也永不触发，而且不报错
8. 面向使用者的文档（README / AGENTS / package.json / docs / hub 正文）里凡写
   「N 个模块」「N 个目录」，N 必须等于磁盘真实数量（CHANGELOG 例外，它记的是历史）
9. `package.json` 的版本号必须出现在 `CHANGELOG.md`

## 双通道

自动通道（`writing-hub`、`essay-writing`、`transcript-writing`、`skill-authoring`）
常驻会话 catalog，模型能自己发现；按需通道（其余七个）设
`disable-model-invocation: true`，不占常驻 token，靠 `/模块名` 或门面读正文触发。

判据只有一条：**高频且需要模型主动想起它 → 自动；低频或与别人抢触发 → 按需**。
常驻预算总共 300 字符，加一条自动通道的 description 就要从别处挪出空间。

### 常驻预算的分配政策

300 字符是硬上限，**不是目标**。当前占用 295，只剩 5 字符，所以新增自动通道模块
必须先做减法。按下面顺序挪空间，不要一上来就调阈值：

1. **先看现有 description 有没有可删的**。三要素（做什么/何时用/不做什么）里，
   「做什么」常与模块名重复（`essay-writing` 里不必再解释"写作"），先删这类冗余。
2. **再问新模块是不是真需要自动通道**。判据是「用户不提，模型会不会主动想起它」。
   多数文体模块的答案是"不会"——用户说"帮我写简历"时，`/job-writing` 和门面路由
   都能到达，不需要常驻。
3. **最后才考虑把某个自动模块降级为按需**。降级的代价是用户必须知道模块名，
   所以只降级「用户本来就会点名」的那些。
4. **不要为了提高阈值去改 `BUDGET.totalAuto`**。那个数字是模型注意力成本的经验值，
   改它等于把问题藏起来。

## 经验层（可扩展性）

方法会稳定，经验会一直长。**正文只放方法，经验进 `references/tactics.md`。**

| 想加的东西 | 加在哪 | 判据 |
|---|---|---|
| 这个文体永远该这么做 | `SKILL.md` 正文 | 不会因行业/平台/用户变化而失效 |
| 某种情况下这样做 | `references/tactics.md` | 有明确场景，换场景就不适用 |
| 一次性的细节（词表、模板、平台差异） | 其它 `references/*.md` | 需要时才读，不是每次都读 |

每条经验强制五个字段：**场景 / 做法 / 为什么 / 来源 / 验证**，缺字段 `verify`
会报错。规则全文见 `writing-hub/references/experience_layer.md`。

**关键区分**：`tactics.md` 进仓库（通用经验，别人也能用）；
`~/.workbuddy/writing_styles/` 不进仓库（个人口味）。搞混的后果是把个人口味推给
所有用户，或者把通用经验锁在自己机器上。

## 动手之前

```bash
node scripts/verify.mjs        # 改完必跑，非 0 不许提交
node scripts/install.mjs --target workbuddy   # 装到本机验证真实行为
```

**新增模块**（顺序不能颠倒，漏一步 verify 会拦）：

1. 复制 `template/SKILL.md` 到新目录，填四节
2. 决定通道：默认按需（加 `disable-model-invocation: true`）；要自动先算预算
3. `routing_table.md` **§一** 加模块行（模块名 / 通道 / 正文路径 / 覆盖场景）
4. `routing_table.md` **§二** 加触发词行——这一步最容易被忘，也是最容易静默失效的
5. 建 `references/tactics.md` 并在正文加指针（可选，但新模块建议一开始就有）
6. `node scripts/verify.mjs` → 全绿再提交

**改 description**：先数一下字符数。常驻技能每加一个字，全场每个请求都多一个字。

## 已知约束（踩过的坑）

- **DSH 技能发现深度是 1**：只认 `<root>/<name>/SKILL.md` 与 `<root>/<name>.md`。
  `skills/a/b/SKILL.md` 这种嵌套子技能**永远不会被注册**，别照搬其他仓库的嵌套结构。
- **技能目录监听有延迟**：装完立刻调用可能返回 `unknown or no longer available`，
  不代表装错。在 `~/.dsh/skills/` 下建个临时探针可立即触发 catalog 刷新。
- **改 `references/` 不刷新 catalog**：只有技能目录本身的变更会触发重扫。
- **`disable-model-invocation` 只接受 `true`**：写 `false` 会让整个技能被丢弃。
- 备份必须落在 skills 根目录**之外**，否则会污染技能扫描目录。

## 不做的事

- 不引入构建步骤、不引入运行时依赖。这套东西的价值在于「复制即可用」。
- 不把评测闭环（跑 baseline、自动优化 description）搬进来：它依赖 subagent 并行与
  Python 工具链，与纯 markdown 套件的定位冲突。
- 不为统一而压缩模块正文到 120 行以下。每个模块要独立承担一个文体的完整方法，
  硬压只能靠删内容。
