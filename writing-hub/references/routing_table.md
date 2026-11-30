# Routing Table — 路由判定表

> **本文件是路由的唯一出处。** 门面 `writing-hub` 只说"怎么判"，不重复写"判到哪"。
> 判定顺序：**用户明说 > 文体关键词 > 平台关键词 > 默认**。

## 一、模块清单

模块分两个通道，区别只在**是否占用会话常驻 catalog**：

- **自动通道**——常驻 catalog，可直接调 `skill` 工具，也接受 `/模块名`。
- **按需通道**——`disable-model-invocation: true`，不进 catalog，**不能用 `skill`
  工具加载**。两条路都通：用户打 `/模块名` 直接注入；或 `read` 下表正文路径
  （相对 `writing-hub/SKILL.md` 所在目录）。

| 模块 | 通道 | 正文路径 | 覆盖场景 |
|------|------|---------|---------|
| `essay-writing` | 自动 | `../essay-writing/SKILL.md` | 议论文、观点文、社会评论、知乎回答、公众号文章（含爆款模式）、小红书、抖音口播 |
| `transcript-writing` | 自动 | `../transcript-writing/SKILL.md` | 播客/访谈/讲座逐字稿 → 单篇精辟长文 |
| `skill-authoring` | 自动 | `../skill-authoring/SKILL.md` | 创建、改造、审查 Agent Skill；description 怎么写 |
| `science-writing` | 按需 | `../science-writing/SKILL.md` | 知识科普、原理讲解、费曼式通俗解释 |
| `story-writing` | 按需 | `../story-writing/SKILL.md` | 知乎故事型回答、叙事写作、经历分享 |
| `job-writing` | 按需 | `../job-writing/SKILL.md` | 简历、求职信、自我介绍、面试问答、职业规划陈述 |
| `campus-writing` | 按需 | `../campus-writing/SKILL.md` | 校园行政通知、申请、请示、函件、工作总结、活动方案 |
| `course-report` | 按需 | `../course-report/SKILL.md` | 思政实践报告、读书报告/书评、课程论文、大作业 |
| `english-writing` | 按需 | `../english-writing/SKILL.md` | 英文邮件、英文自我介绍、英文润色、英语教学材料 |
| `gaokao-essay` | 按需 | `../gaokao-essay/SKILL.md` | 高考议论文、考场材料作文、任务驱动型作文、漫画作文、高中议论文作业 |

平台自带 Skill（装了才有，不在本仓库内）：`doubao-newmedia-writing`（新媒体全流程）、
`doubao-academic-*`（学术论文）、`doubao-multiplatform-rewrite`（一稿多发）、
`doubao-human-signal`（强制去 AI 味）、`doubao-novel-writing`（网文）。

> 当前环境没有这些 Skill 时**不要声称复用**，直接按本套件通用闸门执行并说明缺口。

## 二、按文体路由

