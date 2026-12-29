# 验收 Rubric · 加载实验室（SVG 加载动画系统）

> 每项均为可判定「是 / 否」的达标条件；复验命令 `python tools/verify.py`。

## 视觉 V1–V5

| ID | 判定条件 | 验证位置 |
|---|---|---|
| V1 | 页面默认选中「轨道三点」，`#stage svg[data-loader="orbit-dots"]` 存在并含 3 颗轨道点 + 核心 | `verify.py` default loader check |
| V2 | 6 个加载器在 100×100 viewBox 中元素数量正确：orbit=3 点、ring=1 环、pulse=3 圆、bars=5 柱、comet=7 圆、grid=9 格 | `verify.py` element-count checks |
| V3 | `stage` 舞台在 1440×900 下与 `inputs/design/reference.png` 相似度 ≥ 0.99 | `verify.py` reference similarity |
| V4 | 暗色 / 亮色两套主题切换后页面可读（`body[data-theme="light"]` 生效，CSS 变量组完整） | `verify.py` theme toggles |
| V5 | 390 / 768 / 1440 三档视口均无横向溢出（`scrollWidth <= innerWidth`） | `verify.py` viewport checks |

## 功能 F1–F6

| ID | 判定条件 | 验证位置 |
|---|---|---|
| F1 | 点击页签切换加载器：`state().loader`、`#caption`、`#loaderTag`、`#stage svg[data-loader]` 同步更新 | `verify.py` tab-switch check |
| F2 | 默认播放：0.55 s 内 `t` 前进 > 150 ms；播放/暂停按钮、重置（`t=0`）、速度 2× 按钮均生效 | `verify.py` playback checks |
| F3 | 拖动 `#scrub` 到 1200 → `t=1200` 且暂停，`#timecode` 文本为 `t = 1.200 s` | `verify.py` scrub checks |
| F4 | 键盘：`ArrowRight` 使 `t=30` 并暂停；`Space` 两次分别切换播放开/关 | `verify.py` keyboard checks |
| F5 | 减少动态开启后冻结播放且 `#playState` 含「定格」；关闭后恢复可播放 | `verify.py` reduce-motion checks |
| F6 | 「复制当前 SVG」写入 `window.__app.lastCopy`（含 `<svg`、`viewBox`）并在 `#copyStatus` 显示「已复制」；「导出 Sprite」写入 6 个 `ld-*` symbol 并显示「Sprite 已生成」 | `verify.py` copy / sprite checks |

## 定量 Q1–Q6

| ID | 判定条件 | 验证位置 |
|---|---|---|
| Q1 | `paramsAt(id, 877)` 对 6 个加载器与 Python 独立复算完全相等；`paramsAt("orbit-dots", 0)` 相等 | `verify.py` paramsAt checks |
| Q2 | 聚合哈希：JS `window.__app.aggHash()` == Python `fnv1a(digest_str())`（240 条采样） | `verify.py` aggregate hash check |
| Q3 | 时间轴周期 2400 ms，`u` 循环正确（`?t=600` 定格为 600，`?t=2400` 等价于 0） | `verify.py` frozen URL check |
| Q4 | 确定性：`?loader=orbit-dots&t=600` 两次独立加载的 1440×900 截图 SHA-256 相同 | `verify.py` determinism check |
| Q5 | 离线：`solution/` 无外部 `http(s)://` 引用（xmlns 除外）；资源全部来自 `127.0.0.1`；控制台错误 0 | `verify.py` offline / resource / console checks |
| Q6 | `python tools/verify.py` 末行 `ALL CHECKS PASSED (n/n)`；`?diag=1` 诊断 JSON 可解析且字段齐全 | `verify.py` diag check |

## 反向检查

- 若任一加载器用 CSS `@keyframes` / SMIL 驱动而非 `paramsAt` 纯函数，定量项判否。
- 若 JS 与 Python 哈希不一致，或 SVG 标记不是由量化参数生成，判否。
- 若页面依赖外部字体、CDN、动画库或图片，判否。
- 若参考图与参考成品截图不一致，或复验脚本用硬编码常量冒充计算结果，判否。
