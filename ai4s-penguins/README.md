# Palmer Penguins · AI4S 数据分析与可视化

面向真实科研数据的 AI4S 课程项目。项目先建立可复用的自定义 Skill，再调用该 Skill 完成 Palmer Penguins 数据的质量检查、统计分析、交互式可视化和 GitHub Pages 发布。

## 课程要求对应

| 课程核心要求 | 本项目实现 | 可检查证据 |
| --- | --- | --- |
| 确定真实科研需求 | 复现 Gorman et al. (2014) 的企鹅形态、性别二态性与变量关系主题 | [REPORT.md](REPORT.md)、原始论文 DOI |
| 自建 SKILL | 创建 `ai4s-penguin-analysis`，定义数据规范、方法、QA 与输出 | [SKILL.md](skills/ai4s-penguin-analysis/SKILL.md) |
| 调用 SKILL 完成分析 | 运行确定性 Python 脚本，生成统计结果与交互图表 | [分析脚本](skills/ai4s-penguin-analysis/scripts/analyze_penguins.py)、[调用记录](workflow/invocation-log.md) |
| 发布到 GitHub Pages | 将课程报告与可视化整理为响应式交互网站 | 在线报告与 `index.html` |

## 在线成果

- 交互式报告：`https://flora-duomi.github.io/ai-course-notes/ai4s-penguins/`
- 原始研究：Gorman KB, Williams TD, Fraser WR (2014), PLoS ONE 9(3): e90081
- 论文 DOI：<https://doi.org/10.1371/journal.pone.0090081>
- 数据集 DOI：<https://doi.org/10.5281/zenodo.3960218>
- 数据许可：CC0

## 项目结构

```text
ai4s-penguins/
├── index.html                         # 交互式网页报告
├── assets/
│   ├── styles.css                     # 响应式视觉样式
│   └── app.js                         # 无外部依赖的交互图表
├── data/
│   ├── penguins.csv                   # 官方原始数据（不修改）
│   ├── penguins-data.js               # 浏览器离线数据包
│   └── README.md                      # 数据来源与完整性说明
├── analysis/
│   ├── analysis_results.json          # 完整机器可读结果
│   └── summary_tables.md              # 统计摘要表
├── skills/ai4s-penguin-analysis/
│   ├── SKILL.md                       # 自定义 AI4S Skill
│   ├── scripts/analyze_penguins.py    # 确定性分析脚本
│   └── references/                    # 数据规范与统计方法
├── workflow/invocation-log.md         # Skill 调用与质量门禁记录
└── REPORT.md                          # 可直接提交的完整报告
```

## 一键复现

项目只使用 Python 标准库，不需要安装第三方包：

```bash
python3 skills/ai4s-penguin-analysis/scripts/analyze_penguins.py \
  --input data/penguins.csv \
  --json-output analysis/analysis_results.json \
  --summary-output analysis/summary_tables.md \
  --js-output data/penguins-data.js
```

本地预览时，在项目目录启动静态服务器：

```bash
python3 -m http.server 8000
```

然后打开 `http://localhost:8000/`。

## 核心结果

- 共 344 条观测，来自 3 个物种、3 个岛屿和 2007–2009 年。
- 342 条记录具有完整形态指标，333 条记录满足全部字段完整；无重复记录。
- Gentoo 平均体重最高（5076 g），平均鳍长也最长（217.2 mm）。
- 喙长与喙深的总体相关为 `r = -0.235`，但三个物种内部均为正相关（`+0.392` 至 `+0.654`）。
- 三个物种的雄性平均体重均高于雌性；差异为 412–805 g。
- 鳍长与体重总体相关为 `r = 0.871`，物种内部相关为 `0.468–0.703`。

## 解释边界

本项目属于观察性数据分析。物种与岛屿并不完全交叉，相关和回归不能解释为因果关系。完整说明见 [REPORT.md](REPORT.md)。
