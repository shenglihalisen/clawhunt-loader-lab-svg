# 原始需求 · 加载实验室（SVG 加载动画系统）

> Visual Coding 题包 · 场景「SVG 与动画」· 子题「加载动画」· 难度：专家 · 编号 #02633
>
> 本题是一道**评测题**：给出动画规格书（`inputs/design/spec.md`）与参考图（`inputs/design/reference.png`），要求用原生 HTML/CSS/JS + SVG 实现 6 种可复算、可定格、可导出的加载动画。`solution/` 为通过全部 rubric 的标准答案，`rubric.md` 为评分器。需求分三轮演进（R1–R10）。

## 背景（委托方口吻）

「数仓同步平台」的控制台里散布着一堆形态各异的转圈加载图标，设计团队想统一成一套 6 种 SVG 加载动画，并且要求：**同一个时间轴、可定格、可复制、可导出 Sprite、数字能被测试复算**。外包做到一半跑路了，只留下这份规格书。用原生技术实现，不要动画库。

## 第一轮需求（v1 · 六种加载器与统一时间轴）

- **R1 六种加载器**：页面提供 6 个页签：轨道三点 `orbit-dots`、半环扫描 `dash-ring`、脉冲涟漪 `pulse-rings`、五柱律动 `bars`、彗星尾迹 `comet`、九宫波动 `grid-wave`。默认选中 `orbit-dots`；切换页签时标题、公式、`data-loader` 与说明卡同步更新。
- **R2 纯函数时间轴**：周期 `PERIOD = 2400 ms`，相位 `u = (t mod 2400)/2400`。每种加载器在任意 `t` 的几何/透明度都由纯函数 `paramsAt(id, t)` 计算（量化到 ×1000 整数），SVG 标记由同一份量化参数生成；**不得**使用 CSS `@keyframes`、SMIL 或多组互不相关的定时器。
- **R3 几何规格**：`viewBox 0 0 100 100`，圆心 `(50,50)`，轨道半径 `30`，`C = 2π·30`。六种加载器的公式、元素数（4 / 2 / 3 / 5 / 7 / 9）与量化顺序严格按规格书 §2。

## 第二轮需求（v2 · 控制、定格与导出）

- **R4 播放控制**：默认 `t=0` 自动播放；`#btn-play` 播放/暂停；`#btn-reset` 回 0；速度 0.25× / 0.5× / 1× / 2×；播放用 `requestAnimationFrame`，t 对 2400 取模循环。
- **R5 时间轴**：滑杆 `#scrub` 范围 0–2400、步长 10；拖动即暂停并定格到该毫秒；时间码 `t = X.XXX s`。
- **R6 键盘**：`Space` 播放/暂停；`← / →` 步进 ∓30 ms 并暂停。
- **R7 双主题**：`#chk-theme` 在暗色 / 亮色之间切换（`body[data-theme]`），两套颜色都清晰可读。
- **R8 减少动态**：`#chk-reduce` 或系统 `prefers-reduced-motion: reduce` → 冻结播放并在状态位显示「减少动态：定格」。
- **R9 导出**：`#btn-copy` 生成当前加载器的完整 `<svg>`（写入 `window.__app.lastCopy`）；`#btn-sprite` 生成含 6 个 `<symbol id="ld-<id>">` 的 Sprite（写入 `window.__app.lastSprite`），两者均在 `#copyStatus` 给出反馈。

## 第三轮需求（v3 · 可复算、可复现与交付）

- **R10 聚合哈希与可复现定位**：按规格书 §3 计算 240 条采样的 FNV-1a 32 位聚合哈希（JS 与 Python 独立复算须相同）；支持 `?loader=<id>`、`?t=<ms>`（定格且不自动播放）、`?reduce=1`、`?diag=1`；暴露 `window.__app`（`loaders / paramsAt / aggHash / svgOf / spriteSVG / state / setLoader / setTime / setSpeed / play / pause / diag`）。交付公开仓库：中英 `README.md`、`LICENSE`、`PROVENANCE.md`、`task/brief.md`、`inputs/`、`solution/`（+ 对照表）、`rubric.md`、`tools/capture_reference.py`、`tools/verify.py`、`evidence/`、`verification-evidence.json`；零依赖、无外链、MIT 授权覆盖 AI 训练与评测并允许改写。

## 验收标准映射

| 平台验收标准 | 对应交付 |
|---|---|
| 1. 四部分齐全，放一个目录/仓库 | `task/brief.md`、`inputs/`、`solution/`、`rubric.md` |
| 2. 参考成品干净环境可运行，与原始需求逐条对应 | `solution/index.html`（直接双击或静态服务），`solution/README.md` 需求→实现对照表 |
| 3. rubric 对视觉、功能、定量结果各有可判定（是/否）条件 | `rubric.md` V1–V5 / F1–F6 / Q1–Q6 |
| 4. 附素材来源与授权说明 | `PROVENANCE.md`、`LICENSE` |
| 5. 属指定场景与题型，不与其他单重复 | 「加载动画」6 种加载器 + 统一时间轴 + FNV-1a 聚合哈希，编号 #02633，与同批其它题题材互不重复 |
