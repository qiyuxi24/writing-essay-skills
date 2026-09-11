---
name: writing-hub
description: "写作总控 Skill，负责路由所有写作类请求。覆盖：中文议论文/观点文/社会评论（知乎回答、公众号文章）、新媒体内容（小红书笔记、抖音脚本/口播文案）、求职材料（简历、求职信、自我介绍、面试问答）、校园行政文案（通知、申请、请示、函件、工作总结）、英文写作与润色（邮件、论文、自我介绍）。当用户说'写一篇文章/回答/笔记/脚本/简历/求职信/通知/申请/邮件'、'润色'、'帮我写'等时触发；先判断文体与平台，再路由到对应模块 Skill 或豆包官方 Skill，并执行用户档案加载与隐私审核。不适合：小说/剧本创作（用 doubao-novel-writing、doubao-creative-drama）、长文档书籍（用 doubao-book-writer）。"
---

# Writing Hub — 写作总控

本 Skill 是整套写作 Skill 的**路由入口**。它不重复实现任何文体方法，
只负责三件事：

1. **判断文体** — 用户要写的是议论文、新媒体、求职材料、校园行政文案还是英文材料？
2. **路由** — 分发给对应模块 Skill（本套件自带）或豆包官方 Skill（复用，不重复造轮子）
3. **通用约束** — 用户档案、反 AI 腔、隐私审核，跨所有文体生效

## 模块清单

| Skill | 覆盖场景 | 路由条件 |
|-------|---------|---------|
| `essay-writing`（本套件） | 议论文、观点文、社会评论、知乎回答、公众号文章（含爆款传播模式）、小红书、抖音脚本 | 观点表达 / 社会话题 / 深度长文 |
| `science-writing`（本套件） | 知识科普、原理讲解、费曼式通俗解释 | 科普 / 讲原理 / 给非专业的人解释 |
| `story-writing`（本套件） | 知乎故事型回答、叙事写作、经历分享 | 用故事写 / 讲经历 / 叙事 |
| `job-writing`（本套件） | 简历、求职信、自我介绍、面试问答、职业规划陈述 | 求职 / 招聘 / 简历 / 面试 |
| `campus-writing`（本套件） | 校园行政通知、申请、请示、函件、工作总结、活动方案 | 校园行政 / 学生工作 / 组织公文 |
| `english-writing`（本套件） | 英文邮件、英文自我介绍、英文润色、英语教学辅助材料 | 英文写作 / 英文润色 / 英语学习 |
| 豆包官方 `doubao-newmedia-writing` | 小红书图文、公众号文章、短视频分镜脚本（完整新媒体创作流程） | 纯新媒体商业创作、需要飞书文档交付 |
| 豆包官方 `doubao-academic-*` | 学术论文写作、润色、文献调研 | 正式学术论文 / 科研写作 |
| 豆包官方 `doubao-multiplatform-rewrite` | 同一母稿多平台改写 | 已有母稿 / 一稿多发 |
| 豆包官方 `doubao-human-signal` | 强制去 AI 味 | 用户显式要求"不要有 AI 味" |
| 豆包官方 `doubao-novel-writing` | 网文 / 爽文 / 小说创作 | 虚构长篇创作（ima 的 novel-webstory 同归此处） |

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
   - "推文"/"公众号" → 公众号 → essay-writing（或官方 newmedia）
   - "笔记"/"小红书" → 小红书 → essay-writing（或官方 newmedia）
   - "脚本"/"短视频"/"口播" → 抖音 → essay-writing（或官方 newmedia）
   - "简历"/"求职"/"面试" → job-writing
   - "通知"/"请示"/"函件"/"申请（行政类）" → campus-writing
   - "英文"/"英语"/"email"/"essay（学术）" → english-writing
3. **完全模糊** → 默认按议论文处理（essay-writing），并在交付前与用户确认

### Step 2 — 路由

- 命中本套件模块 → 加载对应 `SKILL.md` 并按其完整流程执行
- 命中官方 Skill → 说明将复用官方 Skill，按其流程执行
- 混合需求（如"把这篇公众号文章改成简历"）→ 主文体路由 + 交付时按次文体校验

### Step 3 — 执行写作

由模块 Skill 完成，此处不重复。所有文体共享以下质量闸门
（详见 `references/core_principles.md`）：

- 反 AI 腔三铁律：无结构性编号、无禁用词、判断不自我辩护
- 事实纪律：核实的数字才用，标注来源与口径；缺口诚实标注
- 场景优先：真实场景 > 可验证公开场景 > 构造场景
- 标点纪律：破折号 ≤3、省略号 ≤1、引号只用于真引用与直接引语

### Step 4 — 隐私审核（强制，所有文体）

凡文章中出现用户个人信息（身份细节、具体经历、地点、时间、家庭、收入等），
交付前暂停，逐条列给用户确认。流程与规则见 `references/privacy_review.md`。
**不跳过此步骤。** 用户确认后修改被标记项，再交付终稿。

### Step 5 — 交付

- 默认 Markdown 输出；按平台规则调整排版（见对应模块的 platform 规则）
- 用户要求飞书文档 / 其他载体时，按平台 Skill 流程交付
- 交付前跑对应模块的检查清单

## 核心引用（本 Skill 目录内）

| 文件 | 内容 |
|------|------|
| `references/routing_table.md` | 完整路由判定表（文体 × 平台 → 目标） |
| `references/core_principles.md` | 三层写作原则 + 通用质量闸门 |
| `references/anti_ai_voice.md` | 反 AI 腔完整指南（致命/中级/低级/标点/场景分级五层） |
| `references/user_profile_template.md` | 用户写作身份档案模板（轻量版/完整版） |
| `references/privacy_review.md` | 隐私审核流程与规则 |

## 边界

- **不做**：小说/网文（`doubao-novel-writing`）、短剧剧本（`doubao-creative-drama`）、
  长文档书籍（`doubao-book-writer`）、正式法律/合同文书（`doubao-contract-*`）、
  占卜命理（ima 的 `dayan-divination` 类，非写作体系）
- **套件依赖**：路由到的模块 Skill 需与 writing-hub 安装在同一 skills 根目录，
  否则跨目录引用（`../essay-writing/...`）失效。安装说明见仓库 README。
