# Skill 调用与质量门禁记录

## 课程要求对应

本项目服务于 AI4S 数据分析与可视化课程的“工作流建立与调用”作业：先自建 Skill，再调用 Skill 完成真实科研数据的处理、量化分析、可视化和 GitHub Pages 发布。本记录保留实际命令、输出文件与质量门禁结果，作为课程过程证据。

## 任务

- 日期：2026-12-19
- 项目：面向真实科研需求的 AI4S 数据分析与可视化
- 研究案例：Palmer Penguins 生态观测数据
- Skill：`skills/ai4s-penguin-analysis/SKILL.md`

## 调用前检查

1. 已从 `palmerpenguins` 官方 GitHub 仓库获取 `inst/extdata/penguins.csv`。
2. 原始数据使用 CC0 许可，共 344 行、8 个字段。
3. 已核对原始论文、数据集 DOI 与合作收集方信息。
4. 已阅读 Skill 的数据 schema 和统计方法参考。

## 实际调用命令

```bash
python3 skills/ai4s-penguin-analysis/scripts/analyze_penguins.py \
  --input data/penguins.csv \
  --json-output analysis/analysis_results.json \
  --summary-output analysis/summary_tables.md \
  --js-output data/penguins-data.js
```

## 输出

- `analysis/analysis_results.json`：质量检查、分组摘要、性别差异、相关矩阵、回归结果。
- `analysis/summary_tables.md`：供人工复核的 Markdown 统计表。
- `data/penguins-data.js`：浏览器离线数据包。

## 观察到的质量结果

| 检查项 | 结果 | 判定 |
| --- | --- | --- |
| 必需字段 | 8 / 8 | 通过 |
| 总记录 | 344 | 通过 |
| 重复记录 | 0 | 通过 |
| 数值解析失败 | 0 | 通过 |
| 物种取值 | Adelie、Chinstrap、Gentoo | 通过 |
| 岛屿取值 | Biscoe、Dream、Torgersen | 通过 |
| 性别取值 | female、male、缺失 11 | 通过 |
| 形态指标完整 | 342 | 通过 |
| 全部字段完整 | 333 | 通过 |

## 质量门禁结果

- 所有描述统计均包含 `n` 与缺失值计数。
- 所有 Pearson 相关系数位于 `[-1, 1]`。
- 所有一元回归均给出斜率、截距、`R²` 与 `n`。
- 总体相关与物种内部相关得到同时报告。
- 报告明确说明数据为观察性数据，不作因果解释。
- Skill 已通过 `skill-creator/scripts/quick_validate.py` 校验。

## 发布

- 交互网页：`index.html`
- 样式与交互：`assets/styles.css`、`assets/app.js`
- 报告：`REPORT.md`
- GitHub Pages：`/ai-course-notes/ai4s-penguins/`
