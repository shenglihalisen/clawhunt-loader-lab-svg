# 验收自查 / Acceptance checklist · 加载实验室 · 6 组 SVG 加载动画

场景：SVG 与动画 · 加载动画 · 专家 · 题包目录：本仓库根 · 参考成品入口：`solution/index.html`

## 五条验收标准逐条对照

| 验收标准 | 对应物 | 自检方式 |
|---|---|---|
| 1. 四部分齐全，放一个目录/仓库 | `task/brief.md` · `inputs/` · `solution/` · `rubric.md` | 见 README 的结构说明 |
| 2. 参考成品干净环境可运行、与需求逐条对应 | `solution/index.html`（零依赖、无外链、无外部字体/图片） | 双击 `solution/index.html`；`?loader=comet&t=600` 定格，`?reduce=1` 减少动态 |
| 3. rubric 视觉/功能/定量各有可判定条件 | `rubric.md` 的 V1–V5 / F1–F6 / Q1–Q6 + 反向检查 | 每条都有断言名 |
| 4. 素材来源与授权（覆盖训练、允许改写） | `PROVENANCE.md` · `LICENSE`（MIT） | 无外部素材 |
| 5. 属指定场景与题型、不与其他单重复 | `task/brief.md` 首段写明场景与编号 | 与前次/同批题材不重 |

## 一键复验

```bash
python tools/verify.py    # 末行必须是 ALL CHECKS PASSED (72/72)
```

当前实测：**72/72** 条断言全部通过（详见 `verification-evidence.json`）。

## 内容深度（可核对的事实）

- 6 个加载器共用一个 2400 ms 时间轴，`paramsAt(id, t)` 量化到 ×1000 整数，JS/Python 双实现
- FNV-1a 聚合哈希 40 采样 × 6 = 240 条，JS 与 Python 同为 06cc9595
- 播放/暂停/重置、4 档速度、时间轴滑杆、空格与方向键、暗亮主题、reduce 模式
- 复制 SVG 与导出 6-symbol Sprite 均有断言

## 已知边界

见 README 的「已知边界」小节；不影响上述验收条款。
