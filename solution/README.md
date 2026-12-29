# 参考成品实现对照 / Reference Implementation Map

| 原始需求 | 实现位置 |
|---|---|
| R1 六种加载器与页签 | `index.html` `#loaderTabs`；`app.js` `LOADERS`、`setLoader()` |
| R2 纯函数时间轴（u = (t mod 2400)/2400） | `app.js` `paramsAt(id, t)`、`bodyOf(id, t)`、`svgOf(id, t)` |
| R3 六套图形：轨道三点 / 半环扫描 / 脉冲涟漪 / 五柱律动 / 彗星尾迹 / 九宫波动 | `bodyOf()` 六个分支 |
| R4 播放 / 暂停 / 重置 / 速度 0.25×–2× | `togglePlay()`、`tick()`、`#speedRow` |
| R5 时间轴滑杆 0–2400 ms（step 10）与时间码 | `#scrub` `input` 监听；`timecode` |
| R6 键盘：空格播放暂停、←/→ 步进 30 ms | `keydown` 监听 |
| R7 亮 / 暗主题 | `#chk-theme` → `body[data-theme]`；`styles.css` 变量组 |
| R8 减少动态 | `#chk-reduce` / `prefers-reduced-motion` → `S.reduce` |
| R9 复制当前 SVG / 导出 Sprite | `#btn-copy` → `window.__app.lastCopy`；`#btn-sprite` → `spriteSVG()` |
| R10 聚合哈希与自检接口 | `digestString()`、`fnv1a()` → `aggHash()`；`window.__app` |

## 运行

直接双击打开 `index.html`，或在 `solution/` 目录执行 `python -m http.server 8000` 后访问 `http://127.0.0.1:8000/`。
