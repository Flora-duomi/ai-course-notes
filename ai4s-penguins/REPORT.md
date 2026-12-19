# 基于 Palmer Penguins 的 AI4S 数据科学工作流报告

## 课程要求对应

本报告直接对应 AI4S 数据分析与可视化课程的四项核心流程：

| 课程要求 | 本项目完成情况 | 交付物 |
| --- | --- | --- |
| 确定真实科研需求 | 选择已发表 Palmer Penguins 观测研究，明确物种、性别与形态变量关系 | 原始论文、研究问题与本报告 |
| 自建 SKILL | 创建 `ai4s-penguin-analysis`，规定输入 schema、分析步骤、QA 和输出 | `skills/ai4s-penguin-analysis/SKILL.md` |
| 调用 SKILL 完成分析 | 调用脚本完成数据预处理、量化统计、绘图数据、图表与结果解读 | 分析脚本、JSON、统计表、交互网页 |
| 发布到 GitHub Pages | 将报告和可交互可视化发布为在线课程项目 | `index.html` 与 GitHub Pages |

## 摘要

本项目使用 Palmer Station Antarctica LTER 公开的 Palmer Penguins 观测数据，围绕“物种、性别与形态测量之间存在怎样的结构化差异”开展可复现分析。项目严格按照 AI4S 工作流执行：先定义真实科研问题，再将数据规范、统计口径、质量门禁与输出格式沉淀为自定义 Skill，随后调用该 Skill 完成数据预处理、统计计算、图表绘制与结果解读，最后发布为可交互 GitHub Pages 网站。

分析共纳入 344 条观测，其中 342 条具有完整形态指标。结果表明：Gentoo 在平均体重和鳍长上明显大于另外两个物种；三个物种均存在一致的雄性体型偏大现象；喙长—喙深关系在合并样本中呈负相关，但在每个物种内部均为正相关，体现了明显的物种分层；鳍长—体重总体相关较强，但组内相关较低，说明总体关系部分来自物种间体型差异。

## 1. 研究问题与背景

原始研究发表于：

> Gorman KB, Williams TD, Fraser WR (2014). Ecological Sexual Dimorphism and Environmental Variability within a Community of Antarctic Penguins (Genus *Pygoscelis*). *PLoS ONE* 9(3): e90081. <https://doi.org/10.1371/journal.pone.0090081>

本项目复现其中的描述统计、性别二态性与形态变量关系主题，提出四个问题：

1. 样本如何在物种、岛屿、性别与年份之间分布？
2. 三个物种的喙部形态、鳍长和体重有何差异？
3. 每个物种内部雄性—雌性差异有多大？
4. 总体相关与物种内部相关是否一致？
5. 鳍长与体重的一元线性回归能否概括不同物种的关系？

## 2. 数据

数据来自 `palmerpenguins` R 包 0.1.1 版本，采用 CC0 许可：

- 数据集 DOI：<https://doi.org/10.5281/zenodo.3960218>
- 数据源：<https://github.com/allisonhorst/palmerpenguins>
- 原始 CSV SHA-256：`f204db2c753b0937caac3cb35258562c14f073e4bbc76be24b4c51ce22767a93`

字段包括 `species`、`island`、`bill_length_mm`、`bill_depth_mm`、`flipper_length_mm`、`body_mass_g`、`sex` 和 `year`。

### 数据质量

| 检查项 | 结果 |
| --- | --- |
| 总记录 | 344 |
| 物种 / 岛屿 / 年份 | 3 / 3 / 2007–2009 |
| 形态指标完整 | 342 |
| 全部字段完整 | 333 |
| 重复记录 | 0 |
| 数值解析失败 | 0 |
| 缺失：4 项形态指标 | 各 2 条 |
| 缺失：性别 | 11 条 |

## 3. 自建 Skill

Skill 路径：`skills/ai4s-penguin-analysis/SKILL.md`

该 Skill 明确定义：

- **任务目标：** 将 Palmer Penguins CSV 转换为可复现、可发布的 AI4S 分析结果。
- **输入规范：** 8 个必需字段、类型、单位、合法值与缺失值规则。
- **分析步骤：** schema 校验 → 缺失与重复检查 → 描述统计 → 性别差异 → Pearson 相关 → 一元 OLS。
- **质量门禁：** 每条统计声明 complete-case `n`；`r` 位于 `[-1,1]`；`R²` 位于 `[0,1]`；不得将观察结果表述为因果。
- **输出格式：** JSON 结果、Markdown 摘要、浏览器数据包、交互报告。
- **支持资源：** 数据 schema 参考、统计方法参考、确定性 Python 脚本。

调用记录见 `workflow/invocation-log.md`。

## 4. 方法

### 4.1 数据处理

- 保持原始 CSV 不变，并计算 SHA-256。
- `NA` 在分类字段中转为缺失值；数值字段采用有限数值解析。
- 无重复记录，无非法分类值。
- 相关分析采用成对删除；回归采用完整成对记录。

### 4.2 统计指标

- 计数与百分比：物种、岛屿、性别、年份。
- 描述统计：`n`、均值、样本标准差、最小值、中位数、最大值。
- 性别差异：同物种内雄性均值减雌性均值。
- Pearson 相关：成对完整数据，同时报告 `n`。
- 一元线性回归：