| 用户意图（触发词） | 文体 | 路由目标 |
|-------------------|------|---------|
| 议论文、观点文、社会评论、时评、深度长文、看法、如何看待 | 议论文/观点 | `essay-writing` |
| 高考作文、考场作文、材料作文、任务驱动型作文、漫画作文、高中议论文、60分作文 | 高考议论文 | `gaokao-essay` |
| 知乎回答、知乎体、回答、答题 | 知乎回答 | `essay-writing` |
| 录音逐字稿、播客文字稿、访谈文本、对话记录转文章、整理成精辟文章 | 逐字稿成文 | `transcript-writing` |
| 科普、讲原理、通俗解释、费曼、给非专业的人讲清楚 | 科普 | `science-writing` |
| 用故事写、讲个经历、叙事、真实例子、故事型回答 | 故事 | `story-writing` |
| 公众号文章、推文、微信长文、10w+、要能传播 | 公众号 | `essay-writing`（观点/传播两模式） |
| 小红书笔记、RED、笔记、种草 | 小红书 | `essay-writing`（观点向）或 `doubao-newmedia-writing`（带货向，存在时） |
| 抖音脚本、口播、短视频文案 | 抖音 | `essay-writing`（观点口播）或 `doubao-newmedia-writing`（带货/剧情向，存在时） |
| 简历、求职信、cover letter、自我介绍（求职）、面试问答、职业规划陈述 | 求职材料 | `job-writing` |
| 通知（行政）、请示、函件、申请（行政/学生）、工作总结、活动方案、倡议书 | 校园行政 | `campus-writing` |
| 思政实践报告、社会实践报告、实习报告、读书报告、书评、读后感、课程论文、期末大作业、结课论文 | 课程报告 | `course-report` |
| 英文邮件、英文自我介绍、英文润色、英语作文批改、英语教学材料 | 英文写作 | `english-writing` |
| 写个 skill、做个技能、改这个 SKILL.md、审查技能、description 怎么写 | 技能创作 | `skill-authoring` |
| 学术论文、科研写作、期刊投稿 | 学术 | 装了 `doubao-academic-*` 则路由过去，否则 `english-writing` 处理语言层，内容与结构如实说明不覆盖 |
| 论文润色、语法修改、表达提升 | 学术润色 | 中文走本套件反 AI 腔闸门；英文走 `english-writing` |
| 母稿改写、一稿多发、多平台改写 | 改写 | 装了 `doubao-multiplatform-rewrite` 则路由，否则按 `essay-writing` 的平台适配章节逐个改写 |
| 去 AI 味、别像 AI 写的、说人话、审稿 | 润色 | 本套件反 AI 腔闸门（含场景分级） |
| 小说、网文、故事创作、爽文 | 虚构 | **不在本套件范围** |
| 短剧、微电影剧本 | 虚构 | **不在本套件范围** |
| 手册、白皮书、书籍、长报告 | 长文档 | **不在本套件范围** |
| 占卜、算卦、起卦 | 玄学 | **不路由**（非写作体系） |

## 三、平台判定（文体模糊时）

| 用户表述 | 判定平台 | 路由 |
|---------|---------|------|
| "回答" / "问题" / "怎么看" | 知乎 | `essay-writing` |
| "推文" / "公众号" / "微信长文" | 公众号 | `essay-writing` |
| "笔记" / "小红书" / "RED" | 小红书 | `essay-writing` 或 `doubao-newmedia-writing`（存在时） |
| "脚本" / "短视频" / "口播" | 抖音 | `essay-writing` 或 `doubao-newmedia-writing`（存在时） |
| 多平台同时提及 | 主平台 + 文末附差异 | `essay-writing` |

## 四、混合需求处理

- **主次结构**：如"把这篇公众号文章改成简历" → 主文体（求职）路由到 `job-writing`，
  交付时按来源文体校验素材完整性。
- **观点 + 求职**："面试时讲一段自己的观点" → 主路由 `job-writing`，素材可来自
  `essay-writing` 的用户档案场景。
- **英文 + 观点**："用英文写一篇议论文" → 主路由 `essay-writing`（结构方法），
  语言规范由 `english-writing` 的英文质量标准把关。
- **课程作业 + 思政**：思政实践报告路由 `course-report`，话语规范见该模块的
  `references/sizheng_discourse.md`（反 AI 腔的例外区）。
- **课程作业 + 学术**：课程论文走 `course-report`（有评分表、不需原创研究）；
  期刊投稿走 `doubao-academic-*`（存在时）或如实说明不覆盖。

## 五、优先级冲突规则

1. 用户显式点名的 Skill / 平台 > 关键词推断
2. 文体关键词 > 平台关键词
3. 用户说"就用某个 skill" / "不要用这个套件" → 尊重用户选择
4. 路由不确定时，先问一句（一次性），不要猜
5. 路由记忆（`~/.workbuddy/routing_memory.md`）与本节冲突时，**用户本轮明说永远赢**

## 六、路由失败兜底

- **模块目录不存在** → 由 `writing-hub` 按核心闸门直接执行，并明确告诉用户
  缺哪个模块、装了能得到什么。不要假装读过不存在的正文。
- **`skill` 工具报 "not available for model invocation"** → 目标模块是按需通道，
  改用 `read ../<模块>/SKILL.md`，不要重试工具调用。
- **平台自带 Skill 不存在** → 不要声称"复用官方"，按通用闸门做，说明能力缺口。
