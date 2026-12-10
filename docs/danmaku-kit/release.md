---
title: 发布与升级
sidebar_position: 5
description: danmaku-kit 与 @danmaku-kit/ui 的版本发布、消费方升级和本地联调流程。
---

两个包都从公共仓库分发，消费方按精确版本锁定。API 尚未稳定，暂不提供 `^` 范围升级。

## 分发渠道

| 包 | 注册表 | 当前版本 |
| --- | --- | --- |
| `danmaku-kit` | crates.io | `0.1.0` |
| `@danmaku-kit/ui` | 尚未发布（消费方使用本地 `file:` 链接） | `0.1.0` |

`@danmaku-kit/ui` 目前只有 DeskRadio 一个消费方，发布流程待网页端开始开发后启用。

## 消费方依赖写法

Rust 侧用精确版本，不写 `^`：

```toml
[dependencies]
danmaku-kit = { version = "=0.1.0", features = ["full"] }
```

按需选择 feature，避免引入不需要的重依赖：

| Feature | 内容 |
| --- | --- |
| （默认） | 事件模型与解析、`timeline`、`identity`、`models`、`emoticon`、`flv_demux` |
| `bili-api` | B 站 HTTP 接口客户端 |
| `bili-live` | 直播心跳 |
| `bili-ws` | 弹幕主机探测与采样连接 |
| `stream-proxy` | 本地 HTTP 流代理 |
| `video-danmaku` | 视频弹幕 protobuf |
| `full` | 全部 |

前端包在未发布前用本地路径：

```json
"@danmaku-kit/ui": "file:../DanmakuKit/packages/ui"
```

## 发布新版本

在 `DanmakuKit` 仓库根目录执行：

```sh
./scripts/publish.sh --version 0.1.1
```

脚本会依次完成：检查工作区干净 → 更新 crate 与 npm 包版本号 → 跑全部测试 → `cargo package` 与 `npm pack` 预演 → 发布 → 提交版本号并打 tag。

只想验证不发布：

```sh
./scripts/publish.sh --version 0.1.1 --dry-run
```

前置条件：

- `cargo login` 已完成，且 crates.io 账号已验证邮箱（未验证会返回 `400 Bad Request`）
- 发布 npm 包时还需要 `npm login`，且账号拥有 `@danmaku-kit` scope

当前 `@danmaku-kit/ui` 尚未发布，可先用 `--crate-only` 只发 Rust 包：

```sh
./scripts/publish.sh --version 0.1.1 --crate-only
```

## 消费方升级

改版本号，然后重新拉取：

```sh
# Rust
cargo update -p danmaku-kit --precise 0.1.1

# 前端（包发布后）
npm install @danmaku-kit/ui@0.1.1
```

不需要修改 `Cargo.toml` 或 `package.json` 以外的任何内容。

## 镜像源同步

新发布的 crate 在镜像源上存在同步延迟。若 `cargo` 报 `no matching package named danmaku-kit found`，说明镜像尚未收录：

| 源 | 同步速度 |
| --- | --- |
| 官方 `index.crates.io` | 即时 |
| `rsproxy.cn` | 通常几分钟 |
| `mirrors.ustc.edu.cn` | 较慢，可能数小时 |

可以在项目级 `.cargo/config.toml` 临时切到同步更快的源，或等镜像更新。切换全局源前先确认不会影响其他项目。

## 本地联调

需要同时改公共库和客户端时，用 Cargo 的 `patch` 指向本地源码，避免发布中间版本。两个仓库放在同级目录，从客户端的 `src-tauri/` 运行：

```powershell
New-Item -ItemType Directory -Force 'target/local-core' | Out-Null
Copy-Item -LiteralPath 'Cargo.lock' -Destination 'target/local-core/Cargo.lock'
cargo check `
  --config "patch.'https://github.com/sfqy211/DanmakuKit.git'.danmaku-kit.path='../../DanmakuKit/crates/danmaku-kit'" `
  --config "resolver.lockfile-path='target/local-core/Cargo.lock'"
```

`patch` 的源地址要与 `Cargo.toml` 中声明的来源一致；若依赖已改为 crates.io 版本，patch 的键改为 `"https://index.crates.io/"`。

## 版本策略

API 尚未稳定，按以下约定递增：

- **patch**（`0.1.0` → `0.1.1`）：Bug 修复、新增可选字段、新增 feature
- **minor**（`0.1.0` → `0.2.0`）：新增模块、事件类型扩展、破坏性字段调整
- **major**：暂不使用，`1.0` 时再切换到语义化范围依赖

每次发布前确认两个消费方都能通过编译与测试。
