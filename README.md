# DeskRadio 文档

工位电台的使用指南、架构说明和 API 参考。站点使用 Astro 与 Starlight，文档正文在 `src/content/docs/docs/`，侧栏配置在 `astro.config.ts`，深浅色主题在 `src/assets/styles/starlight.css`。

## 本地开发

使用 Node.js 24，运行以下命令：

```bash
npm ci
npm run dev
npm run build
npm run check:astro
```

预览地址为 `http://localhost:4321/DeskRadio-Docs/docs/`，静态产物位于 `dist/`。

## 部署

此项目的 GitHub Pages 工作流面向 `sfqy211/DeskRadio-Docs`。将该仓库的 Pages 构建源设为 GitHub Actions 后，推送 `main` 会构建并部署。先部署文档站，再发布桌面端官网的旧路径跳转。
