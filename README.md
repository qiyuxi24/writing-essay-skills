# Writing Skills — 中文写作 Skill 套件

> 一套可独立安装、按场景路由的写作 Skill 套件。核心是 **writing-hub 总控** +
> **各文体模块**（见下方结构树），与各平台的官方写作 Skill **互补共存**：官方能干的直接路由过去，
> 本套件只做它擅长的——观点深度 + 反 AI 腔 + 个性化。

[![License](https://img.shields.io/badge/license-MIT-green)](LICENSE)

## 这是什么

从 `essay-writing` 议论文 Skill 演化来的写作套件，解决四个问题：

1. **单一 Skill 覆盖不足** —— 原来只写议论文，现在能路由到求职、校园行政、英文写作。
2. **重复造轮子** —— 小红书、学术等场景平台已有官方 Skill，直接路由复用。
3. **平台绑定** —— 用标准 frontmatter，可装到豆包 / WorkBuddy / Claude Code 等。
4. **流程缺失** —— 以前只有文体知识，没有写作过程；现在五阶段各有产物，
   能中断、能回退、能查出哪一步没做到。

## 三条主线

| | 是什么 | 入口 |
|---|---|---|
| **双通道** | 高频模块常驻 catalog，低频模块不占常驻 token，靠 `/模块名` 触发 | [`writing-hub/references/routing_table.md`](writing-hub/references/routing_table.md) |
| **五阶段流水线** | 判体 → 定调 → 备料 → 成文 → 校验，每阶段交一张卡 | [`writing-hub/references/writing_pipeline.md`](writing-hub/references/writing_pipeline.md) |
| **个性化** | 身份档案、专属风格、路由记忆三个本地私有文件 | [`docs/personalize.md`](docs/personalize.md) |

## 套件结构

```
writing-essay-skills/
├── writing-hub/            # 门面·自动通道：判体 → 编排 → 兜底
│   └── references/         #   路由表、流水线、模块契约、共享闸门
├── essay-writing/          # 议论文/观点文（知乎/公众号/小红书/抖音）·自动
├── transcript-writing/     # 逐字稿 → 精辟长文 ·自动
├── skill-authoring/        # 怎么写 Skill ·自动
├── science-writing/        # 科普 ·按需
├── story-writing/          # 故事型回答 ·按需
├── job-writing/            # 求职材料 ·按需
├── campus-writing/         # 校园行政文案 ·按需
├── course-report/          # 课程报告（思政/读书/论文/大作业）·按需
├── english-writing/        # 英文写作与润色 ·按需
├── gaokao-essay/           # 高考议论文（材料/任务驱动/漫画）·按需
├── */references/tactics.md # 各模块的经验库（越用越厚，见下）
├── scripts/                # verify.mjs 门禁 / install.mjs 安装器
├── template/SKILL.md       # 新模块骨架
├── docs/                   # install.md / personalize.md
├── AGENTS.md               # 仓库契约（改代码的人看）
└── CHANGELOG.md            # 版本历史
```

**两个通道的区别**：自动通道的模块常驻会话 catalog，模型能自己发现并调用；
按需通道的模块不占常驻 token，要用户打 `/模块名`，或由门面读取正文。
两条路的产出质量一样，差别只在"谁先想到用它"。

## 五阶段流水线

```
① 判体 ──→ ② 定调 ──→ ③ 备料 ──→ ④ 成文 ──→ ⑤ 校验
 文体卡     基调卡      素材卡      草稿      校验报告
```

每阶段必须交出一张可看见的卡。**没有产物就无法校验，也无法中断后续跑**——
"定调"如果只是心里想了一下，第 ⑤ 步就查不出跑调。

| 档 | 触发 | 跑哪些 | 交付 |
|---|---|---|---|
| **快写** | <800 字、公文、材料已齐 | ①③④⑤（跳过定调） | 成稿 + 一行校验结论 |
| **标准** | 观点文、科普、故事 | ①②③④⑤ | 成稿 + 基调卡 + 清单结果 |
| **深做** | >3000 字、需调研 | 全五阶段 | 成稿 + 三张卡 + 校验报告 |

**跳档必须声明**："本次用议论文默认基调，未单独定调"。默默跳过等于让用户以为
你定过调，出了偏差他无从判断是谁的问题。

备料阶段的**素材卡**是五栏（已核实 / 待核实 / 场景 / 引语 / 类比），一次性产物、
不落库，检索预算按档位卡死（0 / 5 / 15 次）。铁律：**待核实项不许当事实写进正文**。

## 经验层：越用越准

方法会稳定，经验会一直长。所以**正文只放方法，经验进各模块的 eferences/tactics.md**。

| 想加的东西 | 加在哪 | 判据 |
|---|---|---|
| 这个文体永远该这么做 | SKILL.md 正文 | 不会因行业、平台、用户变化而失效 |
| 某种情况下这样做 | eferences/tactics.md | 有明确场景，换个场景就不适用 |
| 词表、模板、平台差异 | 其它 eferences/*.md | 需要时才读，不必每次读 |

每条经验必须写全五个字段：**场景 / 做法 / 为什么 / 来源 / 验证**。
ode scripts/verify.mjs
会逐条检查，缺字段直接报错。当前各模块共 74 条经验。

**它为什么不会失控**：只追加不重写（纠错标注"修正"，被取代的写"替代：<旧标题>"），
单文件超过 120 行就按子场景拆分。想知道一条经验该不该进仓库，看它属于哪一类：

- 进仓库：eferences/tactics.md —— 换个人写同一个文体也成立
- 不进仓库：~/.workbuddy/writing_styles/*.md —— 只是你自己的口味

规则全文在 [writing-hub/references/experience_layer.md](writing-hub/references/experience_layer.md)。

## 安装

```bash
git clone https://github.com/qiyuxi24/writing-essay-skills.git
cd writing-essay-skills
node scripts/install.mjs --target workbuddy   # 或 doubao / claude / dsh
```

全部目录必须装进**同一个** skills 根目录，跨目录引用才成立。各平台细节、
只装部分模块、卸载、以及「装完技能没出现」怎么办，见
[`docs/install.md`](docs/install.md)。

## 使用方式

直接说需求，门面判断文体并路由：

```
"帮我写一篇知乎回答：学历通胀是事实还是焦虑"     → essay-writing（自动）
"把这份播客逐字稿整理成一篇精辟文章"             → transcript-writing（自动）
"给我讲清楚卷积神经网络是怎么工作的"             → science-writing（按需）
"用故事写一个我大学选专业的经历"                 → story-writing（按需）
"帮我写一封给嘉立创 AI 岗的求职信"               → job-writing（按需）
"写一份班级秋游活动方案"                         → campus-writing（按需）
"写一篇思政实践报告，2000 字以上"               → course-report（按需）
"帮我把这段自我介绍改成英文"                     → english-writing（按需）`n"按高考标准写一篇材料作文，800 字"               → gaokao-essay（按需）
```

按需通道的模块也可以直接打命令注入完整正文：

```
/job-writing      /campus-writing    /course-report`n/english-writing  /gaokao-essay
/english-writing
/science-writing  /story-writing
```

命令要和 skill 名完全一致，中间不能有别的字符粘着。

## 质量体系

三层校验，从下往上跑，下层不过就不用看上层：

| 层 | 检查什么 | 谁定义 |
|---|---|---|
| 通用闸门 | 编号 / 禁用词 / 自我辩护 / 虚构引用 / 标点 / 裸数字 / 隐私 | `writing-hub/references/core_principles.md` |
| 模块清单 | 各文体的专项质量项，每条可验证 | 各模块 `## Verify` |
| 事实复核 | 关键事实的来源是否支持正文的用法（仅深做档） | 人工抽 2-3 条 |

**所有检查项都是上限、禁令或比例**，不是"是否深刻""是否流畅"这类判不了的形容词。
写"句子 ≤25 词"不写"要简洁"——不可验证的标准等于没有标准。

## 与官方 Skill 的边界

| 场景 | 谁来做 | 原因 |
|---|---|---|
| 知乎/公众号观点长文 | `essay-writing` | 深度 + 反 AI 腔是本套件强项 |
| 小红书种草/带货笔记 | 装了官方 `doubao-newmedia-writing` 就用它 | 完整新媒体流程；没有则 `essay-writing` 观点向 |
| 学术论文 | 装了官方 `doubao-academic-*` 就用它 | 没有则英文走 `english-writing`，中文如实说明不覆盖 |
| 求职材料 / 校园行政 / 课程报告 / 英文润色 | 本套件对应模块 | 官方无专门覆盖 |
| 去 AI 味 | 本套件反 AI 腔闸门 | 官方 `doubao-human-signal` 存在时可叠加 |
| 小说/短剧/书籍 | 官方对应 Skill（存在时） | 本套件明确不做 |

> 「官方」指豆包平台的 `doubao-*` Skill。DSH 与 Claude Code 等环境默认没有它们，
> 此时不要声称复用，直接说明本套件不覆盖该场景。

## 开发

```bash
node scripts/verify.mjs     # 门禁：契约检查，非 0 不许提交
```

仓库结构、模块契约、改动流程、已知约束见 [`AGENTS.md`](AGENTS.md)；
版本历史见 [`CHANGELOG.md`](CHANGELOG.md)。

## 许可

MIT License
