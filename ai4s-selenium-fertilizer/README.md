# 外源硒肥的作物吸收、形态转化与土壤生态效应

面向农学科研场景的 **AI4S（课程材料中也称 AIGS）数据分析与可视化项目**。本项目衔接前两次课程作业：第一次完成课题深度检索与案例凝练，第二次建立 GitHub 项目、学习笔记与 Pages 网站；本次通过自建 Skill 建立可复用的文献证据分析工作流，完成农学科研证据综合、可视化与课程网站发布。

## 课程要求对应

| 课程核心要求 | 本项目完成情况 | 交接证据 |
| --- | --- | --- |
| 确定真实科研需求 | 围绕硒生物强化、外源硒肥、硒形态、纳米硒、微生物硒和土壤微生物群落提出问题 | [工作流说明](docs/01-workflow.md) |
| 自建 SKILL | 创建 `selenium-fertilizer-evidence`，定义输入规范、检索核验层级、统计口径、质量门禁和输出格式 | [SKILL.md](skills/selenium-fertilizer-evidence/SKILL.md) |
| 调用 SKILL 完成分析 | 运行确定性脚本，生成 19 篇文献证据图谱、量化基准、风险—效率矩阵与缺口分析 | [数据分析流程](docs/02-analysis.md)、[调用记录](workflow/invocation-log.md) |
| 发布到 GitHub Pages | 将报告、交互图表、文献表、SKILL 和部署说明发布到课程 Pages | [部署说明](docs/04-deployment.md) |

## 核心研究问题

1. 不同类型外源硒肥在作物中的吸收与形态转化有何差异？
2. 施用方式如何提升富硒效率？
3. 长期施硒对土壤生态有何影响？
4. 下一代高效生态型硒肥应如何设计？

## 核心结论

- **已有结论：**
  - 叶面喷施在多个谷物和茶树体系中总体优于土壤施用，但受作物、时期和剂量影响。
  - 硒酸盐在总体吸收与跨组织转运方面常更高效；但小麦叶面喷施的籽粒硒结果中，亚硒酸盐可高于硒酸盐，说明结论存在作物与目标组织特异性。
  - 植物可将无机硒转化为有机硒；有机硒比例和硒代蛋氨酸等形态是富硒农产品品质的重要指标。
  - 剂量效应明显：低至中等剂量常提高硒含量或抗逆表现，高剂量可能造成生物量下降、组织毒害或人体过量摄入风险。
- **条件性结论：**
  - 无机硒成本较低、效率高，但环境迁移与过量累积风险需要剂量和土壤条件控制。
  - 有机硒有利于目标形态和产品品质，但成本较高，直接大田比较证据仍不均匀。
  - 纳米硒和微生物硒在生长、品质、抗逆和土壤功能方面显示潜力，但田间一致性、成本与长期生态安全仍需更多验证。
- **研究展望：**
  - 高效生态型硒肥设计应综合低剂量精准施用、叶面/根际协同、有机硒形态调控、纳米或微生物载体、多元素配伍以及长期田间生态安全评估。

## 文档导航

1. [工作流说明](docs/01-workflow.md)
2. [数据分析流程](docs/02-analysis.md)
3. [可视化结果说明](docs/03-visualization.md)
4. [项目部署说明](docs/04-deployment.md)
5. [Pull Request 提交说明](docs/05-pr-submission.md)
6. [完整研究报告](REPORT.md)

## 项目结构

```text
ai4s-selenium-fertilizer/
├── README.md
├── REPORT.md
├── PR_DESCRIPTION.md
├── docs/
│   ├── 01-workflow.md
│   ├── 02-analysis.md
│   ├── 03-visualization.md
│   ├── 04-deployment.md
│   └── 05-pr-submission.md
├── data/
│   ├── literature_evidence.csv
│   ├── fertilizer_profiles.csv
│   ├── quantitative_benchmarks.csv
│   ├── selenium-data.js
│   └── README.md
├── analysis/
│   ├── analysis_results.json
│   └── summary_tables.md
├── skills/selenium-fertilizer-evidence/
│   ├── SKILL.md
│   ├── scripts/analyze_selenium_evidence.py
│   └── references/
├── workflow/invocation-log.md
├── assets/
│   ├── styles.css
│   └── app.js
└── index.html
```

## 快速复现

分析脚本仅使用 Python 标准库：

```bash
python3 skills/selenium-fertilizer-evidence/scripts/analyze_selenium_evidence.py \
  --evidence data/literature_evidence.csv \
  --profiles data/fertilizer_profiles.csv \
  --benchmarks data/quantitative_benchmarks.csv \
  --json-output analysis/analysis_results.json \
  --summary-output analysis/summary_tables.md \
  --js-output data/selenium-data.js
```

本地预览：

```bash
python3 -m http.server 8000
```

## 证据边界

- 本项目的计数是**文献证据覆盖与方向性编码统计**，不是荟萃分析效应量。
- 5 篇仅完成元数据核验的文献不用于方向性结论。
- 现有摘要核验的长期田间土壤生态证据为 0 篇；长期风险不能由短期盆栽结果外推。
- `fertilizer_profiles.csv` 是课程综合研判矩阵，明确区别于文献统计结果。
