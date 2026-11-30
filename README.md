# Writing Skills — 中文写作 Skill 套件

> 一套可独立安装、按场景路由的写作 Skill 套件。核心是 **writing-hub 总控** +
> **八个文体模块**，与各平台的官方写作 Skill **互补共存**（官方能干的直接路由过去，
> 本套件只做它擅长的：观点深度 + 反 AI 腔 + 个性化）。
>
> **v2.2 起采用双通道**：`writing-hub`、`essay-writing`、`transcript-writing`、
> `skill-authoring` 常驻会话 catalog；其余五个模块设 `disable-model-invocation: true`，
> 不进 catalog，靠 `/模块名` 或 hub 读取正文触发。常驻 description 从 2084 降到 295。
>
> **v3.0.0 起自带工具链**：`node scripts/verify.mjs` 做仓库自检，
> `node scripts/install.mjs` 负责安装（先备份旧副本再覆盖）。
>
> **v3.1.0 起是流水线**：判体 → 定调 → 备料 → 成文 → 校验五阶段，每阶段交一张卡；
> 分快写/标准/深做三档，跳档必须声明。新增 `skill-authoring` 模块讲怎么写 Skill。

[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

## 这是什么？

从 `essay-writing` 议论文 Skill 演化而来的**写作套件**。解决了三个问题：

1. **单一 Skill 覆盖不足**——原来只写议论文；现在路由到求职、校园行政、英文写作。
2. **重复造轮子**——小红书/学术等场景，豆包等平台已有官方 Skill，直接路由复用。
3. **平台绑定**——原来只按 WorkBuddy 生态写；现在 SKILL.md 用标准 frontmatter，
   可安装到豆包 / WorkBuddy / Claude Code 等支持 `SKILL.md` 规范的平台。

v3.1 补上了第四个：**流程缺失**。原来 hub 只做"判体 → 路由"，定调可有可无、
备料全靠现场发挥、校验靠自觉。现在五个阶段各有产物，能中断、能回退、能查出
哪一步没做到。

## 套件结构

```
writing-essay-skills/
├── README.md                       # 本文件（多平台安装说明）
├── LICENSE
├── package.json                    # v3.1.0；npm run verify / install
├── scripts/
│   ├── verify.mjs                  # 仓库自检：frontmatter、结构、引用、预算
│   └── install.mjs                 # 安装器：备份旧副本后复制到 skills 根目录
├── writing-hub/                    # 【总控·自动通道】路由入口 + 跨文体核心资产
│   ├── SKILL.md                    #   判体 → 编排流水线 → 兜底（门面，不写文体方法）
│   └── references/
│       ├── writing_pipeline.md     #   ★ 五阶段流水线：产物、预算、回退、校验三层
│       ├── module_contract.md      #   ★ 模块契约：共享件、标准骨架、Verify 写法、预算
│       ├── routing_table.md        #   完整路由判定表（文体×平台→目标）
│       ├── routing_memory.md       #   按使用习惯调整路由（约定式记忆）
│       ├── style_template.md       #   专属写作风格系统（多风格/按文体绑定）
│       ├── core_principles.md      #   三层价值 + 反AI腔铁律 + 事实纪律
│       ├── anti_ai_voice.md        #   反 AI 腔完整指南（四层正反例）
│       ├── user_profile_template.md#   用户写作身份档案（轻量/完整版）
│       └── privacy_review.md       #   隐私审核机制
├── essay-writing/                  # 【模块·自动通道】议论文/观点文（知乎/公众号/小红书/抖音）
│   ├── SKILL.md                    #   三层原则 + 场景体 + 18项检查
│   ├── assets/example_article.md   #   示例文章（含技法标注）
│   └── references/
│       ├── wechat_viral.md         #   ★ 公众号爆款五段式结构（v3.1 从正文外置）
│       ├── writing_techniques.md   #   五大核心技法详解
│       ├── structure_variants.md   #   对比/祛魅/悖论三种变体
│       ├── thinking_toolkit.md     #   概念制造/生产者思维/脏词策略等
│       └── platform_adaptation.md  #   知乎/公众号/小红书/抖音平台规则
├── transcript-writing/             # 【模块·自动通道】录音逐字稿 → 精辟长文
│   ├── SKILL.md                    #   八步工作流：清洗→提炼→选型→成文→校审→交付
│   ├── assets/example_conversion.md#   标杆文章技法标注 + 金句旅程示范
│   └── references/
│       ├── quality_standards.md    #   精辟文章十条质量标准（提炼自标杆文章）
│       ├── transcript_cleanup.md   #   逐字稿清洗规则（删什么/留什么/纠错）
│       ├── extraction.md           #   七类素材提炼清单（命题/论点/故事/数字/金句/类比/存疑）
│       ├── framing_selection.md    #   结构选型（主题分层体 + 3 变体）
│       └── quote_discipline.md     #   引语纪律与双语呈现
├── skill-authoring/                # 【模块·自动通道】★ v3.1 新增：怎么写一个 Skill
│   └── SKILL.md                    #   三层加载成本、description 触发器、可验证规则
├── science-writing/                # 【模块·按需通道】知识科普体（费曼式：类比先于术语）
├── story-writing/                  # 【模块·按需通道】故事型回答（8种故事模板）
├── job-writing/                    # 【模块·按需通道】求职材料（简历/求职信/面试/自我介绍）
├── campus-writing/                 # 【模块·按需通道】校园行政文案（通知/请示/函/总结/方案）
└── english-writing/                # 【模块·按需通道】英文写作与润色（邮件/自我介绍/论文润色/中译英）
```

**两个通道的区别**：自动通道的模块常驻会话 catalog，模型能自己发现并调用；
按需通道的模块不占常驻 token，要用户打 `/模块名`，或由 writing-hub 读取正文。
两条路的产出质量一样，差别只在"谁先想到用它"。

## 五阶段流水线（v3.1）

```
① 判体 ──→ ② 定调 ──→ ③ 备料 ──→ ④ 成文 ──→ ⑤ 校验
 文体卡     基调卡      素材卡      草稿      校验报告
```

每阶段必须交出一张可看见的卡。**没有产物就无法校验，也无法中断后续跑**——
"定调"如果只是心里想了一下，第 ⑤ 步就查不出跑调。

不是所有文章都值得跑完五个阶段，所以分三档：

| 档 | 触发 | 跑哪些 | 交付 |
|---|---|---|---|
| **快写** | <800 字、公文、材料已齐 | ①③④⑤（跳过定调） | 成稿 + 一行校验结论 |
| **标准** | 观点文、科普、故事 | ①②③④⑤ | 成稿 + 基调卡 + 清单结果 |
| **深做** | >3000 字、需调研、素材可复用 | 全五阶段 | 成稿 + 三张卡 + 校验报告 |

**跳档必须声明**："本次用议论文默认基调，未单独定调"。默默跳过等于让用户以为
你定过调，出了偏差他无从判断是谁的问题。

### 素材卡：一次性，不落库

备料阶段的产物是**素材卡**，随稿交付、不落盘、不建库。五栏：已核实 / 待核实 /
场景 / 引语 / 类比。检索预算按档位卡死：快写 0 次、标准 ≤5 次、深做 ≤15 次。

**铁律：待核实项不许当事实写进正文。** 三条出路——找到来源、降级为个人观察、
删掉。素材不够撑篇幅时缩篇幅或换角度，不用"据说""有研究表明"填空。

> 为什么不建持久素材库：落库的收益只在同一批素材被多篇复用时才成立。如果每篇
> 话题都不同，库会变成只进不出的垃圾场，还得维护去重、过期、上限。等真出现
> "这篇要用上个月查过的素材"，再升级成库。

完整定义见 `writing-hub/references/writing_pipeline.md`。

## 安装（多平台）

> 本套件按"套件"设计：**writing-hub 与八个模块需安装到同一 skills 根目录**，
> 模块间的跨目录引用（`../writing-hub/...`、`../essay-writing/...`）才能生效。
> 缺模块不会报错，但对应路由会退化为 hub 的通用闸门。

### 豆包（Doubao）

1. 克隆/下载本仓库
2. 将 `writing-hub/`、`essay-writing/`、`transcript-writing/`、`science-writing/`、
   `story-writing/`、`job-writing/`、`campus-writing/`、`english-writing/`、
   `skill-authoring/`
   **九个目录**复制到
   豆包 skills 根目录：
   `C:\Users\<用户名>\AppData\Local\Doubao\User Data\Default\.doubao\agent_mode\workspace\.skills\`
   （macOS/Linux 对应 `~/.doubao/.../.skills/`）
3. 在对话中触发：直接说需求（"写一篇知乎回答""把这段播客稿写成文章"），
   writing-hub 自动路由；求职/公文/英文/科普/故事类用 `/模块名` 显式调用

### WorkBuddy

推荐用安装脚本，它会自动备份旧副本、逐个目录复制、不碰目标里其它 skill：

```bash
git clone https://github.com/qiyuxi24/writing-essay-skills.git
cd writing-essay-skills
node scripts/install.mjs --target workbuddy
```

手动装也行：把九个目录（writing-hub + 八个模块）复制到
`C:\Users\<用户名>\.workbuddy\skills\`（macOS/Linux 为 `~/.workbuddy/skills/`）。
对话中可用 `@skill:writing-hub` 显式触发，或直接说需求自动触发。

### 其他平台（Claude Code / Cursor 等）

支持 `SKILL.md`（含 `name`/`description` frontmatter）的平台均可安装：

```bash
node scripts/install.mjs --dest <平台的 skills 根目录>
```

内置 target 除 `workbuddy` 外还有 `doubao` / `claude` / `dsh`。保持九个目录在同一
根目录即可。`disable-model-invocation` 是 DSH / Claude Code 系的字段，不认它的
平台会忽略该键，五个按需模块退化为普通 skill——功能不减，只是常驻 token 会回来。

### 只装部分模块？

- 只想写议论文 → 只装 `writing-hub` + `essay-writing`（其余可跳过）
- 只想用求职材料 → 只装 `writing-hub` + `job-writing`
- 核心资产（反AI腔、用户档案、隐私审核）都在 `writing-hub` 里，建议总是安装它

### 更新与自检

```bash
cd writing-essay-skills && git pull
node scripts/install.mjs --target workbuddy   # 自动备份旧副本后覆盖
node scripts/verify.mjs                        # 检查 frontmatter、引用、description 预算
```

`verify.mjs` 会拦住这些常见事故：name 与目录名不一致、description 超预算、
`../` 相对引用断链、hub 引用了不存在的模块、版本号没同步。加进 CI 或
git pre-commit 都行——它只读文件，不改任何东西。

## 使用方式

### 自动路由（推荐）

直接说需求，writing-hub 判断文体并路由。**自动通道**的两个模块模型能自己发现，
其余五个走按需通道，由 hub 读正文或你打 `/模块名`：

```
"帮我写一篇知乎回答：学历通胀是事实还是焦虑"     → essay-writing（自动）
"把这份播客逐字稿整理成一篇精辟文章"             → transcript-writing（自动）
"给我讲清楚卷积神经网络是怎么工作的"             → science-writing（按需）
"用故事写一个我大学选专业的经历"                 → story-writing（按需）
"帮我写一封给嘉立创 AI 岗的求职信"               → job-writing（按需）
"写一份班级秋游活动方案"                         → campus-writing（按需）
"帮我把这段自我介绍改成英文"                     → english-writing（按需）
"写一篇小红书种草笔记"                           → essay-writing 观点向；装了官方 newmedia 才走它
"帮我把这篇论文润色一下"                         → 英文走 english-writing；中文走反 AI 腔闸门
```

### 显式调用（按需通道的唯一入口）

五个按需模块不占常驻 catalog，直接在对话里打命令即可注入完整正文：

```
/job-writing      简历、求职信、面试问答
/campus-writing   通知、请示、函件、活动方案
/english-writing  英文邮件、润色、中译英
/science-writing  科普、原理讲解
/story-writing    故事型回答、经历叙事
```

命令要和 skill 名完全一致，且中间不能有别的字符粘着。

### 从 ima 迁移的 skill（v2.0.1）

本套件整合了你在 ima 知识库安装的部分 skill：

| ima skill | 整合方式 |
|-----------|---------|
| science-popularization | → 重建为 `science-writing` 模块 |
| zhihu-story | → 重建为 `story-writing` 模块 |
| wechat-longform | → 并入 `essay-writing` 公众号爆款传播模式 |
| shuorenhua | → 并入 `writing-hub` 反 AI 腔场景分级 |
| essay-writing | 与本地同源，以本地版本为准 |
| humanizer-zh | 与本地反 AI 腔重复，无需导入 |
| novel-webstory | 网文类，路由到官方 doubao-novel-writing |
| dayan-divination | 占卜，非写作体系，保持 ima 内使用 |
| introduce-person | 轻量工具，未纳入（可用 job-writing 自我介绍替代） |

> 注：ima 存档中仅有 skill 简介，无完整正文。`science-writing` 与
> `story-writing` 是基于简介方法论重建的新实现。

### 首次使用：建立写作身份档案（可选但强烈建议）

写作前 AI 会检查用户档案（`~/.workbuddy/essay_writing_profile.md`）：
- **轻量版 30 秒**：身份锚点 + 一句话经历 + 语气偏好 + 禁区
- **完整版 5 分钟**：含风格配方（刘擎/塔勒布/林语堂/尹烨可自定义）与完整素材库

档案是本地私有文件（仓库 .gitignore 已排除），不上传。**跳过建档 = 文章失去
个人辨识度**。

### 自定义专属风格（v2.3）

档案回答「你是谁」，风格回答「你怎么写」——同一批人写议论文、写科普、写求职信，
语气句法本就该不一样。风格拆成独立文件，可多份并存、可按文体绑定。

```
~/.workbuddy/writing_styles/
├── 我的知乎腔.md
├── 克制冷静.md
└── 公众号口语.md
```

每个文件长这样（`name` 和 `applies_to` 必填，其余缺了走默认）：

```markdown
---
name: 克制冷静
applies_to: essay-writing, science-writing
---

## 语气
- 陈述句为主，少用感叹句和反问句
- 判断直接下，不写"我认为"这类缓冲

## 句法
- 单句不超过 40 字，每段 2-4 句

## 禁用
- 不用"不得不说""值得一提""换句话说"
```

三种用法：

| 你说 | 发生什么 |
|---|---|
| "用克制冷静风格写" | 按文件名精确匹配加载 |
| "我想要不煽情、句子短的风格" | 现场按模板生成，**先给你看三节确认**再落盘 |
| 什么都不说 | 不加载任何风格，走模块默认 |

**风格不能突破硬底线**。反 AI 腔三铁律、事实纪律、隐私审核优先级更高；风格要求
"多用破折号""多写排比"这类与之冲突的条目会被拦下，并在交付时说明一句。
完整格式与优先级见 [`writing-hub/references/style_template.md`](writing-hub/references/style_template.md)。

### 按使用习惯调整路由（v2.3）

> **能力边界**：skill 是纯 markdown，没有代码执行和统计埋点。这不是自动学习，
> 是**约定式记忆**——把纠正过的事实写进本地文件，下次读回来当偏好。

存放位置 `~/.workbuddy/routing_memory.md`（本地私有，已排除出仓库）：

```markdown
## 偏好
| 触发词 / 场景 | 默认路由 | 实际应路由到 | 确认次数 | 最后更新 |
|---|---|---|---|---|
| "帮我写个工作总结" | campus-writing | job-writing | 2 | 2026-11-30 |

## 排除
| 触发词 | 不要路由到 | 原因 | 最后更新 |
|---|---|---|---|
| "读后感" | job-writing | 读后感不是求职材料 | 2026-11-29 |
```

写入时机很克制，只有三种信号算数：你说"不对，我要的是 X"、中途打断换模块、
直接打 `/模块名` 覆盖判断。**只是换话题、或对内容不满意，都不记**——
后者是质量问题，记进路由表会污染后续所有判断。

生效规则：

- 「排除」表立即生效，强制不路由到该模块
- 「偏好」表要 **同一方向纠正两次**（`确认次数 >= 2`）才自动改；只纠过一次时
  不自动改，只在交付时问一句"上次你改成了 X，这次要不要也走 X"
- 记忆**永远不能覆盖你本轮明确说的话**
- 上限 30 条，超了删最久未更新的；说"重置路由"即清空两表
- 只记触发词和模块名，**不记你原话里的具体内容**（隐私）

完整规则见 [`writing-hub/references/routing_memory.md`](writing-hub/references/routing_memory.md)。

### 本地私有文件一览

| 路径 | 回答什么问题 | 缺失时 |
|---|---|---|
| `~/.workbuddy/essay_writing_profile.md` | 你是谁：身份、素材、禁区 | 按中性风格写，注明辨识度风险 |
| `~/.workbuddy/writing_styles/*.md` | 你怎么写：语气句法结构 | 走模块默认风格 |
| `~/.workbuddy/routing_memory.md` | 纠正过什么、排除什么 | 全按 `routing_table.md` 默认 |

三个文件都**允许不存在**，缺失时按默认走，不报错、不擅自创建。

### 隐私审核

每次写作完成后，AI 会列出文章中使用的全部个人信息（🟢低/🟡中/🔴高），
逐条确认"可以发布 / 需要修改 / 删除"，确认后才交付终稿。

无人值守或自动任务里不能停：此时改为自行模糊化高风险项，交付时附
「已处理项 + 建议复核项」两栏说明，不静默略过。

## 与官方 Skill 的边界（互补策略）

| 场景 | 谁来做 | 原因 |
|------|--------|------|
| 知乎/公众号观点长文 | `essay-writing` | 深度+反AI腔是本套件强项 |
| 小红书种草/带货笔记 | 装了官方 `doubao-newmedia-writing` 就用它 | 完整新媒体流程+飞书交付；没有则 `essay-writing` 观点向 |
| 学术论文 | 装了官方 `doubao-academic-*` 就用它 | 专业学术管线；没有则英文走 `english-writing`，中文如实说明不覆盖 |
| 求职材料 | `job-writing` | 官方无专门覆盖，STAR+证据法 |
| 校园行政文案 | `campus-writing` | 官方无专门覆盖，公文模板化 |
| 英文写作润色 | `english-writing` | 官方无专门覆盖，地道优先原则 |
| 去 AI 味 | 本套件反 AI 腔闸门 | 官方 `doubao-human-signal` 存在时可叠加，作为双保险 |
| 小说/短剧/书籍 | 官方对应 Skill（存在时） | 本套件明确不做 |

> 「官方」指豆包平台的 `doubao-*` Skill。DSH 与 Claude Code 等环境默认没有它们，
> 此时不要声称复用，直接说明本套件不覆盖该场景。

## 质量体系

三层校验，从下往上跑，下层不过就不用看上层：

| 层 | 检查什么 | 谁定义 |
|---|---|---|
| 通用闸门 | 编号/禁用词/自我辩护/虚构引用/标点/裸数字/隐私 | `core_principles.md` |
| 模块清单 | 各文体的专项质量项（每条可验证） | 各模块 `## Verify` |
| 事实复核 | 关键事实的来源是否支持正文的用法（仅深做档） | 人工抽 2-3 条 |

各模块的可验证项：

- **writing-hub**：跨文体公共检查（8 项）——价值增量、场景、事实、AI腔、标点、节奏、隐私
- **essay-writing**：18 项文体检查——开篇出刀、反问、格言收束、场景体、禁词、标点纪律等
- **transcript-writing**：十条质量标准——反差标题、素材背书、概要先行、主题分层、判断句节标题、双语金句、类比具象化、诚实标注、对话现场、元反思结尾 + 引语逐字核对
- **science-writing**：费曼式检查——类比先行、一段一概念、精确不晦涩、边界诚实
- **story-writing**：叙事检查——细节≥3、结论让读者自己得、真实纪律、隐私从严
- **job-writing**：证据化检查——无形容词空转、STAR 完整、量化结果、岗位针对性
- **campus-writing**：公文检查——文体格式、六要素完整、无空转套话
- **english-writing**：地道性检查——回译测试、冗余删除、语域匹配、学术限定
- **skill-authoring**：Skill 自检——description 三要素、五节结构、引用可解析

**v3.1 的改动**：所有清单从"观点是否深刻"这类不可验证项，改成上限/禁令/比例。
写"句子 ≤25 词"不写"要简洁"——不可验证的标准等于没有标准。八个模块也统一了
结构（核心方法 / 写作流程 / Verify / Do not），`verify.mjs` 现在会机械检查。

## 更新日志

### v3.1.0 (2026-11-30)

把「一堆好方法」变成「一条能跑、能中断、能校验的流水线」。这一版改动最大，
但也最容易解释：**以前只有文体的知识，没有写作的过程**。

- **新增五阶段流水线**（`writing-hub/references/writing_pipeline.md`）：
  判体 → 定调 → 备料 → 成文 → 校验，每阶段交一张卡（文体卡/基调卡/素材卡/草稿/
  校验报告）。分快写、标准、深做三档，**跳档必须声明**。
- **新增素材卡机制**：五栏（已核实/待核实/场景/引语/类比），一次性产物，随稿
  交付、不落盘、不建库。检索预算卡死（0/5/15 次）。铁律：待核实项不许当事实
  写进正文。素材不够时缩篇幅或换角度，不用"据说"填空。
- **新增第 9 个模块 `skill-authoring`**：把「怎么写 Skill」做成一等公民。
  讲三层加载成本、description 是唯一触发器、规则必须可验证、渐进披露、
  相对引用约束、frontmatter 硬约束。含结构模板与自检清单。
- **新增 `writing-hub/references/module_contract.md`**：把六个模块各写一遍的
  「与本套件的关系」（45 行 + 21 处跨目录引用）收敛成一份契约。模块正文只留
  一行指路，引用从 21 处降到 7 处。
- **八个模块统一结构**：核心方法 / 写作流程 / Verify / Do not 四节固定，
  Verify 与 Do not 必须在文末。补上原先缺失的 `## Verify` 与 `## Do not`
  （每条 Do not 都写了原因）。
- **检查清单全部可验证化**：把"观点是否深刻""语言是否流畅"改成
  "画面级场景 ≥3 个""连续同节奏段落 ≤2""禁用词命中 0 次"。
- **hub 重写为纯门面**：从 158 行的混合体（路由 + 文体方法 + 流程）压到
  编排层，文体方法全交给模块。description 从 101 降到 82 字符。
- **`verify.mjs` 增补三项检查**：正文长度上限（模块 ≤150 / hub ≤160）、
  必需章节齐全且顺序正确、hub 模块表与磁盘目录一致。引用解析支持"以模块目录
  为基准"的写法（`module_contract.md` 是给模块看的）。
- **常驻 description 从 264 降到 295 字符**（9 个模块，含新增的 skill-authoring）。
- 公众号爆款结构从 `essay-writing/SKILL.md` 外置到 `references/wechat_viral.md`。

### v3.0.0 (2026-11-30)

从「一堆 markdown」升级成**可自检、可安装的套件**。这一版没有改任何写作方法论，
改的是工程可靠性——之前每次改完文件只能靠人眼核对，现在有脚本兜底。

- **新增 `scripts/verify.mjs` 仓库自检**。检查项：
  - `name` 必须与目录名一致，且为 kebab-case
  - `description` 预算：自动通道单条 ≤110、按需通道单条 ≤90、常驻合计 ≤300
  - `disable-model-invocation` 必须是 `true` 或不存在（写 `false` 会让 skill 被丢弃）
  - 全仓 `../` 相对引用可解析（拦断链）
  - writing-hub 正文引用的模块必须真实存在；`doubao-*` 视为平台自带，放行
  - `package.json` 版本号必须出现在 README 里
  - 支持 `--json` 输出，退出码 0/1，可直接进 CI 或 pre-commit
- **新增 `scripts/install.mjs` 安装器**。解决的问题：套件必须成套安装，
  手工复制容易漏目录、容易覆盖掉自己改过的版本。行为：
  - 内置 target：`workbuddy` / `doubao` / `claude` / `dsh`，也支持 `--dest` 任意路径
  - 覆盖前**先备份**，且备份放在 skills 根目录**之外**（`<父目录>/skills-backup-<时间戳>/`），
    不污染技能扫描目录
  - 目标里存在但本仓库没有的目录，一律不动
  - `--dry-run` 可预演
- 新增 `package.json`，版本号 3.0.0，`npm run verify` / `npm run install:workbuddy`
- README 安装章节改为脚本优先，补「更新与自检」小节
- 修正仓库目录名拼写：`writing-essey-skills` → `writing-essay-skills`
  （远程仓库地址本来是对的，只有本地目录名拼错）

### v2.3.0 (2026-11-30)

- **专属写作风格系统**：新增 `writing-hub/references/style_template.md`。
  风格从用户档案里拆出来，独立成 `~/.workbuddy/writing_styles/*.md`，
  一个风格一个文件，`applies_to` 按文体绑定。支持三种用法：点名加载已有风格、
  描述需求现场生成（先确认再落盘）、不提就不加载
- **风格优先级明确**：反 AI 腔铁律 > 事实纪律 > 隐私审核 > 风格文件 > 模块默认。
  风格要求"多用破折号""多写排比"这类与铁律冲突时以铁律为准，并说明一句
- **路由记忆**：新增 `writing-hub/references/routing_memory.md` 与
  `~/.workbuddy/routing_memory.md`。把"用户纠正过路由"记成本地偏好表
- **记忆的克制设计**：只认三种纠正信号（明说不对、中途打断、`/模块名` 覆盖）；
  只纠一次不自动改，同一方向两次才生效；排除表立即生效；上限 30 条；
  只记触发词和模块名不记原话；用户当轮明说的话永远压过记忆
- 明确写清能力边界：skill 是纯 markdown，**没有代码执行和埋点**，
  这是约定式记忆不是自动学习——文档里不假装它是机器学习
- `writing-hub` 新增 Step 1.5（查路由记忆）、Step 1.6（加载风格）、
  Step 6（纠正时记一笔），核心引用表补两行，并新增「本地私有文件」对照表
- `.gitignore` 补 `routing_memory.md` 与 `writing_styles/`
- README 补「自定义专属风格」「按使用习惯调整路由」「本地私有文件一览」三节

### v2.2.0 (2026-11-30)

- **双通道架构**：`writing-hub`、`essay-writing`、`transcript-writing` 保持
  model-invocable；`job-writing`、`campus-writing`、`english-writing`、
  `science-writing`、`story-writing` 加 `disable-model-invocation: true`，
  只走 `/模块名` 或 hub 读正文
- 常驻 catalog 的 description 从 **2084 字符降到 264**（-87%），每轮请求都省
- 八个 description 全部重写为路由导向的短句，路由规则从 description 收回正文，
  不再与 `routing_table.md` 双份漂移
- `writing-hub` 模块清单加「通道 / 正文路径」两列，明确按需模块的加载方式
- 路由兜底改为三分支：模块缺失、`skill` 工具报 not available、平台自带 Skill 不存在
- 隐私审核改为双模式：交互场景停下确认，无人值守场景自行处理并附复核清单
- README 修正七/八目录矛盾；安装说明补通道差异与不认 `disable-model-invocation`
  的平台会退化这一点

### v2.1.0 (2026-09-12)

- 新增 `transcript-writing`：录音逐字稿 → 精辟长文（播客/访谈/讲座）
- 质量基准 = 用户指定的知乎标杆文章（思维萃取实验室《抵抗色情是最糟的打法》），
  提炼为十条质量标准；复用 essay-writing 三层原则 + writing-hub 反 AI 腔/隐私审核
- 八步工作流：输入识别（文本/音频转写）→ 清洗结构化 → 七类素材提炼 →
  结构选型（主题分层体 + 单人/辩论/实操三变体）→ 保真成文 → 质量校审 → 隐私审核 → 交付
- 引语纪律：原话逐字、归属明确、英文素材双语呈现（中文在前 + 英文原句）
- 诚实标注：无出处数据 / 未定论研究 / 被证伪说法三类缺口三类标法
- 路由表新增"逐字稿成文"文体；README 安装目录更新为八目录

### v2.0.1 (2026-09-11)

- **整合 ima 知识库 skill**：分析 9 个 ima 自建 skill，判定重复/可用/跳过
- 新增 `science-writing`：知识科普体（费曼式）——重建自 ima `science-popularization`
- 新增 `story-writing`：知乎故事型回答（8 种故事模板）——重建自 ima `zhihu-story`
- `essay-writing` 新增**公众号爆款传播模式**：五段式骨架（标题钩子→故事开场→分层论证→转折升级→金句收束）——吸收 ima `wechat-longform`
- `writing-hub` 反 AI 腔指南新增**场景化分级去味**（chat/status/docs/public-writing 四级力度）——吸收 ima `shuorenhua`
- 路由表扩充：科普/故事/传播/玄学边界；明确 ima `novel-webstory` 归官方 novel skill
- README：新增 ima skill 整合对照表与说明

### v2.0.0 (2026-09-11)

- **架构重构**：单 Skill → 写作套件（writing-hub 总控 + 4 个模块 Skill）
- 新增 `job-writing`：求职材料（简历/求职信/面试/自我介绍），证据替代形容词 + STAR
- 新增 `campus-writing`：校园行政文案（通知/请示/函/总结/方案），公文规范 + 六要素
- 新增 `english-writing`：英文写作润色（邮件/自我介绍/学术润色/中译英），地道优先
- 新增 `writing-hub/references/routing_table.md`：文体×平台→目标完整路由表
- 核心资产上提至 writing-hub（反AI腔/用户档案/隐私审核），模块按需引用
- 反 AI 腔指南升级为跨文体通用（不再只服务议论文）
- README 重写：多平台安装说明（豆包/WorkBuddy/通用）、互补策略边界表
- 与平台官方写作 Skill 建立互补路由，避免重复造轮子

### v1.6.0 (2026-06-21)（essay-writing 历史版本）

- 检查清单 14→18 项；轻量档案入口；平台检测默认知乎；Output Format 章节
- 完整历史见 essay-writing 早期提交

## 许可

MIT License
