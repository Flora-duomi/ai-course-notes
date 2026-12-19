# 05 Pull Request 提交说明

## 1. 推荐分支

```text
feature/ai4s-selenium-fertilizer
```

## 2. 提交前检查

- [ ] 项目位于 `ai4s-selenium-fertilizer/`
- [ ] 根首页已增加到本项目的入口
- [ ] 项目 README 与四份 docs 链接正确
- [ ] 19 篇文献均有 DOI
- [ ] 5 篇元数据文献未进入方向性结论
- [ ] 分析脚本仅用标准库
- [ ] `analysis_results.json` 可重复生成
- [ ] Skill 通过 `quick_validate.py`
- [ ] Pages 页面与资源均返回 200
- [ ] 无密钥、Cookie、隐私数据

## 3. 提交命令

```bash
git switch -c feature/ai4s-selenium-fertilizer
git add ai4s-selenium-fertilizer README.md index.html assets/styles.css
git commit -m "feat(ai4s): add selenium fertilizer evidence workflow"
git push -u origin feature/ai4s-selenium-fertilizer
```

## 4. Pull Request 标题

```text
feat(ai4s): 外源硒肥证据图谱、自定义 Skill 与 Pages 报告
```

## 5. Pull Request 正文

使用根目录的 [PR_DESCRIPTION.md](../PR_DESCRIPTION.md)。

## 6. 审阅建议

建议教师按以下顺序审阅：

1. `README.md`：课程要求对应和核心结论；
2. `skills/.../SKILL.md`：工作流设计；
3. `scripts/analyze_selenium_evidence.py`：可复现逻辑；
4. `analysis_results.json`：结构化分析结果；
5. `index.html`：可视化与课程网站；
6. `docs/04-deployment.md`：Pages 与 PR 部署。
