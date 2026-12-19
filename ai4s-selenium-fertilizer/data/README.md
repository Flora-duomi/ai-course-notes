# 数据与证据文件说明

## 文件

| 文件 | 性质 | 用途 |
| --- | --- | --- |
| `literature_evidence.csv` | 人工核验的结构化文献证据表 | 19 篇核心文献的元数据、主题与方向性编码 |
| `fertilizer_profiles.csv` | 课程综合研判矩阵 | 比较无机、有机、纳米和微生物硒的成本、效率、风险和成熟度 |
| `quantitative_benchmarks.csv` | 文献原文摘要中的量化结果 | 保留数值、单位、比较背景与应用边界 |
| `selenium-data.js` | 自动生成的浏览器数据包 | GitHub Pages 离线读取 |

## 证据核验等级

- `abstract_verified`：题录与摘要或出版商摘要均已核验，可用于方向性结论。
- `metadata_only`：DOI、题名、年份等题录信息已核验，但摘要不可得，不用于方向性结论。

## 重要边界

1. `literature_evidence.csv` 是文献证据图谱编码表，不是田间原始观测数据。
2. 文献数量表示证据覆盖，不代表效应大小。
3. `fertilizer_profiles.csv` 是综合研判，不是荟萃分析结果。
4. `quantitative_benchmarks.csv` 中每个数值均需结合 `comparison_context` 与 `interpretation_limit` 使用。
