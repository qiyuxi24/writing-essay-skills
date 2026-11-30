---
name: writing-hub
description: "写作总控。判断文体并分发到七个写作模块（议论文/观点文、逐字稿成文、科普、故事、求职、校园行政、英文），统一执行反 AI 腔、事实纪律与隐私审核。用户要求写任何成文内容时使用。不适合小说/剧本/长文档。"
---

# Writing Hub — 写作总控

本 Skill 是整套写作 Skill 的**路由入口**。它不重复实现任何文体方法，
只负责三件事：

1. **判断文体** — 用户要写的是议论文、逐字稿成文、科普、故事、求职材料、校园
   行政文案还是英文材料？
2. **路由** — 分发给对应模块（本套件自带），或平台上确实存在的官方 Skill
3. **通用约束** — 用户档案、反 AI 腔、隐私审核，跨所有文体生效

## 模块清单

模块分两个通道，区别只在**是否占用会话常驻 catalog**：

- **自动通道**（`essay-writing`、`transcript-writing`）——常驻 catalog，模型可直接
  调 `skill` 工具加载，也接受 `/essay-writing` 显式调用。
- **按需通道**（其余五个）——`disable-model-invocation: true`，不进 catalog，
  **不能用 `skill` 工具加载**。两条路都通：用户打 `/job-writing` 直接注入；或你
  自己 `read` 模块正文（路径见下表「正文路径」列，相对本 SKILL.md 所在目录）。

| 模块 | 通道 | 正文路径 | 覆盖场景 | 路由条件 |
|------|------|---------|---------|---------|
| `essay-writing` | 自动 | `../essay-writing/SKILL.md` | 议论文、观点文、社会评论、知乎回答、公众号文章（含爆款传播模式）、小红书、抖音脚本 | 观点表达 / 社会话题 / 深度长文 |
| `transcript-writing` | 自动 | `../transcript-writing/SKILL.md` | 播客/访谈/讲座录音逐字稿 → 单篇精辟长文（清洗→提炼→选型→保真重写→校审） | 有逐字稿/播客文字稿，要转成文章 |
| `science-writing` | 按需 | `../science-writing/SKILL.md` | 知识科普、原理讲解、费曼式通俗解释 | 科普 / 讲原理 / 给非专业的人解释 |
| `story-writing` | 按需 | `../story-writing/SKILL.md` | 知乎故事型回答、叙事写作、经历分享 | 用故事写 / 讲经历 / 叙事 |
| `job-writing` | 按需 | `../job-writing/SKILL.md` | 简历、求职信、自我介绍、面试问答、职业规划陈述 | 求职 / 招聘 / 简历 / 面试 |
| `campus-writing` | 按需 | `../campus-writing/SKILL.md` | 校园行政通知、申请、请示、函件、工作总结、活动方案 | 校园行政 / 学生工作 / 组织公文 |
| `english-writing` | 按需 | `../english-writing/SKILL.md` | 英文邮件、英文自我介绍、英文润色、英语教学辅助材料 | 英文写作 / 英文润色 / 英语学习 |
| 豆包官方 `doubao-newmedia-writing` | 平台自带 | — | 小红书图文、公众号文章、短视频分镜脚本（完整新媒体创作流程） | 纯新媒体商业创作、需要飞书文档交付 |
| 豆包官方 `doubao-academic-*` | 平台自带 | — | 学术论文写作、润色、文献调研 | 正式学术论文 / 科研写作 |
| 豆包官方 `doubao-multiplatform-rewrite` | 平台自带 | — | 同一母稿多平台改写 | 已有母稿 / 一稿多发 |
| 豆包官方 `doubao-human-signal` | 平台自带 | — | 强制去 AI 味 | 用户显式要求"不要有 AI 味" |
| 豆包官方 `doubao-novel-writing` | 平台自带 | — | 网文 / 爽文 / 小说创作 | 虚构长篇创作（ima 的 novel-webstory 同归此处） |

> 标「平台自带」的行只适用于装了豆包官方 Skill 的环境。当前环境没有这些
> Skill 时不要声称"复用官方"，直接按本套件的通用闸门执行，并说明缺口。

## 执行流程

### Step 0 — 加载用户档案（所有文体通用）

写作前检查 `~/.workbuddy/essay_writing_profile.md`（或平台对应目录，见
`references/user_profile_template.md` 使用说明）。档案包含：身份锚点、
经验素材、风格偏好、禁区。已有则加载；没有则询问用户是否快速建档
（轻量版 30 秒 / 完整版 5 分钟）。用户拒绝则继续，但注明文章将缺乏个人辨识度。

### Step 1 — 文体与平台检测

按优先级判定：

1. **文体关键词** → 路由（见 Step 2）
2. **平台关键词**（文体模糊时）：
   - "回答"/"问题" → 知乎 → essay-writing
   - "推文"/"公众号" → 公众号 → essay-writing
   - "笔记"/"小红书" → 小红书 → essay-writing
   - "脚本"/"短视频"/"口播" → 抖音 → essay-writing
   - "简历"/"求职"/"面试" → job-writing（按需）
   - "通知"/"请示"/"函件"/"申请（行政类）" → campus-writing（按需）
   - "英文"/"英语"/"email"/"essay（学术）" → english-writing（按需）