```text
body_mass_g = intercept + slope × flipper_length_mm
```

## 5. 结果

### 5.1 样本构成

| 物种 | 记录数 | 岛屿分布 |
| --- | ---: | --- |
| Adelie | 152 | Biscoe 44、Dream 56、Torgersen 52 |
| Chinstrap | 68 | Dream 68 |
| Gentoo | 124 | Biscoe 124 |

### 5.2 物种形态差异

| 物种 | 鳍长均值 (mm) | 体重均值 (g) | 喙长均值 (mm) | 喙深均值 (mm) |
| --- | ---: | ---: | ---: | ---: |
| Adelie | 190.0 | 3700.7 | 38.8 | 18.3 |
| Chinstrap | 195.8 | 3733.1 | 48.8 | 18.4 |
| Gentoo | 217.2 | 5076.0 | 47.5 | 15.0 |

Gentoo 的鳍长和体重均值最高，喙深均值最低；Chinstrap 的喙长均值最高；Adelie 的喙长均值最短且喙深较大。

### 5.3 性别差异

三个物种中，雄性平均体重均高于雌性：

| 物种 | 雄性 − 雌性体重均值差 (g) | 雄性 − 雌性体重中位数差 (g) |
| --- | ---: | ---: |
| Adelie | +674.7 | +600.0 |
| Chinstrap | +411.8 | +400.0 |
| Gentoo | +805.1 | +800.0 |

### 5.4 相关分析

| 变量对 | 总体 r (n) | 物种内部 r |
| --- | ---: | --- |
| 鳍长—体重 | 0.871 (342) | Adelie 0.468、Chinstrap 0.642、Gentoo 0.703 |
| 喙长—喙深 | −0.235 (342) | Adelie +0.392、Chinstrap +0.654、Gentoo +0.643 |
| 喙长—体重 | 0.595 (342) | +0.514 至 +0.669 |
| 喙深—体重 | −0.472 (342) | +0.576 至 +0.719 |

喙长—喙深是最明显的组内/组间方向反转：总体上呈负相关，但三个物种内部都是正相关。这提示直接将不同物种合并会掩盖其内部结构。

### 5.5 一元回归

| 样本 | n | 斜率 (g/mm) | 截距 (g) | R² |
| --- | ---: | ---: | ---: | ---: |
| 全部 | 342 | 49.685 | −5780.8 | 0.759 |
| Adelie | 151 | 32.832 | −2535.8 | 0.219 |
| Chinstrap | 68 | 34.576 | −3037.6 | 0.412 |
| Gentoo | 123 | 54.625 | −6787.8 | 0.494 |

总体模型的解释度为 75.9%，但物种内部 R² 仅为 21.9%–49.4%。总体强相关同时包含了物种间体型差异，不能解释为单一因果机制。

## 6. 可视化

交互网页提供：

- 任意选择两个形态指标作为横纵轴；
- 按物种显示或隐藏数据点；
- 实时重算样本量、Pearson r、R² 和回归斜率；
- 动态显示回归线和物种分组摘要；
- 鼠标提示显示单条观测的物种、岛屿、性别、年份与测量值。

网页地址：<https://flora-duomi.github.io/ai-course-notes/ai4s-penguins/>

## 7. 质量校验与复现

分析脚本：

```text
skills/ai4s-penguin-analysis/scripts/analyze_penguins.py
```

运行命令：

```bash
python3 skills/ai4s-penguin-analysis/scripts/analyze_penguins.py \
  --input data/penguins.csv \
  --json-output analysis/analysis_results.json \
  --summary-output analysis/summary_tables.md \
  --js-output data/penguins-data.js
```

校验结果：

- 分析脚本仅依赖 Python 标准库；
- 行数、schema、缺失值和重复记录均自动检查；
- Skill 已通过 `quick_validate.py` 结构校验；
- 原始数据、分析结果、图表数据和调用记录均随仓库保存；
- 网页不依赖第三方 JavaScript 库。

## 8. 局限

1. 数据为观察性记录，无法据此建立因果结论。
2. 物种与岛屿不完全交叉，Chinstrap 只来自 Dream，Gentoo 只来自 Biscoe，物种与地点效应可能混淆。
3. 性别字段有 11 条缺失，性别比较只覆盖已知性别的观测。
4. 分组结果未包含多重比较校正或效应量置信区间，只用于课程中的描述与探索。

## 9. 结论

Palmer Penguins 数据显示出清晰的物种形态结构与一致的雄性偏大现象。更重要的是，总体相关与组内相关并不总是同向，合并不同群体可能产生误导。因此，AI4S 工作流不仅要给出图表，还必须保留数据质量检查、分组统计、可重复脚本和解释边界。

## 10. 引用

1. Horst AM, Hill AP, Gorman KB (2020). *palmerpenguins: Palmer Archipelago (Antarctica) penguin data*. R package version 0.1.1. <https://doi.org/10.5281/zenodo.3960218>
2. Gorman KB, Williams TD, Fraser WR (2014). Ecological Sexual Dimorphism and Environmental Variability within a Community of Antarctic Penguins (Genus *Pygoscelis*). *PLoS ONE* 9(3): e90081. <https://doi.org/10.1371/journal.pone.0090081>
