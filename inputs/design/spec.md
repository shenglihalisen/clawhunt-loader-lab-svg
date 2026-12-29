# 设计规范 · 加载实验室（SVG 加载动画系统）

## 1. 时间轴

- 周期 `PERIOD = 2400 ms`，无量纲相位 `u = (t mod 2400) / 2400 ∈ [0, 1)`。
- 所有图形都由 `paramsAt(id, t)` 纯函数生成：同一 `t` 必得同一组量化参数（整数，×1000 四舍五入），不得用 CSS `@keyframes`、SMIL 或独立定时器各自动画。
- 视图 `viewBox = 0 0 100 100`，圆心 `(50, 50)`，轨道半径 `30`，圆周长 `C = 2π·30 = 188.49556`。

## 2. 六种加载器

| id | 名称 | 公式 | 量化参数顺序（×1000 整数） |
|---|---|---|---|
| `orbit-dots` | 轨道三点 | `aᵢ = 2π(u + i/3)`；`xᵢ = 50 + 30cos aᵢ`，`yᵢ = 50 + 30sin aᵢ`（i = 0,1,2） | `x0,y0,x1,y1,x2,y2` |
| `dash-ring` | 半环扫描 | `rot = 720u`（deg）；`dashoffset = −C·u`；`dasharray = 94.25 94.25` | `rot, dashoffset` |
| `pulse-rings` | 脉冲涟漪 | `pᵢ = wrap(u + i/3)`；`rᵢ = 8 + 28pᵢ`；`oᵢ = 1 − pᵢ` （i = 0,1,2） | `r0,o0,r1,o1,r2,o2` |
| `bars` | 五柱律动 | `hᵢ = 14 + 38·|sin(π(2u + 0.15i))|`（i = 0..4）；柱宽 8，底边 `y = 82`，`x = 20 + 13i` | `h0..h4` |
| `comet` | 彗星尾迹 | `phaseᵢ = wrap(u − 0.03i)`；位置同 `orbit`，`rᵢ = 3.5 − 0.3i`，`opacityᵢ = 1 (i=0) 否则 (1 − i/7)·0.8`（i = 0..6） | `x0,y0,…,x6,y6` |
| `grid-wave` | 九宫波动 | `vᵢ = 0.5 + 0.5·sin(2π(2u − 0.1(row + col)))`；`oᵢ = 0.25 + 0.75vᵢ`；`sᵢ = 0.8 + 0.3vᵢ`；格子中心 `26 + 24·col/row`，边长 `16sᵢ`（i = 0..8 行优先） | `o0,s0,…,o8,s8` |

其中 `wrap(x) = x − ⌊x⌋`。

## 3. 聚合哈希

- 采样点：`t = 0, 60, 120, …, 2340`（40 个）× 6 个加载器 = 240 条记录。
- 每条记录文本：`"<t>:<id>:" + 量化参数以英文逗号连接`。
- 记录以 `";"` 连接成总串，计算 **FNV-1a 32 位**（offset basis `0x811c9dc5`，prime `0x01000193`，按 UTF-16 码元/字符逐个异或后乘），输出 8 位小写十六进制。
- JS 与 Python 两套实现必须得到同一个哈希。

## 4. 界面与交互

| 项 | 约定 |
|---|---|
| 默认状态 | 加载器 `orbit-dots`、`t = 0`、自动播放、速度 1×、暗色主题 |
| 页签 | 6 个 `button.tab[data-loader]`；点击即切换，页头标题、公式、`#loaderTag`、spec 卡同步更新 |
| 播放 / 暂停 | `#btn-play` 切换；默认播放；空格键等效 |
| 重置 | `#btn-reset` → `t = 0`（保持当前加载器） |
| 时间轴 | `#scrub`（0–2400，step 10）；拖动即暂停并定格；`#timecode` 显示 `t = X.XXX s` |
| 速度 | 0.25× / 0.5× / 1× / 2× |
| 主题 | `#chk-theme` 切换 `body[data-theme="light"]`；两套 CSS 变量组 |
| 减少动态 | `#chk-reduce` 或系统 `prefers-reduced-motion: reduce` → 冻结播放并在 `#playState` 显示「减少动态：定格」 |
| 复制 | `#btn-copy` → `window.__app.lastCopy`（完整 `<svg>` 字符串），`#copyStatus` 显示「已复制 N 字符…」 |
| 导出 Sprite | `#btn-sprite` → `window.__app.lastSprite`，含 6 个 `<symbol id="ld-<id>" viewBox="0 0 100 100">` |
| 键盘 | `Space` 播放/暂停；`←/→` 步进 ∓30 ms 并暂停 |
| URL | `?loader=<id>`、`?t=<ms>`（定格且不自动播放）、`?reduce=1`、`?diag=1`（页脚输出诊断 JSON） |

## 5. 自检接口（`window.__app`）

`loaders()`、`paramsAt(id, t)`、`aggHash()`、`svgOf(id, t)`、`spriteSVG()`、`state()`、`setLoader(id)`、`setTime(ms)`、`setSpeed(x)`、`play()`、`pause()`、`diag()`、`lastCopy`、`lastSprite`。

诊断 JSON 字段：`t, loader, playing, speed, theme, reduce, scrollWidth, innerWidth, errors`。

## 6. 布局

- 桌面：舞台（左，自适应）+ 320 px 控制面板（右）。
- ≤980 px：单列；≤520 px：收紧字号与舞台高度；390 / 768 / 1440 均不得横向滚动。
