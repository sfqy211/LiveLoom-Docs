# LiveLoom 文档

LiveLoom（万象）品牌下三个项目的统一文档站：LiveLoom Web（万象台，主产品，当前 Vue + .NET 实现，重构中）、DeskRadio（客户端产品）与 DanmakuKit（共享内核）。

站点使用 Docusaurus 3 + React，三个 docs 实例分别挂载在 `/deskradio/`、`/liveloom/` 与 `/danmaku-kit/`；录制节点作为 LiveLoom 的后续规划页。

## 本地开发

使用 Node.js 24：

```bash
npm ci
npm run dev      # http://localhost:3000/LiveLoom-Docs/
npm run build    # 静态产物在 build/
npm run typecheck
```

## 目录

```text
docs/
├── deskradio/        # DeskRadio 使用、架构与 API
├── liveloom/         # LiveLoom Web 当前实现与重构记录
└── danmaku-kit/      # 协议、Rust/React API、共享契约
sidebars/             # 每个 docs 实例的侧栏
src/pages/index.tsx   # 文档站首页
static/media/         # 产品截图、演示 GIF 与视频
```

## 部署

推送到 `main` 后由 `.github/workflows/deploy.yml` 构建并发布到 GitHub Pages：

```text
https://sfqy211.github.io/LiveLoom-Docs/
```

仓库 Pages 的构建源需要设为 GitHub Actions。

## 许可

文档内容沿用 DeskRadio 的 AGPL-3.0 许可；站点依赖许可见 `THIRD_PARTY_NOTICES.md`。
