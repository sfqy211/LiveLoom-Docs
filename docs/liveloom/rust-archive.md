---
title: Rust 归档服务
sidebar_position: 8
---

# Rust 归档服务（新实现）

:::warning 重构中
本页描述的是**新一代实现**：Rust 归档服务 + React 静态站，仓库 [`LiveLoom-Web`](https://github.com/sfqy211/LiveLoom-Web)。它与本栏目其余页面描述的 Vue 3 + .NET 版本并行开发，两者共享同一个品牌与域名规划，但不共享代码。当前对外的仍是 Vue 版本，切换到新实现以发布公告为准。
:::

## 它是什么

一个只做一件事的归档服务：把 B 站直播的弹幕、礼物、舰长、醒目留言按场次收下来，长期保存，并提供一个只读的公开网站，让错过直播的人按主播和日期回看。

和旧版最大的区别是**没有管理后台、没有点歌、没有账号池**。录制端是独立仓库 [LiveLoom Recorder](https://github.com/sfqy211/LiveLoom-Recorder)，多节点可以同时录同一场，服务端负责归并去重。

## 技术栈

| 层 | 实现 |
| --- | --- |
| 归档服务 | Rust、axum、tokio、sqlx |
| 数据库 | PostgreSQL 16，归档的唯一事实来源 |
| 前端 | React 19、TypeScript、Vite 8、TanStack Router / Query / Virtual、Tailwind CSS 4、Radix（shadcn） |
| 图表 | Recharts，按需懒加载 |
| 共享内核 | `danmaku-kit`（crates.io）与 `@danmaku-kit/ui`（npm） |
| 部署 | Docker Compose，nginx 托管静态站并反代 `/api/` |

## 仓库结构

```text
LiveLoom-Web/
├── src/            Rust 归档服务（HTTP API，数据库为唯一事实来源）
├── contract/       上传协议（liveloom-contract，发布到 crates.io）
├── tests/          服务端集成测试
├── deploy/         nginx 配置
└── web/            React 静态展示站
    ├── index.html / vite.config.ts / tsconfig.json / eslint.config.js
    ├── components.json              shadcn 配置
    ├── .impeccable.md               设计基准（动手前必读）
    ├── public/                     静态资源（含 80 个财富等级图标）
    └── src/
        ├── main.tsx                入口、QueryClient、路由、旧 hash 链接兼容
        ├── index.css               设计系统：调色板 → 语义 token → 材质
        ├── routes/                 文件路由（路径路由，nginx 回退到 index.html）
        │   ├── __root.tsx          外壳：文档头、壁纸、main、页脚、404、错误页
        │   ├── index.tsx           目录页接线（URL ↔ 筛选）
        │   ├── sessions.$sessionId.tsx  详情页接线（?category=）
        │   └── showcase.tsx        开发用组件总览（不进生产包）
        ├── components/
        │   ├── ui/                 无头交互组件（Radix + shadcn）
        │   ├── danmaku/            一条事件的渲染：图片防盗链、财富等级、外链
        │   ├── directory/          目录页：按日期分组、行、状态文案
        │   ├── session/            详情页：头部、数据条、在线图、分区变更
        │   ├── session/timeline/   窗口级虚拟滚动、日期分隔、系统事件标记
        │   └── wallpaper.tsx       背景光晕（静态，随滚动做轻微视差）
        ├── lib/
        │   ├── api/                数据层：zod 校验、错误映射、TanStack Query hooks
        │   ├── format.ts           北京时间、数量、时长、日期标签
        │   └── theme.ts            明暗主题
        └── test/                   测试垫片与 MSW 假响应
```

分层原则：**`lib/api` 管取数和校验 → `components/*` 管画 → `routes` 只做 URL 接线**。页面不直接调 `fetch`，组件不读 URL。

## 数据流

```text
Recorder（独立仓库）
    ↓ POST /api/v1/batches（Unix socket 或 HTTPS）
归档服务（src/）
    ↓ 写 PostgreSQL
前端静态站（web/）
    ↓ 经 nginx 反代调用 /api/v1/*
访客
```

**数据库是唯一事实来源。** 归档不写静态 JSON：查询全部走 API。API 不可用时前端拿不到数据，这是刻意的取舍——静态文件会把弹幕里的用户信息暴露成可公开下载的资源。

## 场次与事件的身份

- **场次 ID**：主播 UID + B 站 `live_time` 派生的 UUIDv5。多节点录同一场会落到同一个 ID。
- **事件 ID**：B 站原生 id（如弹幕 dmid），是去重主键。
- **时间**：事件 `timestamp` 是 Unix **秒**；排序用的毫秒只在归档内部换算。
- 不记录覆盖区间——那类数据来自各节点本机时钟，多节点无法对齐。

## HTTP 接口

公开接口全部只读、无需认证。

| 入口 | 约定 |
| --- | --- |
| `GET /health` | 服务运行状态 |
| `GET /api/v1/sessions` | 场次列表，支持 `streamer`（名称子串或 UID）、`date`（`YYYY-MM-DD`，北京时间）、`limit`（1–200，默认 50） |
| `GET /api/v1/sessions/{id}` | 场次元数据 + 各栏目事件计数（chat / gift / activity） |
| `GET /api/v1/sessions/{id}/events` | 事件列表，支持 `category`（chat / gift / activity）与游标分页（`after=<ts_ms>:<message_id>`） |
| `GET /api/v1/sessions/{id}/online` | 在线人数采样点（含高能用户数） |
| `GET /api/v1/sessions/{id}/room-changes` | 场次内分区/标题变更记录 |

写入与管理接口需要节点令牌或管理员令牌：

| 入口 | 约定 |
| --- | --- |
| `POST /api/v1/batches` | 节点令牌提交单场批次，可安全重试，数据冲突时拒绝整批 |
| `POST /api/v1/nodes` | 管理员签发节点凭据，明文令牌仅本次返回 |
| `GET /api/v1/nodes` | 管理员查看节点列表 |
| `DELETE /api/v1/nodes/{id}` | 撤销节点上传权限 |
| `DELETE /api/v1/sessions/{id}` | 撤回归档并阻止旧批次再次发布 |

分页用 `(event_ts_ms, message_id)` 游标，不用 OFFSET。事件按时间升序返回；是否还有下一页只看 `next` 是否为 `null`，**不要用 `truncated`**（它表示单页触到 2000 条上限，与分页无关）。

## 上传协议

事件载荷直接复用 DanmakuKit 的 `DanmakuEvent`：与客户端 `danmaku-received` 收到的是同一个对象，字段名一致、`timestamp` 为 Unix 秒。毫秒只出现在传输层的 `Batch::live_start_ms`（开播锚点）。

采访节奏不同步是常态（用户可能长期不升级录制节点），所以协议做了三处设计：

| 机制 | 作用 |
| --- | --- |
| `Batch::protocol_version` | 高于服务端版本时返回明确错误，而不是解析失败 |
| 不启用 `deny_unknown_fields` | 旧 API 忽略新字段，不会整批拒绝 |
| 凭据按白名单键名拦截 | 只拒绝 `cookie` / `sessdata` 等真实凭据名，`token` 这类合法事件字段不受影响 |

变更规则：加可选字段用 patch、语义变化用 minor、删字段或改类型用 major。详见 `contract/src/lib.rs` 的 `PROTOCOL_VERSION` 说明。

归档收录的事件：`danmaku`、`gift`、`entry`、`superChat`、`guard`、`like`，以及 `live` / `preparing` / `liveCutoff` 三个系统标记。开播标记与房间统计类事件依赖本机时钟，由 Recorder 侧归一。

`tests/contract.rs` 用同一份原始 payload 固定了完整的事件 JSON，任何一侧改动字段名、时间单位或解析逻辑都会让它失败。

## 部署

需要 Linux 容器模式的 Docker 和 Compose。在仓库根目录运行。

首次部署时生成 PostgreSQL 密码和管理员令牌（只在 `.env` 缺失时写入）：

```powershell
if (-not (Test-Path -LiteralPath '.env')) {
    $settings = foreach ($name in 'POSTGRES_PASSWORD', 'LIVELOOM_ADMIN_TOKEN') {
        $secret = [Convert]::ToHexString([Security.Cryptography.RandomNumberGenerator]::GetBytes(32))
        "$name=$secret"
    }
    Set-Content -LiteralPath '.env' -Value $settings -Encoding utf8
}
docker compose build
docker compose up -d --wait
docker compose ps
```

打开 [本机归档站](http://127.0.0.1:4173/) 或查看 [API 健康状态](http://127.0.0.1:8080/health)。两个端口默认只监听本机，可通过 `.env` 中的 `LIVELOOM_SITE_PORT`、`LIVELOOM_API_PORT` 修改。

`docker compose down` 停止并移除容器，保留命名卷。请保留 `.env` 和卷。

若 Rancher Desktop 的 Docker CLI 未出现在 Windows 的 PATH，先在当前 PowerShell 会话执行：

```powershell
$env:Path = 'C:\Program Files\Rancher Desktop\resources\resources\win32\bin;' + $env:Path
```

## 节点凭据

录制节点需要独立的上传凭据。在服务所在机器运行下列命令：

```powershell
$api = 'http://127.0.0.1:8080/api/v1'
$admin = (Get-Content -LiteralPath '.env' | Select-String '^LIVELOOM_ADMIN_TOKEN=').Line.Split('=', 2)[1]
$headers = @{ Authorization = "Bearer $admin" }
$node = Invoke-RestMethod -Method Post -Uri "$api/nodes" -Headers $headers -ContentType 'application/json' -Body (@{ name = 'local-recorder' } | ConvertTo-Json)
$node | Select-Object id, name, created_at_ms
```

签发响应中的 `$node.token` 只返回这一次，交给对应的 Recorder 节点保管。撤销后该节点的后续上传会收到 HTTP 401，已上传的归档保留。

```powershell
(Invoke-RestMethod -Uri "$api/nodes" -Headers $headers).nodes
Invoke-RestMethod -Method Delete -Uri "$api/nodes/<节点 ID>" -Headers $headers
```

## 前端开发

```bash
cd web
npm run dev      # 开发服务器，/api 代理到 127.0.0.1:8080；/showcase 是组件总览
npm run build    # 类型检查 + 构建
npm test         # 单元测试
npm run lint
```

设计与组件约定见 `web/.impeccable.md`。页面用路径路由（`/`、`/sessions/{id}`），nginx 必须把未知路径回退到 `index.html`。

`@danmaku-kit/ui` 直接装在 npm 上。改共享包时先在 [DanmakuKit](https://github.com/sfqy211/DanmakuKit)
里改代码、升版本、`npm publish`，再回 `web/` 升级依赖。不要再用本地 tgz 或 `file:` 依赖。

## 构建镜像时访问源受限

镜像的 Rust 依赖全部来自 crates.io，`Cargo.lock` 固定版本，构建容器不需要访问 GitHub。新发布的包在镜像源上存在同步延迟（`rsproxy.cn` 几分钟，`mirrors.ustc.edu.cn` 可能数小时）；报 `no matching package` 时先确认源是否已收录。

`.env`、`compose.override.yaml` 与 `var/` 下的临时文件都已从 Git 和构建上下文排除。
