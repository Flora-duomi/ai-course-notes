## 作业概述

本 PR 提交 AI4S/AIGS 课程项目：**外源硒肥的作物吸收、形态转化、富硒效率与土壤生态效应**。项目衔接第一次课题深度检索核验和第二次 GitHub/Pages 学习笔记，通过自建 Skill 将 19 篇近十年核心文献转化为可复现的农学证据图谱，并发布到 GitHub Pages。

## 课程要求对应

- [x] **确定真实科研需求：** 围绕硒生物强化、外源硒肥、硒形态、纳米硒、微生物硒和土壤微生物群落凝练四个研究问题。
- [x] **自建 SKILL：** 新增 `selenium-fertilizer-evidence`，包含输入规范、核验层级、统计规则、质量门禁与输出格式。
- [x] **调用 SKILL 完成分析：** 生成 19 篇文献的证据覆盖、方向性编码、量化基准、土壤生态证据和缺口分析。
- [x] **发布 GitHub Pages：** 新增响应式交互报告、Markdown 文档和根首页项目入口。

## 核心交付物

- 项目说明：`ai4s-selenium-fertilizer/README.md`
- 完整报告：`ai4s-selenium-fertilizer/REPORT.md`
- 工作流文档：`ai4s-selenium-fertilizer/docs/01-workflow.md`
- 数据分析文档：`ai4s-selenium-fertilizer/docs/02-analysis.md`
- 可视化说明：`ai4s-selenium-fertilizer/docs/03-visualization.md`
- 部署说明：`ai4s-selenium-fertilizer/docs/04-deployment.md`
- 自定义 Skill：`ai4s-selenium-fertilizer/skills/selenium-fertilizer-evidence/SKILL.md`
- 证据数据：`ai4s-selenium-fertilizer/data/literature_evidence.csv`
- 分析结果：`ai4s-selenium-fertilizer/analysis/analysis_results.json`
- Pages 首页：`ai4s-selenium-fertilizer/index.html`

## 证据与结论

- 19 篇文献、19 个唯一 DOI，年份跨度 2015–2025。
- 14 篇完成摘要核验，5 篇仅完成元数据核验，后者不参与方向性结论。
- 主题覆盖：吸收与转运 19、农艺效率 13、形态转化 9、品质营养 7、下一代技术 7、土壤生态 5。
- 方向性证据显示：叶面优势 5 yes / 2 no；硒酸盐总体吸收优势 6 / 2；有机硒评估 8 / 5；剂量非线性 7 / 0。
- 摘要核验的长期田间土壤生态证据目前为 0 篇，已作为主要研究缺口披露。

## 测试与验证

- [x] `quick_validate.py`：Skill 结构校验通过
- [x] Python 分析脚本运行成功
- [x] 重复运行输出一致
- [x] HTML/CSS/JavaScript/Python 语法检查通过
- [x] 本地相对链接与锚点检查通过
- [x] GitHub Pages 首页、CSS、JS、数据包与报告均返回 200
- [x] 根首页已增加 AI4S 硒肥课程项目入口

## 安全与隐私

- [x] 未提交 API Key、Cookie 或个人隐私
- [x] 未上传受版权限制的全文 PDF
- [x] 公开数据仅包含题录、可访问摘要与课程编码结果
