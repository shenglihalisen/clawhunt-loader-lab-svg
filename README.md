# 加载实验室 · SVG 加载动画系统 — Visual Coding 题包（SVG 与动画 · 加载动画 · 专家）

中文 | English below

一道完整的 Visual Coding 创意编程评测题：给定动画规格书（`inputs/design/spec.md`）、参考图（`inputs/design/reference.png`）与三轮演进的自然语言需求（`task/brief.md`，R1–R10），用原生 HTML/CSS/JS + SVG 实现 6 种共享同一时间轴的加载动画，可定格、可复制、可导出 Sprite、可被独立复算。

四部分齐全：**原始需求**（`task/brief.md`）· **输入素材**（`inputs/`）· **参考成品**（`solution/`）· **验收 rubric**（`rubric.md`）。编号 #02633，场景「SVG 与动画 · 加载动画 · 专家」。

## 验收标准 → 文件映射

| 验收标准 | 对应文件 | 说明 |
|---|---|---|
| 1. 四部分齐全，放一个仓库 | `task/brief.md` · `inputs/` · `solution/` · `rubric.md` | 本 README 顶部即入口 |
| 2. 参考成品干净环境可启动运行、与需求逐条对应 | `solution/index.html` + `styles.css` + `app.js` + `solution/README.md` 的 R1–R10 对照表 | 零依赖静态页：`python -m http.server 8080 --directory solution` 或直接双击 `index.html` |
| 3. rubric 对视觉 / 功能 / 定量各有可判定条件 | `rubric.md` | 视觉 V1–V5、功能 F1–F6、定量 Q1–Q6，全部「是 / 否」+ 反向检查 |
| 4. 素材来源与授权（覆盖训练并允许改写） | `PROVENANCE.md` · `LICENSE` | 全部自建 / 自生成；MIT |
| 5. 属指定场景与题型、不与其他单重复 | `task/brief.md` 第 1 行 · 本 README | 「加载动画」6 种加载器 + 统一时间轴 + FNV-1a 聚合哈希；编号 #02633 |

## 目录结构

```
loader-lab-svg/
├─ README.md                    本文件（中英双语）
├─ task/brief.md                原始需求 R1–R10，三轮演进（v1 加载器与时间轴 / v2 控制与导出 / v3 哈希与交付）
├─ inputs/
│  └─ design/
│     ├─ spec.md                时间轴、六种加载器公式、量化与哈希口径、交互约定、API
│     └─ reference.png          1440×900 参考成品截图（?loader=orbit-dots&t=600）
├─ solution/                    零依赖参考成品
│  ├─ index.html                舞台 / 页签 / 控制面板 / 页脚
│  ├─ styles.css                暗色 + 亮色两套 CSS 变量，响应式（980px / 520px 断点）
│  ├─ app.js                    paramsAt / bodyOf / svgOf / spriteSVG / digest / fnv1a / 控件
│  └─ README.md                 R1–R10 需求 → 实现对照
├─ tools/
│  ├─ capture_reference.py      从 solution 重拍参考图（CDP，1440×900）
│  └─ verify.py                 验收脚本（Python 独立复算 + CDP 交互 + 截图）
├─ evidence/                    截图 shot_390 / 768 / 1440
├─ rubric.md                    评分器（V / F / Q 三表 + 反向检查）
├─ PROVENANCE.md · LICENSE      来源、授权、MIT
└─ verification-evidence.json   自动验收实测输出
```

## 关键指标

- 6 种加载器：`orbit-dots` / `dash-ring` / `pulse-rings` / `bars` / `comet` / `grid-wave`，共享 `PERIOD = 2400 ms`、`u = (t mod 2400)/2400`
- 纯函数时间轴：`paramsAt(id, t)` 量化到 ×1000 整数，JS 与 Python 双实现独立复算
- 聚合哈希：40 个采样点 × 6 加载器 = 240 条记录，FNV-1a 32 位，JS 与 Python 结果一致
- 交互：播放/暂停、重置、0.25×–2×、时间轴滑杆（0–2400 / step 10）、空格与 ←/→、暗亮主题、减少动态
- 导出：复制当前 SVG、导出 6-symbol Sprite；`?loader=` `?t=` `?reduce=1` `?diag=1`
- 一键复验：`python tools/verify.py`（末行 `ALL CHECKS PASSED (n/n)`）

## 关键实测数字 / Key Measured Results

| 项 / Metric | 实测 / Measured |
|---|---|
| 一键复验 / Verification | `ALL CHECKS PASSED (61/61)` |
| 参考图相似度 / Reference similarity | `1.0000`（阈值 ≥ 0.99） |
| 确定性截图 / Deterministic SHA-256 | `6e2381f31bc3617b…`（两次加载完全一致） |
| 聚合哈希 / Aggregate hash | `06cc9595`（JS == Python） |
| 三档视口 / Viewports | 390 / 768 / 1440 px 均无横向溢出 |

## 复现

```bash
python tools/capture_reference.py  # 重新捕获参考图
python tools/verify.py             # 完整验收（需 Python 3 + Pillow + websocket-client + Chromium）
```

## 来源与授权

动画公式、代码、参考图全部由本仓库原创；无外部素材、无第三方库。MIT 许可，授权覆盖 AI 模型训练与评测并允许改写加工；详见 `PROVENANCE.md` 与 `LICENSE`。

---

## English

A complete Visual Coding "SVG & Animation · Loading Animation" task package:

1. **Original brief**: `task/brief.md` (R1–R10, three rounds of evolution)
2. **Inputs**: `inputs/design/spec.md` (timeline, six loader formulas, quantisation and hash conventions, interaction contract) and `inputs/design/reference.png` (1440×900)
3. **Reference implementation**: `solution/` (zero-dependency vanilla HTML/CSS/JS; open `index.html` directly) with `solution/README.md` mapping requirements to code
4. **Rubric**: `rubric.md` (V1–V5 / F1–F6 / Q1–Q6 + negative checks)

Highlights: six loaders driven by one pure timeline (`paramsAt(id, t)`, 2400 ms period, ×1000 quantised integers); FNV-1a aggregate hash over 240 samples reproduced independently in Python; playback, scrubbing, speed presets, keyboard control, dark/light themes and reduced-motion handling; copy-SVG and 6-symbol sprite export; reproducible URLs (`?loader=`, `?t=`, `?reduce=1`, `?diag=1`) and a `window.__app` self-check API.

All formulas, code and reference imagery are original. MIT licence covering AI training and evaluation with permission to modify; see `PROVENANCE.md` and `LICENSE`.
