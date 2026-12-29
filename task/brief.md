# 需求书 · 加载实验室（SVG 加载动画）

委托方是「数仓同步平台」的前端组。控制台里各处的 loading 图标风格不统一，想收成一套 6 种 SVG 加载动画；另外要求能定格、能复制、能导 Sprite，数字还要能被测试复算。下面按三轮沟通记，编号 R1–R10 对应评分表。

## 第一轮：六种加载器 + 一条时间轴

- **R1 六种加载器**：6 个页签：轨道三点 `orbit-dots`、半环扫描 `dash-ring`、脉冲涟漪 `pulse-rings`、五柱律动 `bars`、彗星尾迹 `comet`、九宫波动 `grid-wave`。默认 `orbit-dots`；切页签时标题、公式、`data-loader`、说明卡一起更新。
- **R2 纯函数时间轴**：周期 `PERIOD = 2400 ms`，相位 `u = (t mod 2400)/2400`。每种加载器在任意 `t` 的几何和透明度都由 `paramsAt(id, t)` 算出来（量化到 ×1000 的整数），SVG 也用同一份量化参数生成。别用 CSS `@keyframes`、SMIL，或者几组互不相关的定时器。
- **R3 几何规格**：`viewBox 0 0 100 100`，圆心 `(50,50)`，轨道半径 `30`，`C = 2π·30`。六种加载器的公式、元素数（4 / 2 / 3 / 5 / 7 / 9）和量化顺序按规格书第 2 节。

## 第二轮：控制、定格、导出

- **R4 播放控制**：默认 `t=0` 自动播放；`#btn-play` 播放/暂停；`#btn-reset` 回 0；速度 0.25× / 0.5× / 1× / 2×；播放走 `requestAnimationFrame`，`t` 对 2400 取模循环。
- **R5 时间轴**：`#scrub` 0–2400，步长 10；拖动即暂停并定格；时间码 `t = X.XXX s`。
- **R6 键盘**：`Space` 播放/暂停；`← / →` 步进 ∓30 ms 并暂停。
- **R7 双主题**：`#chk-theme` 切换暗色 / 亮色（`body[data-theme]`），两边都要看得清。
- **R8 减少动态**：`#chk-reduce` 或系统 `prefers-reduced-motion: reduce` → 冻结播放，状态位显示「减少动态：定格」。
- **R9 导出**：`#btn-copy` 生成当前加载器的完整 `<svg>`（写入 `window.__app.lastCopy`）；`#btn-sprite` 生成含 6 个 `<symbol id="ld-<id>">` 的 Sprite（写入 `window.__app.lastSprite`）；两者都在 `#copyStatus` 给出反馈。

## 第三轮：可复算、可复现、交付

- **R10 聚合哈希与交付**：按规格书第 3 节算 240 条采样（40 个时刻 × 6 个加载器）的 FNV-1a 32 位聚合哈希，JS 和 Python 两套实现结果必须相同；支持 `?loader=<id>`、`?t=<ms>`（定格不自动播放）、`?reduce=1`、`?diag=1`；暴露 `window.__app`（`loaders / paramsAt / aggHash / svgOf / spriteSVG / state / setLoader / setTime / setSpeed / play / pause / diag`）。交付公开仓库：中英 `README.md`、`LICENSE`、`PROVENANCE.md`、`task/brief.md`、`inputs/`、`solution/`（含对照表）、`rubric.md`、`tools/capture_reference.py`、`tools/verify.py`、`evidence/`、`verification-evidence.json`。零依赖、无外链，MIT 授权（覆盖 AI 训练和评测，允许改写）。

## 验收对照

| 验收要求 | 对应文件 |
|---|---|
| 四部分齐全，放一个目录/仓库 | `task/brief.md`、`inputs/`、`solution/`、`rubric.md` |
| 参考成品干净环境可运行，与需求逐条对应 | `solution/index.html`（双击或静态服务），对应关系见 `solution/README.md` |
| rubric 对视觉、功能、定量各有可判定条件 | `rubric.md` 的 V1–V5 / F1–F6 / Q1–Q6 |
| 附素材来源与授权说明 | `PROVENANCE.md`、`LICENSE` |
| 属指定场景与题型，不与其他单重复 | 「加载动画」6 种加载器 + 统一时间轴 + FNV-1a 聚合哈希，编号 #02633 |