3. **完全模糊** → 默认按议论文处理（essay-writing），并在交付前与用户确认

### Step 1.5 — 查路由记忆

读 `~/.workbuddy/routing_memory.md`（不存在则跳过，不要因此报错或新建空文件）。
按 `references/routing_memory.md` 的规则匹配：

- 命中「排除」→ 强制不路由到该模块
- 命中「偏好」且 `确认次数 >= 2` → 按偏好路由，交付时一句话说明
- 命中「偏好」但 `确认次数 == 1` → 不自动改，交付时问一句要不要沿用

记忆**永远不能覆盖用户本轮明确说的话**。

### Step 1.6 — 加载写作风格

看 `~/.workbuddy/writing_styles/` 是否有 `.md` 文件：

- 用户点名了风格 → 精确匹配文件名加载
- 用户描述了想要的风格 → 按 `references/style_template.md` 现场生成，
  **先给用户看 frontmatter + 语气/句法/禁用三节，确认后再落盘**
- 用户没提风格 → **不加载任何风格文件**，按模块默认。不要自作主张挑一个套上

风格只在通用闸门之内调整语气句法，冲突时以反 AI 腔铁律、事实纪律、隐私审核为准。
完整规则见 `references/style_template.md`。

### Step 2 — 路由

- **自动通道模块** → 调 `skill` 工具加载，按其完整流程执行
- **按需通道模块** → `read` 上表的正文路径，读完按正文流程执行。不要试图用
  `skill` 工具加载它，那会返回 "not available for model invocation"
- **平台自带 Skill** → 确认它确实存在后再声明复用；不存在就按本套件通用闸门做，
  并如实说明
- 混合需求（如"把这篇公众号文章改成简历"）→ 主文体路由 + 交付时按次文体校验

### Step 3 — 执行写作

由模块正文完成，此处不重复。所有文体共享以下质量闸门
（详见 `references/core_principles.md`）：

- 反 AI 腔三铁律：无结构性编号、无禁用词、判断不自我辩护
- 事实纪律：核实的数字才用，标注来源与口径；缺口诚实标注
- 场景优先：真实场景 > 可验证公开场景 > 构造场景
- 标点纪律：破折号 ≤3、省略号 ≤1、引号只用于真引用与直接引语

### Step 4 — 隐私审核（所有文体）

凡文章中出现用户个人信息（身份细节、具体经历、地点、时间、家庭、收入等），
交付前列成清单逐条确认。流程与规则见 `references/privacy_review.md`。

- **交互场景**：停下等用户确认，确认后再交付终稿。
- **无人值守 / 自动任务**：不能停。改为按清单自行处理（模糊化或删除高风险项），
  并在交付时附上「已处理项 + 建议你复核项」两栏说明，不要静默略过。

### Step 5 — 交付

- 默认 Markdown 输出；按平台规则调整排版（见对应模块的 platform 规则）
- 用户要求飞书文档 / 其他载体时，按平台 Skill 流程交付
- 交付前跑对应模块的检查清单

### Step 6 — 路由被纠正时记一笔

用户明确说"不对，我要的是 X"、中途打断换模块、或直接打 `/模块名` 覆盖判断时，
按 `references/routing_memory.md` 写入 `~/.workbuddy/routing_memory.md`，并一句话
告知"已记住"。用户只是换话题、或对内容不满意，**都不算路由纠正**，不要记。

## 核心引用（本 Skill 目录内）

| 文件 | 内容 |
|------|------|
| `references/routing_table.md` | 完整路由判定表（文体 × 平台 → 目标） |
| `references/routing_memory.md` | 按使用习惯调整路由（约定式记忆，非自动学习） |
| `references/core_principles.md` | 三层写作原则 + 通用质量闸门 |
| `references/anti_ai_voice.md` | 反 AI 腔完整指南（致命/中级/低级/标点/场景分级五层） |
| `references/user_profile_template.md` | 用户写作身份档案模板（轻量版/完整版） |
| `references/style_template.md` | 专属写作风格系统（多风格并存、按文体绑定） |
| `references/privacy_review.md` | 隐私审核流程与规则 |

## 本地私有文件（不进仓库）

| 路径 | 作用 |
|------|------|
| `~/.workbuddy/essay_writing_profile.md` | 你是谁：身份、素材、禁区 |
| `~/.workbuddy/writing_styles/*.md` | 你怎么写：可多份风格，按文体绑定 |
| `~/.workbuddy/routing_memory.md` | 路由偏好：纠正过什么、排除什么 |

三个文件都**允许不存在**，缺失时按默认走，不报错、不擅自创建。

## 边界

- **不做**：小说/网文、短剧剧本、长文档书籍、正式法律/合同文书、占卜命理。
  装了豆包官方 Skill 的环境可路由过去，否则如实说明本套件不覆盖。
- **套件依赖**：模块目录需与 writing-hub 安装在同一 skills 根目录，`../` 相对
  路径才成立。缺模块时不要假装读过它的正文。
