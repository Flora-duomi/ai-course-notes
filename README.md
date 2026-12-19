# 人工智能课程笔记

用于归档人工智能课程的课堂笔记、学习资料和个人总结，并通过 Git 记录每次修改，方便复习、检索和版本管理。

## 在线入口

- 课程专题站：<https://flora-duomi.github.io/ai-course-notes/>
- AI4S 硒肥课程项目：<https://flora-duomi.github.io/ai-course-notes/ai4s-selenium-fertilizer/>
- 项目源码：[`ai4s-selenium-fertilizer/`](ai4s-selenium-fertilizer/)

## 目录结构

```text
.
├── index.html                # 课程专题站首页
├── assets/                   # 网站样式
├── ai4s-selenium-fertilizer/ # 外源硒肥 AI4S 农学科研项目
├── notes/                    # Markdown 笔记
└── templates/
    └── lecture-note.md       # 课堂笔记模板
```

## 笔记规范

- 使用 Markdown 编写笔记，按课程或章节创建文件。
- 文件名建议采用 `YYYY-MM-DD-主题.md` 或 `01-主题.md`。
- 公式可使用 LaTeX 语法，代码使用 Markdown 代码块。
- 每次课后独立提交一次，提交信息写明课程与主题。

示例：

```bash
git add .
git commit -m "notes: 添加第 01 讲课程笔记"
git push
```

## 查看修改历史

在 GitHub 仓库页面进入 `Commits` 可查看全部提交记录；打开单个笔记文件后点击 `History`，可查看该文件的修改历史及具体差异。

## 课程索引

请在该文件下方持续补充每次课程对应的笔记链接。

## 备注

公开仓库请勿上传教材原文、未授权资料、个人信息或其他不适合公开的内容。
