# 加载实验室 · 6 组 SVG 加载动画

![首屏截图](evidence/shot_1440.png)

![768px](evidence/shot_768.png) · ![390px](evidence/shot_390.png)


给「数仓同步平台」控制台做的一套加载动画。6 个加载器共用一条 2400 ms 的时间轴，同一个 `t` 永远画出同一帧——所以能定格、能复制、能导 Sprite，也能拿 Python 独立复算。

## 怎么跑

双击 `solution/index.html`，或者 `cd solution && python -m http.server 8000`。

零依赖，不引外部字体和图片。常用入口：`?loader=comet&t=600` 定格到 600 ms；`?reduce=1` 看减少动态的定格效果。

## 仓库里有什么

- `task/brief.md` — 需求书（三轮：加载器和时间轴 → 控制与导出 → 哈希和交付）
- `inputs/design/spec.md` — 周期、6 个加载器的公式与量化顺序、哈希口径；`reference.png` 是 1440×900 参考截图
- `solution/` — `index.html` / `styles.css` / `app.js`；SVG 全部由 JS 字符串按 `paramsAt(id, t)` 现算
- `rubric.md` — 评分表（V1–V5 / F1–F6 / Q1–Q6）
- `tools/verify.py` — 独立复算 + 无头浏览器断言

## 六个加载器

| id | 名字 | 一句话 |
|---|---|---|
| orbit-dots | 轨道三点 | 三颗点绕核心公转，相位差 120° |
| dash-ring | 半环扫描 | 半周长虚线环转两周并同步偏移 |
| pulse-rings | 脉冲涟漪 | 三圈由内向外扩散、线性淡出 |
| bars | 五柱律动 | 五根圆角柱按 2 倍频起伏 |
| comet | 彗星尾迹 | 头绕圈，尾 6 个圆依次滞后并缩小 |
| grid-wave | 九宫波动 | 3×3 方块按行列相位波动 |

## 实测

| 项 | 结果 |
|---|---|
| `python tools/verify.py` | 72/72 |
| Python 复算 `paramsAt(id, 877)` | 6 个加载器逐项相等 |
| 聚合哈希（40 采样 × 6） | JS 与 Python 同为 `06cc9595` |
| 参考截图相似度 | 1.0000 |
| 截图确定性 | 两次独立加载 SHA 一致（`fd1dff6c…`） |
| 视口 | 390 / 768 / 1440 无横向滚动 |

## 说明

- 周期 2400 ms，`u = (t mod 2400) / 2400`；参数先 ×1000 取整再画，这样 JS 和 Python 的数才能逐位对上。
- 哈希是 FNV-1a 32 位，按 UTF-16 码元逐个异或；JS 侧用 `Math.imul`，避免 32 位乘法丢精度。
- 不用 CSS `@keyframes`：每帧都从 `t` 重新算一份 SVG 字符串。
- 参考图拍的是 `orbit-dots`、t = 600 ms 那帧。

> 逐条验收自查：[ACCEPTANCE.md](ACCEPTANCE.md)

## 已知边界

- 只验证了 Chromium 内核浏览器；Safari / Firefox 未做逐像素对照。
- 聚合哈希依赖浮点取整到 ×1000，换语言重实现需保证同样的取整顺序。
- 参考图拍的是 `orbit-dots`、t=600 ms 那一帧。

## 授权

MIT。原创内容，无第三方素材。详见 `PROVENANCE.md`。

---

**English.** Loader Lab is six SVG loaders on one 2400 ms timeline: `paramsAt(id, t)` returns the same quantised numbers for the same `t`, so every frame is reproducible, seekable, copyable as SVG and exportable as a six-symbol sprite. Includes dark/light themes, a reduced-motion switch, keyboard controls and a FNV-1a aggregate hash over 240 samples that matches between JS and Python. Open `solution/index.html` to try it, or run `python tools/verify.py` for the 72 checks. MIT.
