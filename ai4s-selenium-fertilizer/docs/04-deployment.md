# 04 项目部署说明

## 1. 部署目标

将项目作为独立子目录发布到现有公开仓库：

```text
https://github.com/Flora-duomi/ai-course-notes/tree/main/ai4s-selenium-fertilizer
```

对应 GitHub Pages：

```text
https://flora-duomi.github.io/ai-course-notes/ai4s-selenium-fertilizer/
```

根目录课程首页增加本项目入口。

## 2. 仓库目录

```text
ai-course-notes/
├── index.html
├── assets/styles.css
└── ai4s-selenium-fertilizer/
    ├── index.html
    ├── assets/
    │   ├── styles.css
    │   └── app.js
    ├── data/
    ├── analysis/
    ├── skills/
    ├── docs/
    ├── workflow/
    ├── README.md
    ├── REPORT.md
    └── PR_DESCRIPTION.md
```

## 3. 静态部署原则

- 使用纯 HTML、CSS 和原生 JavaScript；
- 不依赖第三方 JavaScript 框架或外部运行时；
- 文献数据通过 `data/selenium-data.js` 随页面加载，离线也能展示；
- Markdown 文档保留为项目正文和交接证据；
- GitHub Pages 从 `main` 分支根目录发布。

## 4. 本地验证

在项目目录运行：

```bash
python3 -m http.server 8000
```

打开：

```text
http://localhost:8000/
```

检查：

- 页面首屏与导航；
- 文献筛选和数量更新；
- DOI 链接；
- 图表在桌面与手机宽度下显示；
- 所有文档链接、JSON、CSV 和脚本路径。

## 5. 分析复现

```bash
python3 skills/selenium-fertilizer-evidence/scripts/analyze_selenium_evidence.py \
  --evidence data/literature_evidence.csv \
  --profiles data/fertilizer_profiles.csv \
  --benchmarks data/quantitative_benchmarks.csv \
  --json-output analysis/analysis_results.json \
  --summary-output analysis/summary_tables.md \
  --js-output data/selenium-data.js
```

重复执行后应生成完全一致的结果文件。

## 6. GitHub Pages 配置

1. 打开仓库 **Settings → Pages**。
2. 确认 **Source** 为 `Deploy from a branch`。
3. 分支选择 `main`，目录选择 `/(root)`。
4. 保存并等待部署。
5. 验证项目子路径与根首页入口。

## 7. Pull Request 部署流程

建议使用独立分支：

```bash
git switch -c feature/ai4s-selenium-fertilizer
git add ai4s-selenium-fertilizer README.md index.html assets/styles.css
git commit -m "feat(ai4s): add selenium fertilizer evidence workflow"
git push -u origin feature/ai4s-selenium-fertilizer
```

在 GitHub 创建 Pull Request，正文可直接使用 [PR_DESCRIPTION.md](../PR_DESCRIPTION.md)。

合并前检查：

- 仅新增/修改项目相关文件；
- 无密钥、Cookie、个人信息；
- Skill 校验通过；
- 分析脚本可复现；
- Markdown 链接有效；
- Pages 页面资源均可访问。

## 8. 线上验收

至少验证：

```text
GET /ai-course-notes/ai4s-selenium-fertilizer/                       200
GET /ai-course-notes/ai4s-selenium-fertilizer/assets/styles.css     200
GET /ai-course-notes/ai4s-selenium-fertilizer/assets/app.js         200
GET /ai-course-notes/ai4s-selenium-fertilizer/data/selenium-data.js 200
GET /ai-course-notes/ai4s-selenium-fertilizer/REPORT.md             200
```

并检查根首页出现“AI4S 硒肥课程项目”入口。

## 9. 回滚策略

- 若仅网页样式异常，回滚最近一次提交中的 `index.html` 或 `assets/*`；
- 若分析结果异常，恢复上一版 `analysis_results.json` 并重跑脚本；
- 不删除原始证据 CSV；
- 不在主分支直接覆盖他人提交。

## 10. 安全与隐私

- 本项目数据全部来自公开文献元数据与摘要；
- 不包含 API Key、个人账号或访问令牌；
- 对外公开的摘要编码不包含非公开全文内容；
- 后续若加入全文 PDF，应先核验许可与版权。
