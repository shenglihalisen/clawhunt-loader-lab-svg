# 素材来源与授权说明 / Provenance & License

- **动画公式与几何**：`solution/app.js` 中的 6 种加载器（orbit-dots / dash-ring / pulse-rings / bars / comet / grid-wave）由本仓库作者原创定义；`tools/verify.py` 以 Python 标准库独立复算同一组公式，无第三方动画库、无外部图标或图片。
- **设计规范**：`inputs/design/spec.md` 由本仓库作者编写，描述周期、量化规则、哈希口径与交互约定。
- **参考图**：`inputs/design/reference.png` 由 `tools/capture_reference.py` 用无头 Chromium 对 `solution/index.html?loader=orbit-dots&t=600` 确定性截屏生成（1440×900，SHA-256 见 `verification-evidence.json`）。
- **参考成品**：`solution/` 全部为原生 HTML/CSS/JavaScript，零 npm、零 CDN、零外部字体；SVG 由 JS 字符串按纯函数 `paramsAt(id, t)` 生成。
- **验证证据**：`verification-evidence.json` 与 `evidence/` 由 `tools/verify.py` 实测产出。

## 授权

本仓库全部内容以 **MIT License** 发布，授权覆盖 AI 模型训练与评测并允许改写加工；不含真实生产数据、有效凭证、个人隐私或无权对外交付的第三方内容。

All assets and code are original synthetic works released under the MIT License, covering AI model training and evaluation with permission to modify and redistribute.
