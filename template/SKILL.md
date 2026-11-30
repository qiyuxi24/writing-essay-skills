---
name: skill-folder-name
description: "做什么（一句）。何时用（触发词）。不做什么。"
---

# Skill 标题 — 一句话定位

> 复制本目录到 `<仓库根>/<新模块名>/`，把 `name` 改成目录名（必须一致），
> 然后填下面四节。四节名字与顺序固定，`Verify` 与 `Do not` 必须在文末。
> 写法规范见 `../writing-hub/references/module_contract.md`。
>
> **建完还要改两处，缺一处模块就永不触发**（verify 会拦，但别等它报错）：
> 1. `../writing-hub/references/routing_table.md` **§一** 加模块行（模块名 / 通道 / 正文路径 / 覆盖场景）
> 2. 同文件 **§二**「按文体路由」加一行触发词——**模型判文体读的是这里，不是 §一**
>
> 通道默认按需：frontmatter 加 `disable-model-invocation: true`。要自动通道先算
> 常驻预算（`verify` 会报当前占用），超了就按 `AGENTS.md` 的分配政策做减法。

> 共享件（用户档案、反 AI 腔、事实纪律、隐私审核）见
> `../writing-hub/references/module_contract.md` §一。
> 具体场景的做法见 `references/tactics.md`（按场景查，命中才细读）。

## 核心方法

这个文体/能力为什么这么写。原则、心智模型、最容易搞错的地方。

不要在这里堆清单——超过一屏的清单、词表、模板库外置到 `references/`，
并在正文写清**什么时候**去读它。

**经验不要写在这里。** 会随行业/平台/用户变化而失效的具体做法，进
`references/tactics.md`（见 `../writing-hub/references/experience_layer.md`）。
正文只放不会失效的方法。

## 写作流程

按顺序的步骤，每步可执行。写"先做 A，再做 B"，不写"注意质量"。

第 1 步之后加一句：查 `references/tactics.md` 有没有命中的场景。

## Verify

交付前逐条检查，每条必须**读完能立刻判断过没过**。

- 上限：破折号 ≤3、正文 ≤150 行
- 禁令：无"第一/第二/第三"、无未标注来源的数字
- 比例：被动语态 ≤10%、每 300 字 ≥1 个具体场景

## Do not

禁止什么 + **为什么**。只写禁令不写原因，遇到边缘情况就会自行放宽。

- 不写虚假经历、不夸大 —— 这是合规底线，不是风格偏好
