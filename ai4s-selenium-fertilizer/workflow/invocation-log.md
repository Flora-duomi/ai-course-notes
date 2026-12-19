# Skill 调用与质量门禁记录

## 任务

- 日期：2026-12-19
- 课程：AI4S/AIGS 数据分析与可视化
- 农学主题：外源硒肥的吸收、形态转化、富硒效率与土壤生态效应
- Skill：`skills/selenium-fertilizer-evidence/SKILL.md`

## 调用前输入

- `data/literature_evidence.csv`
- `data/fertilizer_profiles.csv`
- `data/quantitative_benchmarks.csv`

## 实际调用命令

```bash
python3 skills/selenium-fertilizer-evidence/scripts/analyze_selenium_evidence.py \
  --evidence data/literature_evidence.csv \
  --profiles data/fertilizer_profiles.csv \
  --benchmarks data/quantitative_benchmarks.csv \
  --json-output analysis/analysis_results.json \
  --summary-output analysis/summary_tables.md \
  --js-output data/selenium-data.js
```

## 输出

- `analysis/analysis_results.json`
- `analysis/summary_tables.md`
- `data/selenium-data.js`

## 质量检查

| 检查项 | 结果 |
| --- | --- |
| 文献总数 | 19 |
| 唯一 DOI | 19 |
| 摘要核验 | 14 |
| 仅元数据核验 | 5 |
| 无效编码 | 0 |
| 元数据文献方向性误编码 | 0 |
| 证据主题空值 | 0 |
| Skill 结构校验 | 通过 |
| 重复运行一致性 | 通过 |

## 证据边界确认

- 元数据核验文献 S05、S08、S09、S14、S19 不参与方向性结论。
- 文献证据计数未被解释为效应量。
- 长期田间土壤生态证据缺口已在报告和网页中显式呈现。
- 成本与环境风险矩阵已标注为综合研判，而非文献统计结果。
