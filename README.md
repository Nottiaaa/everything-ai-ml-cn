<div align="center">

# Everything AI/ML 中文版

### 一份持续整理的人工智能与机器学习学习资源地图

<p>
  <a href="https://nottiaaa.github.io/everything-ai-ml-cn/">
    <img src="https://img.shields.io/badge/在线体验-立即访问-6366f1?style=for-the-badge&logo=githubpages&logoColor=white" alt="在线体验">
  </a>
  <a href="https://github.com/Nottiaaa/everything-ai-ml-cn">
    <img src="https://img.shields.io/badge/GitHub-项目仓库-181717?style=for-the-badge&logo=github" alt="GitHub 仓库">
  </a>
  <a href="https://github.com/viveknaskar/everything-ai-ml">
    <img src="https://img.shields.io/badge/上游项目-Everything%20AI%2FML-0f766e?style=for-the-badge&logo=github" alt="上游项目">
  </a>
</p>

<p>
  <img src="https://img.shields.io/github/stars/Nottiaaa/everything-ai-ml-cn?style=flat-square&logo=github&label=Stars" alt="Stars">
  <img src="https://img.shields.io/github/forks/Nottiaaa/everything-ai-ml-cn?style=flat-square&logo=github&label=Forks" alt="Forks">
  <img src="https://img.shields.io/github/license/Nottiaaa/everything-ai-ml-cn?style=flat-square&label=License" alt="License">
  <img src="https://img.shields.io/github/last-commit/Nottiaaa/everything-ai-ml-cn?style=flat-square&label=Last%20commit" alt="Last commit">
  <img src="https://img.shields.io/badge/Language-简体中文-red?style=flat-square" alt="简体中文">
</p>

<p>
  <strong>33 个主题板块</strong> · <strong>339 项精选资源</strong> · <strong>可搜索的中英文关键词</strong>
</p>

<p>
  将机器学习、生成式 AI、大语言模型、RAG、智能体工程、模型微调与 MLOps 等领域的学习资源汇集在一个地方。
  在尽量保留原网站界面、布局与交互体验的基础上，对页面内容进行中文本地化，帮助中文学习者更轻松地发现和使用优质资源。
</p>

</div>

---

## ✨ 项目亮点

| 内容 | 说明 |
| --- | --- |
| 🧭 **主题导航** | 按 AI/ML 知识领域组织资源，快速定位学习方向 |
| 🔎 **中英文搜索** | 支持通过中文主题、英文术语和关键词查找资源 |
| 🗂️ **精选资源** | 汇集课程、论文、书籍、工具、框架、博客与社区 |
| 🛣️ **学习路线** | 提供循序渐进的学习路径与实践建议 |
| 🔗 **原始链接** | 保留资源来源和原始链接，方便访问原文 |
| 🌐 **在线访问** | 基于 GitHub Pages 发布，无需本地安装 |

## 🚀 在线体验

<div align="center">

### [打开 Everything AI/ML 中文版 →](https://nottiaaa.github.io/everything-ai-ml-cn/)

浏览主题目录、搜索学习资料，或从学习路线开始探索。

</div>

## 🧩 内容涵盖

- **AI/ML 基础**：核心概念、数学基础、机器学习与深度学习
- **生成式 AI**：基础知识、进阶应用与提示词工程
- **大语言模型**：LLM、模型架构、推理与应用开发
- **RAG 与模型微调**：检索增强生成、微调方法与实践
- **智能体工程**：AI Agent、工具调用、多智能体与 MCP
- **开发与部署**：框架、工作流自动化、MLOps 与 GenAIOps
- **学习与研究**：课程、认证、书籍、研究论文与实践题目
- **生态与社区**：技术博客、YouTube 频道、开发者社区与面试准备

## 🌏 中文本地化说明

本仓库是上游项目 **Everything AI/ML** 的中文本地化维护版本，并非上游作者发布的官方中文版本。

本地化工作遵循以下原则：

- **尽量保持原貌**：保留原网站的页面结构、布局、配色、字体、卡片样式、导航和交互逻辑。
- **以翻译为主**：将导航、分类、资源标题、资源简介及学习说明翻译为简体中文。
- **保留专业表达**：产品名、项目名、论文正式标题及常见技术缩写在必要时保留英文，避免误译。
- **尊重原始来源**：保留资源原始链接、上游作者信息与许可证声明。
- **持续校对**：随着上游内容变化，逐步补充翻译、修正术语并检查链接有效性。

## 📚 上游项目与致谢

本项目基于 **Vivek Naskar** 创建和维护的开源项目：

- 原项目：<https://github.com/viveknaskar/everything-ai-ml>
- 原作者：<https://github.com/viveknaskar>
- 上游许可证：MIT

感谢原作者整理并持续维护这份高质量的 AI/ML 学习资源。原项目及其链接资源的版权归各自作者或发布机构所有。

中文本地化与后续维护：**[@Nottiaaa](https://github.com/Nottiaaa)**。

## 🛠️ 本地运行

需要安装 Node.js（建议使用当前 LTS 版本）和 npm。

```bash
git clone https://github.com/Nottiaaa/everything-ai-ml-cn.git
cd everything-ai-ml-cn
npm ci
NEXT_PUBLIC_BASE_PATH=/everything-ai-ml-cn npm run build
```

构建完成后，静态网站文件会生成在 `out/` 目录。

如需在本地开发，可运行：

```bash
npm run dev
```

## 🚢 部署

项目通过 GitHub Actions 构建并发布到 GitHub Pages。

1. 打开仓库 **Settings → Pages**。
2. 将 **Build and deployment → Source** 设置为 **GitHub Actions**。
3. 推送代码至 `main` 分支后，工作流会自动执行构建与部署。

## 🤝 反馈与贡献

如果发现以下问题，欢迎通过 [GitHub Issues](https://github.com/Nottiaaa/everything-ai-ml-cn/issues) 反馈：

- 中文翻译错误、术语不统一或表达不自然
- 资源链接失效、内容过时或分类不准确
- 页面显示异常或搜索功能问题
- 值得补充的优质 AI/ML 学习资源

提交反馈时，建议附上对应页面、资源名称或截图，方便定位和修复。

## 📄 许可证

本项目保留上游 **MIT License** 及原作者版权声明。使用、复制、修改和分发时，请遵守仓库中的 [LICENSE](./LICENSE) 文件。

---

<div align="center">

**让优质 AI/ML 学习资源更容易被中文世界发现。**

<sub>中文本地化维护 · 基于开源社区 · 持续更新</sub>

</div>
