# 01 工作流说明

## 1. 文档定位

本文说明本项目如何从课程前两次作业推进到本次 AI4S/AIGS 项目。课程材料中两种缩写均指向以 AI 驱动真实科研工作流；项目统一写作 **AI4S**。

```text
第一次作业：检索核验 → 凝练硒肥研究案例
                ↓
第二次作业：GitHub 仓库 → Pages → 学习笔记
                ↓
本次作业：真实科研需求 → 自建 Skill → 调用分析 → 可视化 → 发布
```

## 2. 研究需求

项目围绕四个相互关联的问题：

1. **吸收与形态转化：** 不同类型外源硒肥在作物中的吸收、转运和有机硒转化有何差异？
2. **富硒效率：** 施用方式、剂量、时期、作物和品种如何影响农艺效率？
3. **土壤生态：** 短期和长期施硒如何影响土壤硒累积、根际微生物结构与功能？
4. **下一代设计：** 如何协同效率、有机硒品质、环境风险和成本？

研究对象为农业作物—土壤系统，不把小鼠、家禽或临床营养研究混入本项目的农艺结论。

## 3. 检索与核验策略

### 3.1 关键词

- 硒生物强化：`selenium biofortification`、`agronomic biofortification`
- 外源硒肥：`selenate`、`selenite`、`organic selenium fertilizer`
- 形态转化：`selenium speciation`、`selenomethionine`、`selenocysteine`
- 新型硒肥：`nano selenium`、`microbial selenium fertilizer`、`selenobacteria`
- 环境与土壤：`soil microbial community`、`rhizosphere microbiome`、`long-term fertilization`
- 农艺策略：`foliar application`、`fertigation`、`application timing`、`dose-response`

### 3.2 纳入与排除

| 维度 | 纳入规则 | 排除或不用于方向性结论 |
| --- | --- | --- |
| 时间 | 约近十年，2015—2026 | 过早且缺少持续影响的经典背景文献仅可作背景 |
| 对象 | 作物—土壤系统 | 纯动物营养、人体试验、食品加工为主 |
| 文献 | 有可解析 DOI | 无法核验来源的网页或二手摘要 |
| 证据 | 荟萃分析、综述、原始实验 | 仅有题录时不强行提取方向性结论 |
| 内容 | 硒形态、施用方式、剂量、土壤生态或下一代策略 | 与富硒/生态主题无关的纳米材料安全性资料 |

### 3.3 核验层级

本项目显式区分：

1. `abstract_verified`：题录、摘要或出版商摘要已核验，可参与方向性编码。
2. `metadata_only`：题名、年份、DOI 等元数据已核验，但摘要或全文不可得，不参与方向性结论。

当前语料包含 19 篇独立文献：14 篇摘要核验、5 篇元数据核验。

## 4. 从案例凝练到证据编码

课题检索阶段得到的结论被拆成四层：

- **已有结论：** 多来源一致、可直接支持；
- **条件性结论：** 受作物、方式、时期、剂量、品种或土壤条件调节；
- **研究展望：** 纳米、微生物、精准递送和长期生态安全等候选方向；
- **核验缺口：** 尚缺摘要或全文，不进入结论。

例如：

| 初始判断 | 核验后的规范表述 |
| --- | --- |
| “硒酸盐一定比亚硒酸盐好” | 硒酸盐在总体吸收和转运中常更有效，但小麦叶面喷施的籽粒硒可呈相反结果 |
| “有机硒一定更安全” | 有机硒有利于产品形态和品质；环境风险仍需结合剂量、土壤和流失途径评价 |
| “纳米硒环境友好” | 多项受控试验显示生长与品质潜力，但长期土壤归宿和生态毒理数据不足 |
| “施硒一定提高土壤微生物多样性” | 短期盆栽可改变群落结构，Alpha 多样性未必上升或下降 |

## 5. 自定义 Skill 设计

Skill 路径：

```text
skills/selenium-fertilizer-evidence/
├── SKILL.md
├── scripts/analyze_selenium_evidence.py
└── references/
    ├── evidence-codebook.md
    └── research-framework.md
```

Skill 的关键设计：

- 规定输入 CSV 字段与分类词汇；
- 固定多选主题的拆分规则；
- 只对 `abstract_verified` 记录计算方向性证据；
- 区分文献频次与农艺效应量；
- 单独呈现土壤生态证据和长期研究缺口；
- 将成本/风险研判矩阵标为非统计综合结论；
- 输出 JSON、Markdown 和浏览器数据包三种格式。

## 6. 执行工作流

```text
检索题录
   ↓
核验 DOI / 年份 / 摘要可得性
   ↓
编码研究类型、硒肥类型、施用方法、主题与方向性证据
   ↓
调用 Skill 进行结构校验和证据聚合
   ↓
生成证据图谱 JSON、Markdown 表格和浏览器数据
   ↓
生成交互式 HTML 报告
   ↓
部署 GitHub Pages，并通过 Pull Request 提交
```

实际运行命令记录在 [workflow/invocation-log.md](../workflow/invocation-log.md)。

## 7. 输入与输出

### 输入

- `data/literature_evidence.csv`：19 篇文献的一手证据编码表；
- `data/fertilizer_profiles.csv`：硒肥类型综合研判矩阵；
- `data/quantitative_benchmarks.csv`：摘要中可核验的数值基准。

### 输出

- `analysis/analysis_results.json`：机器可读证据图谱；
- `analysis/summary_tables.md`：人工复核表格；
- `data/selenium-data.js`：静态网站数据包；
- `index.html + assets/*`：交互报告；
- `docs/*`：课程规范文档。

## 8. 质量保障

- 每个研究有唯一 `study_id` 和 DOI；
- 仅元数据记录的方向性字段必须保持 `unknown`；
- 文献覆盖统计允许多标签，因此主题合计可大于 19；
- 土壤生态效应与长期田间效应分开统计；
- 量化基准必须附带比较背景与解释边界；
- 分析输出通过重复运行一致性检查。

## 9. 工作流结论

本项目不是先编结论再找文献，而是先建立可审计的证据表，再由 Skill 调用确定性脚本生成文档与网页。该工作流能迁移到其他农学科研问题，例如氮肥、磷肥、生物炭、微塑料或土壤微生物肥料证据图谱。
