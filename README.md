# Everything AI/ML 中文版

这是对上游 [viveknaskar/everything-ai-ml](https://github.com/viveknaskar/everything-ai-ml) 网站的中文本地化版本。

## 本项目的原则

**保留原网站 UI，只翻译文字。**

- 保留上游 Next.js / React 组件结构、页面布局、颜色、字体、间距、卡片、侧边栏、交互与响应式行为。
- 翻译导航、说明文字、资源标题/简介、学习路线、学习步骤和界面提示。
- 保留原始资源链接、正式产品名、课程名、论文名及作者署名。
- 原始样式文件 `src/app/globals.css` 未做视觉改动。
- 网站部署使用 Next.js 静态导出，GitHub Pages 项目路径为 `/everything-ai-ml-cn`。

## 本地开发

```bash
npm ci
NEXT_PUBLIC_BASE_PATH=/everything-ai-ml-cn npm run build
```

Next.js 静态导出文件位于 `out/`。

## 部署

仓库包含 `.github/workflows/deploy.yml`。请在 GitHub 仓库 Settings → Pages → Build and deployment 中将 Source 设为 **GitHub Actions**。后续推送到 `main` 后会自动构建并部署。

## 来源与许可

上游作者：Vivek Naskar  
上游仓库：https://github.com/viveknaskar/everything-ai-ml  
上游许可证：MIT。保留原项目 LICENSE 与署名信息；所有外链资源仍归原作者或发布机构所有。
