---
title: 建立 GitHub 仓库并归档笔记
description: 从零建立可访问、可回滚、可复用的 AI 课程知识库
---

# 建立 GitHub 仓库并归档笔记

> 从零建立可访问、可回滚、可复用的 AI 课程知识库

![Markdown](https://img.shields.io/badge/Markdown-写作规范-111827?style=flat-square&logo=markdown)
![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-在线发布-2563eb?style=flat-square&logo=githubpages)
![Codex CLI](https://img.shields.io/badge/Codex%20CLI-自动化协作-0f766e?style=flat-square)
![DeepSeek API](https://img.shields.io/badge/DeepSeek-API-4f46e5?style=flat-square)

**建议学习时间：** 90–120 分钟  
**最终成果：** 一个公开的 GitHub 笔记仓库、一个可访问的 GitHub Pages 网站，以及一套可重复使用的 AI 辅助笔记工作流。

---

## 本页导航

- [1. 课程要解决的问题](#1-课程要解决的问题)
- [2. GitHub 核心概念](#2-github-核心概念)
- [3. 网页端建库与上传笔记](#3-网页端建库与上传笔记)
- [4. DeepSeek API 与 Codex CLI](#4-deepseek-api-与-codex-cli)
- [5. Skills：可复用的工作流](#5-skills可复用的工作流)
- [6. 三项课后作业](#6-三项课后作业)
- [7. 提交检查清单](#7-提交检查清单)
- [8. 官方参考](#8-官方参考)

---

## 1. 课程要解决的问题

课堂笔记经常散落在聊天记录、桌面文件、截图和多个文件夹里。短期看只是“不好找”，长期看会造成更严重的问题：

| 常见困境 | 可能后果 | 本课程的对策 |
| --- | --- | --- |
| 文件分散、命名混乱 | 复习时无法快速定位知识点 | 用固定目录和统一 Markdown 模板归档 |
| 多次修改后覆盖原稿 | 无法找回早期思路和推导 | 用 Git 提交保存每次变化 |
| 只存在本地电脑 | 换设备后难以访问，也不方便分享 | 用 GitHub 云端仓库同步 |
| 直接修改主分支 | 错误内容直接影响正式版本 | 用分支和 Pull Request 先审查、再合并 |
| 每次都重复输入长提示词 | 输出风格和步骤不稳定 | 把高质量流程沉淀为 Skill |
| 网站发布步骤不透明 | 页码、链接和版本经常不一致 | 用 GitHub Pages 从同一仓库自动发布 |

### 本课程的目标

把“记笔记”升级为一条完整的信息管线：

```text
课堂输入 → Markdown 整理 → Git 提交 → 分支审查 → Pages 发布 → 复习与迭代
```

> **判断是否学会：** 你能在不安装 Git 的情况下，通过网页完成建库、上传、修改和发布；也能说明提交、分支、README 与 Pages 之间的关系。

---

## 2. GitHub 核心概念

### 2.1 一张表理解仓库、提交、分支与 README

| 概念 | 一句话定义 | 在课程笔记中的作用 | 常见误区 |
| --- | --- | --- | --- |
| Repository（仓库） | 存放文件及其完整版本历史的项目空间 | 一个仓库对应一门课程或一类长期知识库 | 把“文件夹”当成完整仓库，忽略版本历史 |
| Commit（提交） | 对某一时刻文件状态的可追溯快照 | 每次课后、每次修订形成独立记录 | 一次提交塞入多个不相关改动 |
| Branch（分支） | 指向一条提交历史的可移动名称 | 在副本上修改笔记，审查后合并 | 以为分支会复制整个电脑目录 |
| README | 仓库首页说明文档 | 告诉读者仓库用途、结构和入口 | 只写标题，没有目录和使用方法 |
| GitHub Pages | 从仓库内容自动发布的静态网站 | 把 Markdown 笔记变成可浏览网页 | 改完文件后忘记等待自动构建 |

### 2.2 提交：知识库的“时间胶囊”

一次提交通常包含：

1. **文件变化**：新增、修改或删除的内容。
2. **提交信息**：这次改了什么、为什么改。
3. **作者与时间**：谁在什么时候完成修改。
4. **父提交**：它从哪一版发展而来。

推荐使用清晰、可扫描的提交信息：

```text
docs: 添加第 01 讲人工智能概述
notes: 补充梯度下降公式与例题
fix: 修正课程日期和章节链接
```

不推荐：

```text
update
修改一下
final-final-2
```

### 2.3 分支：先实验，再合并

```text
main       A---B---------F
                \       /
notes/week2      C---D-E
```

- `main`：稳定版本，Pages 通常从这里发布。
- `notes/week2`：用于本次笔记修改。
- `F`：审查通过后产生的合并提交。

个人课程仓库可以暂时直接在 `main` 上小步提交；涉及多人协作、重写结构或大段内容时，建议使用分支和 Pull Request。

### 2.4 README：仓库的门面和使用说明

一个合格的 README 至少应说明：

- 这个仓库解决什么问题；
- 目录如何组织；
- 笔记采用什么命名与格式规范；
- 如何提交新笔记；
- 网站入口在哪里；
- 哪些内容不能公开。

---

## 3. 网页端建库与上传笔记

这一节完全在浏览器中完成，不需要安装 Git。

### 3.1 新建公开仓库

1. 登录 GitHub，打开 [创建仓库页面](https://github.com/new)。
2. 在 **Repository name** 中填写规范名称，例如 `ai-course-notes`。
3. 在 **Description** 中写明用途，例如：

   > 人工智能课程课堂笔记与学习归档，使用 Markdown 管理并保留修改历史。

4. 选择 **Public**，让 GitHub Pages 和课程分享可以直接访问。
5. 勾选 **Add a README file**，为仓库建立首页。
6. 在 **Choose a license** 中选择合适许可证；不确定时可先留空。
7. 点击 **Create repository**。

> **命名建议：** 使用小写英文、数字和连字符，例如 `ai-course-notes`、`machine-learning-notes`。避免空格、中文文件名和含糊名称。

### 3.2 上传已经写好的 Markdown 文件

1. 进入仓库首页，点击 **Add file → Upload files**。
2. 将 `.md` 文件拖入页面，或点击 **choose your files**。
3. 等待上传完成，在 **Commit changes** 区域填写提交说明。
4. 选择提交到 `main`，或新建分支后发起 Pull Request。
5. 点击 **Commit changes**。

如果笔记包含图片，建议同时建立：

```text
assets/
└── images/
    └── week-01-model.png
```

Markdown 中可使用相对路径：

```markdown
![神经网络结构](../assets/images/week-01-model.png)
```

### 3.3 直接在网页中新建笔记

1. 点击 **Add file → Create new file**。
2. 在文件名输入框中输入路径，例如：

   ```text
   notes/2026-12-10-人工智能概述.md
   ```

3. 输入 Markdown 正文。
4. 使用 **Preview** 检查标题、表格、代码块和公式。
5. 填写提交说明并点击 **Commit changes**。

在文件名中输入 `/` 会自动创建子目录，因此不需要先单独建文件夹。

### 3.4 修改、回滚与查看历史

- **修改文件：** 打开文件，点击右上角铅笔图标，编辑后提交。
- **查看全部历史：** 点击仓库页面的 **Commits**。
- **查看单文件历史：** 打开文件后点击 **History**。
- **比较改动：** 在提交或 Pull Request 页面查看红色删除行与绿色新增行。
- **恢复旧版本：** 优先使用普通 Git 提交反向修改，并说明原因；不要直接删除整个仓库。

### 3.5 发布为 GitHub Pages 网站

1. 确认仓库根目录有 `index.md` 或 `index.html`。
2. 打开仓库 **Settings → Pages**。
3. 在 **Build and deployment** 中选择 **Deploy from a branch**。
4. 选择分支 `main` 和目录 `/(root)`。
5. 点击 **Save**，等待部署完成。
6. 访问：

   ```text
   https://<你的用户名>.github.io/<仓库名>/
   ```

> Pages 首次发布可能需要几分钟。若页面仍是旧内容，可刷新、检查 Actions 状态，或等待缓存更新。

### 3.6 推荐的仓库结构

```text
ai-course-notes/
├── README.md
├── index.md
├── notes/
│   ├── README.md
│   └── 2026-12-10-人工智能概述.md
├── templates/
│   └── lecture-note.md
└── assets/
    └── images/
```

---

## 4. DeepSeek API 与 Codex CLI

> **版本提示：** 本节在 2026-12-10 使用 Codex CLI `0.149.0-alpha.4` 核对，并查阅 DeepSeek 官方 API 文档。产品迭代较快，执行前请先查看最新版帮助。

### 4.1 先理解两件不同的事

| 组件 | 负责什么 | 典型用途 |
| --- | --- | --- |
| DeepSeek API | 提供模型推理接口 | 摘要、问答、分类、生成初稿 |
| Codex CLI | 在终端中让编码代理读写文件、运行命令、检查代码与文档 | 生成笔记骨架、检查 Markdown、批量整理、运行 Git 命令 |

把第三方模型接入 Codex CLI 时，问题不只是“API Key 能不能用”，还要确认两边的**接口协议**是否一致。

### 4.2 获取并保存 DeepSeek API Key

1. 登录 [DeepSeek 开放平台](https://platform.deepseek.com/)。
2. 打开 [API Keys 页面](https://platform.deepseek.com/api_keys)。
3. 创建密钥，并立即保存到安全位置。
4. 不要把密钥直接写入 Markdown、Git 提交或公开仓库。

macOS/Linux 当前终端中可临时设置：

```bash
export DEEPSEEK_API_KEY="你的密钥"
```

验证变量是否已加载，但不要打印完整密钥：

```bash
test -n "$DEEPSEEK_API_KEY" && echo "DEEPSEEK_API_KEY is set"
```

### 4.3 先用 curl 验证 DeepSeek API

DeepSeek 官方文档提供的 OpenAI 兼容 Chat Completions 端点：

```bash
curl https://api.deepseek.com/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $DEEPSEEK_API_KEY" \
  -d '{
    "model": "deepseek-flash",
    "messages": [
      {
        "role": "system",
        "content": "你是课程笔记助手。"
      },
      {
        "role": "user",
        "content": "用三句话概括人工智能课程笔记的归档原则。"
      }
    ],
    "stream": false
  }'
```

当前官方文档列出的常用模型名包括：

- `deepseek-flash`：官方建议的通用模型名，目前由 DeepSeek-V4.1-Flash-1017 提供服务。
- `deepseek-v4-pro`：面向更高能力需求的模型。

如果返回 `401`，先检查 API Key；如果返回 `404`，检查 URL；如果超时，检查网络、代理、DNS 和账户状态。

### 4.4 Codex CLI 基础检查

先确认 CLI 可用：

```bash
codex --version
codex login status
codex doctor
```

如果使用 ChatGPT 账户登录：

```bash
codex login
```

如果使用标准 OpenAI API Key：

```bash
printf '%s\n' "$OPENAI_API_KEY" | codex login --with-api-key
```

> **注意：** ChatGPT 登录、OpenAI API Key、第三方 DeepSeek API Key 是三种不同认证方式。不要以为执行了 `codex login` 就自动获得了 DeepSeek 的访问权限。

### 4.5 配置自定义模型提供方

全局配置文件通常位于：

```text
~/.codex/config.toml
```

当前 Codex CLI 的自定义提供方使用 `wire_api = "responses"`。如果上游网关提供 Responses 兼容接口，可参考：

```toml
model = "deepseek-flash"
model_provider = "deepseek-gateway"

[model_providers.deepseek-gateway]
name = "DeepSeek via Responses-compatible gateway"
base_url = "https://your-compatible-gateway.example/v1"
env_key = "DEEPSEEK_API_KEY"
wire_api = "responses"
```

字段说明：

| 字段 | 作用 | 注意点 |
| --- | --- | --- |
| `model` | 请求使用的模型名 | 必须与提供方实际支持的模型 ID 一致 |
| `model_provider` | 选择哪个提供方 | 要与下方表名一致 |
| `base_url` | API 基础地址 | 不要反复拼接 `/responses` |
| `env_key` | 从哪个环境变量读取密钥 | 不把密钥明文写入配置 |
| `wire_api` | Codex 使用的协议 | 当前版本只接受 `responses` |

保存后验证配置：

```bash
codex --strict-config exec --skip-git-repo-check \
  "只回复 OK，不要执行其他操作。"
```

### 4.6 关键兼容性问题：DeepSeek 不能直接套用旧教程

很多旧教程会写：

```toml
wire_api = "chat"
```

但当前 Codex CLI 会直接报错：

```text
`wire_api = "chat"` is no longer supported.
How to fix: set `wire_api = "responses"` in your provider config.
```

同时，DeepSeek 官方文档当前主要展示的是 OpenAI 兼容的 `/chat/completions` 接口，而不是 Responses API。因此：

- 不要把旧版 `wire_api = "chat"` 配置直接用于当前 Codex CLI。
- 不要假设 `base_url = "https://api.deepseek.com"` 就能自动完成协议转换。
- 若要让 Codex CLI 调用 DeepSeek，应使用明确提供 Responses 兼容端点的网关或适配层，并单独验证。
- 没有兼容网关时，推荐把 DeepSeek 用于普通 API 摘要/问答，把 Codex CLI 用于原生支持的模型与本地工程任务。

### 4.7 常见踩坑与排查表

| 现象 | 常见原因 | 处理方式 |
| --- | --- | --- |
| `wire_api = "chat"` 报错 | Codex CLI 已移除该协议 | 改用 Responses 兼容端点，或不要强行接入 |
| `401 Unauthorized` | 密钥缺失、失效或环境变量未加载 | 重新 `export`，确认当前终端和子进程可读取 |
| `404 Not Found` | Base URL 或模型名错误 | 使用 API 根地址，核对官方模型 ID |
| 连接超时 | DNS、代理、防火墙或服务不可达 | 先用 `curl` 检查，再检查代理和网络 |
| 配置未生效 | 编辑了错误文件或旧 profile | 检查 `CODEX_HOME`、`config.toml` 和启动参数 |
| 自动运行危险命令 | 未理解代理权限范围 | 使用只读/工作区沙箱，审查后再放开权限 |
| 密钥出现在提交中 | 把密钥写进了配置、脚本或笔记 | 立即撤销并重建密钥，清理历史 |

### 4.8 非交互运行示例

Codex CLI 可用于一次性的文档检查：

```bash
codex exec --skip-git-repo-check \
  "检查当前目录中的 Markdown：标题层级是否连续、链接是否明显失效，并输出问题清单。"
```

用于自动化时，应把敏感配置放在环境变量或平台 Secret 中，不要把真实密钥写入仓库。

---

## 5. Skills：可复用的工作流

### 5.1 Skill 是什么

Skill 是一套可重复使用、可发现的工作流说明。它通常由一个目录和 `SKILL.md` 组成，可以有选择地附带参考资料、脚本和模板。

普通提示词解决“这一次怎么做”；Skill 解决“以后每次怎样稳定地做”。

```text
course-note-skill/
├── SKILL.md
├── references/
│   └── markdown-style.md
├── scripts/
│   └── check_note.py
└── assets/
    └── note-template.md
```

### 5.2 SKILL.md 的基本结构

```markdown
---
name: course-note
description: 将课堂记录整理为结构一致、适合 GitHub Pages 的课程笔记
---

# Course Note Workflow

## 输入

- 课程主题
- 课堂原始记录
- 本次学习目标

## 输出

1. 创建 `notes/YYYY-MM-DD-主题.md`
2. 包含概念、例题、疑问、总结和参考链接
3. 检查 Markdown 标题层级与链接

## 禁止

- 不编造课堂信息
- 不提交密钥、个人信息或未授权材料
```

### 5.3 安装与调用

用户级 Skill 通常放在 Skill 目录中，例如：

```text
$CODEX_HOME/skills/course-note/SKILL.md
```

调用时可以明确写出 Skill 名称：

```text
使用 $course-note 整理今天的课堂记录，并生成 GitHub Pages 兼容的 Markdown。
```

Skill 应保持职责单一。一个 Skill 负责“课程笔记整理”，另一个负责“链接检查”，比一个巨大的万能 Skill 更容易维护。

### 5.4 Skill 与普通提示词的对比

| 对比项 | 普通提示词 | Skill |
| --- | --- | --- |
| 生命周期 | 通常只影响当前对话 | 可长期复用 |
| 组织方式 | 一段临时文字 | 目录、说明、模板、脚本 |
| 一致性 | 依赖每次重新描述 | 固定步骤和输出规范 |
| 可发现性 | 需要用户再次输入 | 可按名称或任务自动匹配 |
| 适合任务 | 一次性问答、即时改写 | 反复执行的笔记、审查、发布流程 |
| 维护成本 | 低，但难复用 | 初期较高，长期更稳定 |
| 风险边界 | 主要是提示词歧义 | 还需审查脚本、资源和工具权限 |

### 5.5 什么时候该升级为 Skill

当一项任务满足以下任意两项时，适合沉淀为 Skill：

- 每周或每节课都会重复；
- 输入、步骤和输出格式基本稳定；
- 经常漏掉检查项；
- 需要附带模板或验证脚本；
- 对多人或多次运行的一致性要求较高。

---

## 6. 三项课后作业

### 作业一：建立课程笔记仓库

**目标：** 独立完成公开仓库与基础目录设计。

**必须提交：**

- 一个公开 GitHub 仓库，名称建议为 `ai-course-notes`；
- 包含用途说明的仓库简介；
- 根目录 `README.md`；
- `notes/README.md` 笔记索引；
- 至少 1 篇结构完整、不少于 500 字的课程笔记。

**合格标准：**

- 文件名无空格，Markdown 标题层级清晰；
- README 能说明目录结构和提交方式；
- 不使用“未命名文件”“新建文本文档”等临时名称。

### 作业二：用分支完成一次可追溯更新

**目标：** 理解提交、分支和 Pull Request 的关系。

**必须提交：**

- 新建分支，例如 `notes/week-02`；
- 在新分支添加或修改一篇 Markdown 笔记；
- 发起 Pull Request，并在描述中写明修改目的；
- 合并后提供：
  - 分支链接；
  - Pull Request 链接；
  - 一条提交历史链接。

**合格标准：**

- 至少 2 次有意义的提交；
- 提交信息能说明具体改动；
- 能从历史中清楚看出“改了什么、为什么改、何时合并”。

### 作业三：完成 AI 辅助笔记与发布说明

**目标：** 验证 AI 工具链、沉淀可复用流程，并发布最终网页。

**必须提交：**

- DeepSeek API 的一次成功请求记录；若 Codex CLI 与 DeepSeek 存在协议不兼容，提交一份问题定位与原因说明；
- Codex CLI 的环境检查结果，至少包含版本、登录状态或配置验证结果；
- 一份自定义 Skill 的 `SKILL.md`，用于整理或检查课程笔记；
- 配置完成后的 GitHub Pages 页面链接。

**脱敏要求：**

- 截图中遮住 API Key、Cookie、Token 和个人隐私；
- 不提交 `.env`、密钥文件或完整认证响应；
- 配置示例使用环境变量，不直接写真实值。

**合格标准：**

- 能区分 DeepSeek API、ChatGPT 登录和 Codex CLI 自定义提供方；
- 能说明为什么当前 Codex CLI 不接受 `wire_api = "chat"`；
- Skill 有明确输入、步骤、输出和禁止事项；
- Pages 页面可以访问，Markdown 表格、代码块和列表显示正常。

---

## 7. 提交检查清单

提交前逐项勾选：

- [ ] 仓库为 **Public**，名称和简介清楚说明用途。
- [ ] 根目录有 `README.md`，网页首页有 `index.md`。
- [ ] `notes/`、`templates/` 和图片目录结构清楚。
- [ ] 至少一篇 Markdown 笔记包含标题、目标、正文、总结和参考资料。
- [ ] 所有标题层级从 `#` 到 `##`、`###` 连续递减，没有跳级。
- [ ] 表格在 GitHub 预览中完整显示，没有断裂列。
- [ ] 代码块标注了语言，例如 `bash`、`toml`、`markdown`。
- [ ] 相对链接和图片路径在 GitHub 与 Pages 中都能打开。
- [ ] 提交信息说明了具体改动，而不是只写 `update`。
- [ ] 至少完成一次分支修改、Pull Request 和合并。
- [ ] 已检查 **Commits** 和单文件 **History**。
- [ ] 没有 API Key、密码、Cookie、Token、手机号或邮箱等敏感信息。
- [ ] DeepSeek 与 Codex CLI 的配置结果经过实际验证。
- [ ] Codex CLI 不兼容项已如实记录，没有照抄旧教程。
- [ ] Skill 包含清晰适用范围、执行步骤和安全边界。
- [ ] GitHub Pages 返回正常，手机和电脑宽度下均可阅读。
- [ ] 最终网页链接、仓库链接和提交历史链接均已提交。

---

## 8. 官方参考

- [GitHub：创建新仓库](https://docs.github.com/en/repositories/creating-and-managing-repositories/creating-a-new-repository)
- [GitHub：在网页中添加文件](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository)
- [GitHub Pages 官方文档](https://docs.github.com/en/pages)
- [OpenAI Codex CLI 官方文档](https://developers.openai.com/codex/cli/)
- [OpenAI Codex 自定义与 Skills](https://developers.openai.com/codex/concepts/customization#skills)
- [DeepSeek API 首次调用指南](https://api-docs.deepseek.com/)
- [DeepSeek API Keys](https://platform.deepseek.com/api_keys)

---

> **归档原则：** 小步提交、说明原因、及时发布、保留历史。  
> **AI 使用原则：** 让模型提高整理效率，但事实、引用、安全和最终判断仍由学习者负责。

_文档版本：2026-12-10 · 适用于 GitHub Markdown 与 GitHub Pages 静态预览_
