# Routing Table — 写作路由判定表

> 本表是 writing-hub 的完整路由依据。判定顺序：**文体关键词 > 平台关键词 > 默认**。

## 一、按文体路由

| 用户意图（触发词） | 文体 | 路由目标 |
|-------------------|------|---------|
| 议论文、观点文、社会评论、时评、深度长文、看法、如何看待 | 议论文/观点 | `essay-writing` |
| 知乎回答、知乎体、回答、答题 | 知乎回答 | `essay-writing` |
| 科普、讲原理、通俗解释、费曼、给非专业的人讲清楚 | 科普 | `science-writing` |
| 用故事写、讲个经历、叙事、真实例子、故事型回答 | 故事 | `story-writing` |
| 公众号文章、推文、微信长文、10w+、要能传播 | 公众号 | `essay-writing`（观点/传播两模式） |
| 小红书笔记、RED、笔记、种草 | 小红书 | `essay-writing`（观点向）或 `doubao-newmedia-writing`（带货/种草向） |
| 抖音脚本、口播、短视频文案 | 抖音 | `essay-writing`（观点口播）或 `doubao-newmedia-writing`（带货/剧情向） |
| 简历、求职信、cover letter、自我介绍（求职）、面试问答、职业规划陈述 | 求职材料 | `job-writing` |
| 通知（行政）、请示、函件、申请（行政/学生）、工作总结、活动方案、倡议书 | 校园行政 | `campus-writing` |
| 英文邮件、英文自我介绍、英文润色、英语作文批改、英语教学材料 | 英文写作 | `english-writing` |
| 学术论文、科研写作、期刊投稿 | 学术 | 官方 `doubao-academic-polish` / `doubao-academic-researcher` |
| 论文润色、语法修改、表达提升 | 学术润色 | 官方 `doubao-academic-polish`（中文）或本套件 `english-writing`（英文） |
| 母稿改写、一稿多发、多平台改写 | 改写 | 官方 `doubao-multiplatform-rewrite` |
| 去 AI 味、别像 AI 写的、说人话、审稿 | 润色 | 本套件反 AI 腔闸门（含场景分级）或官方 `doubao-human-signal` |
| 小说、网文、故事创作、爽文 | 虚构 | 官方 `doubao-novel-writing`（**不在本套件范围**；ima 的 novel-webstory 同归此处） |
| 短剧、微电影剧本 | 虚构 | 官方 `doubao-creative-drama`（**不在本套件范围**） |
| 手册、白皮书、书籍、长报告 | 长文档 | 官方 `doubao-book-writer`（**不在本套件范围**） |
| 占卜、算卦、起卦 | 玄学 | **不路由**（非写作体系，ima 的 dayan-divination 保持 ima 内使用） |

## 二、平台判定（文体模糊时）

| 用户表述 | 判定平台 | 路由 |
|---------|---------|------|
| "回答" / "问题" / "怎么看" | 知乎 | essay-writing |
| "推文" / "公众号" / "微信长文" | 公众号 | essay-writing |
| "笔记" / "小红书" / "RED" | 小红书 | essay-writing 或官方 newmedia |
| "脚本" / "短视频" / "口播" | 抖音 | essay-writing 或官方 newmedia |
| 多平台同时提及 | 主平台 + 文末附差异 | essay-writing |

## 三、混合需求处理

- **主次结构**：如"把这篇公众号文章改成简历" → 主文体（求职）路由到 job-writing，
  交付时按来源文体校验素材完整性。
- **观点 + 求职**："面试时讲一段自己的观点" → 主路由 job-writing，素材可来自
  essay-writing 的用户档案场景。
- **英文 + 观点**："用英文写一篇议论文" → 主路由 essay-writing（结构方法），
  语言规范由 english-writing 的英文质量标准把关。

## 四、优先级冲突规则

1. 用户显式点名的 Skill / 平台 > 关键词推断
2. 文体关键词 > 平台关键词
3. 用户说"就用官方 skill" / "不要用这个套件" → 尊重用户选择，直接路由官方
4. 路由不确定时，先问一句（一次性），不要猜

## 五、路由失败兜底

- 目标 Skill 未安装 → 由 writing-hub 按其模块清单的核心方法直接执行（hub 自含
  通用质量闸门，产出可接受但不保证模块级完整流程），并提示用户安装对应模块。
