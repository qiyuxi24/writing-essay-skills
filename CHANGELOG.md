# 更新日志

版本历史的唯一出处。`package.json` 的版本号必须在本文件出现，`verify.mjs` 会检查。

## v3.3.0 (2026-11-30)

新增第十个模块 `course-report`（按需通道），覆盖课程作业这一类。

起因：思政实践报告、读书报告、课程论文在英文技能生态里**没有对应物**。把三个
参考仓库用「思政 / 读书报告 / 课程论文 / 实践报告 / 大作业 / 社会实践 / 书评」
七个关键词全搜了一遍，零命中。能借的只有形式，不是内容。

- **新增 `course-report/`**：核心方法是「读者是评分者，不是读者」——写公众号时想
  「读者会不会读下去」，写课程报告时该想「评分老师会在哪一条上扣分」。三类报告
  （实践 / 读书 / 课程论文）的本质差异、真实性三铁律、格式硬门槛各自成节。
- **新增 `references/genre_templates.md`**：三类报告的骨架模板 + 每类的常见失败
  + 通用格式确认清单（字数、字体、行距、封面、命名规则、查重）。
- **新增 `references/sizheng_discourse.md`**：思政话语作为**反 AI 腔通用闸门的
  明确例外区**。允许价值判断句、政策原话引用、理论术语；仍然禁止无指向空喊。
  核心判据可机械化执行：把形容词全删掉，看还剩不剩信息。含"理论联系实际"的
  三段式（现象 → 概念 → 对照），第三段"暴露出概念未覆盖的一面"才是得分点。
- **路由表新增一行**：思政实践报告 / 社会实践 / 实习报告 / 读书报告 / 书评 /
  读后感 / 课程论文 / 期末大作业 / 结课论文 → `course-report`。
- **混合需求新增两条**：课程作业 + 思政（话语规范走例外区）、课程作业 + 学术
  （课程论文走 `course-report`，期刊投稿走平台自带学术 Skill 或如实说明不覆盖）。

依据的公开评分标准：[河南质量工程职业学院思政实践报告写作指南](https://www.zlxy.edu.cn/mks/info/1061/1421.htm)
（2000 字下限、小四宋体、1.5 倍行距、禁网络拼凑「一经发现按不及格处理」、
零分档为剽窃抄袭）、[北京师范大学哲学学院读书报告评价标准](https://phil.bnu.edu.cn/tzgg/86878.html)
（优秀档要求「论从著出」，不合格档含「仅仅摘抄所读著作」）。

常驻 description 仍为 295/300 字符——新模块走按需通道，不占常驻预算。

## v3.2.0 (2026-11-30)

重组仓库结构。方法论一个字没改，改的是**东西放在哪**。

上一版的问题：同一份路由规则写了三处（门面的模块表、`routing_table.md`、README
的边界表），README 涨到 513 行，同时承担介绍、安装、路由说明、风格教程、更新日志
五个职责。改一处忘两处是迟早的事。

- **新增根 `AGENTS.md`**：仓库地图 + 模块契约 + 改动流程 + 已知约束。给改仓库的
  agent 看，使用者不必读。
- **路由收敛为唯一出处**：`writing-hub/references/routing_table.md` 现在同时承载
  模块清单（含通道与正文路径）和判定规则。门面 `writing-hub/SKILL.md` 删掉模块表，
  只保留「怎么判」和指路，从 151 行降到 141 行。
- **README 从 513 行砍到 150 行**：安装细节移到 `docs/install.md`，身份档案 /
  专属风格 / 路由记忆 / 隐私审核移到 `docs/personalize.md`，全部版本历史移到
  `CHANGELOG.md`。
- **`verify.mjs` 升级为门禁**：新增三项检查——路由表与磁盘目录一一对应、
  路由表的通道标注与 frontmatter 一致（防止用户按表操作撞 "not available"）、
  路由表正文路径可解析、根文档引用的仓库内路径存在、`package.json` 版本号必须
  出现在 `CHANGELOG.md`。`README` 版本号检查改为 `CHANGELOG` 检查。
- **新增 `template/SKILL.md`**：新模块骨架，四节齐全，复制即用。
- 检查项从 8 项增至 11 项，任一失败退出码 1。

## v3.1.0 (2026-11-30)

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
- 公众号爆款结构从 `essay-writing/SKILL.md` 外置到 `references/wechat_viral.md`。

## v3.0.0 (2026-11-30)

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
- 修正仓库目录名拼写：`writing-essey-skills` → `writing-essay-skills`
  （远程仓库地址本来是对的，只有本地目录名拼错）

## v2.3.0 (2026-11-30)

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

## v2.2.0 (2026-11-30)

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

## v2.1.0 (2026-09-12)

- 新增 `transcript-writing`：录音逐字稿 → 精辟长文（播客/访谈/讲座）
- 质量基准 = 用户指定的知乎标杆文章（思维萃取实验室《抵抗色情是最糟的打法》），
  提炼为十条质量标准；复用 essay-writing 三层原则 + writing-hub 反 AI 腔/隐私审核
- 八步工作流：输入识别（文本/音频转写）→ 清洗结构化 → 七类素材提炼 →
  结构选型（主题分层体 + 单人/辩论/实操三变体）→ 保真成文 → 质量校审 → 隐私审核 → 交付
- 引语纪律：原话逐字、归属明确、英文素材双语呈现（中文在前 + 英文原句）
- 诚实标注：无出处数据 / 未定论研究 / 被证伪说法三类缺口三类标法
- 路由表新增"逐字稿成文"文体

## v2.0.1 (2026-09-11)

- **整合 ima 知识库 skill**：分析 9 个 ima 自建 skill，判定重复/可用/跳过
- 新增 `science-writing`：知识科普体（费曼式）——重建自 ima `science-popularization`
- 新增 `story-writing`：知乎故事型回答（8 种故事模板）——重建自 ima `zhihu-story`
- `essay-writing` 新增**公众号爆款传播模式**：五段式骨架（标题钩子→故事开场→分层论证→转折升级→金句收束）——吸收 ima `wechat-longform`
- `writing-hub` 反 AI 腔指南新增**场景化分级去味**（chat/status/docs/public-writing 四级力度）——吸收 ima `shuorenhua`
- 路由表扩充：科普/故事/传播/玄学边界；明确 ima `novel-webstory` 归官方 novel skill

## v2.0.0 (2026-09-11)

- **架构重构**：单 Skill → 写作套件（writing-hub 总控 + 4 个模块 Skill）
- 新增 `job-writing`：求职材料（简历/求职信/面试/自我介绍），证据替代形容词 + STAR
- 新增 `campus-writing`：校园行政文案（通知/请示/函/总结/方案），公文规范 + 六要素
- 新增 `english-writing`：英文写作润色（邮件/自我介绍/学术润色/中译英），地道优先
- 新增 `writing-hub/references/routing_table.md`：文体×平台→目标完整路由表
- 核心资产上提至 writing-hub（反AI腔/用户档案/隐私审核），模块按需引用
- 反 AI 腔指南升级为跨文体通用（不再只服务议论文）
- 与平台官方写作 Skill 建立互补路由，避免重复造轮子

## v1.6.0 (2026-06-21)（essay-writing 历史版本）

- 检查清单 14→18 项；轻量档案入口；平台检测默认知乎；Output Format 章节
- 完整历史见 essay-writing 早期提交
