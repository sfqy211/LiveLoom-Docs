---
title: LiveLoom Recorder（万象录制器）
sidebar_position: 11
---

# LiveLoom Recorder（万象录制器）

LiveLoom（万象）的 B 站直播文本采集节点：连接直播间，把弹幕、礼物、醒目留言等事件按
B 站下发的时间戳记录到本地 SQLite，再上传到 [LiveLoom Web](/liveloom/) 归档服务。

- 仓库：[sfqy211/LiveLoom-Recorder](https://github.com/sfqy211/LiveLoom-Recorder)
- 上传协议：[`liveloom-contract`](https://crates.io/crates/liveloom-contract)
- 事件模型：[DanmakuKit](/danmaku-kit/) 的 `DanmakuEvent`

## 为什么是独立仓库

Recorder 与 LiveLoom Web 是两个独立仓库，因为两者的发布节奏和交付对象完全不同：

| | LiveLoom Web | LiveLoom Recorder |
| --- | --- | --- |
| 部署对象 | 你自己的服务器 | 用户自己的机器或节点 |
| 发布方式 | 推送即自动部署 | 打 tag 生成可下载产物 |
| 升级节奏 | 随时可发 | 跟随 B 站协议变化 |
| 受众 | 运维 / 管理员 | 终端用户 |

放在同一仓库时，两套 CI 需要靠 `paths` 过滤区分，同一份 `Cargo.lock` 也会让依赖升级互相牵制。

```text
┌──────────────────────┐
│ LiveLoom Recorder    │  连 B 站 → 本地 SQLite
│ （独立仓库 / 容器）   │
└──────────┬───────────┘
           │ POST /api/v1/batches（Unix socket 或 HTTPS）
           ↓
┌──────────────────────┐
│ LiveLoom Web         │  PostgreSQL → 静态归档 JSON
│ API + 静态站         │
└──────────┬───────────┘
           │ 只读 JSON
           ↓
        访客
```

Recorder 与 Web 只通过 `liveloom-contract` 定义的批次契约耦合，不共享代码。

## 录制需要 B 站账号

匿名连接会被 B 站降级：弹幕缺 `uid`、用户名打码成 `0***`、部分事件不带时间戳。这会让跨节点
去重的 `id` 失去唯一性，因此登录是硬性要求——未配置凭据时直接拒绝启动。

### 扫码登录

```sh
liveloom-recorder --state ./data login
```

终端打印二维码，同时在 `<state>/login-qr.png` 存一份图片。用哔哩哔哩 App 扫码确认后，
Cookie 写入 `<state>/bili-cookie.txt`。

多账号用不同的 `--state` 或 `--out`：

```sh
liveloom-recorder --state ./node-a login --out ./node-a/cookie.txt
liveloom-recorder --state ./node-b login --out ./node-b/cookie.txt
```

### 使用已有 Cookie

```sh
export LIVELOOM_BILI_COOKIE="SESSDATA=...; bili_jct=...; DedeUserID=..."
```

或：

```sh
liveloom-recorder --bili-cookie-file ./cookie.txt --state ./data capture --room 527206
```

至少需要 `SESSDATA` 和 `bili_jct`。启动时用 nav 接口校验登录态，无效则退出。

## 录制与上传

```sh
liveloom-recorder --state ./data --bili-cookie-file ./cookie.txt \
  capture --room 527206 --socket /run/liveloom/ingest.sock
```

| 上传参数 | 用途 |
| --- | --- |
| `--socket <path>` | 与本机 API 共享的 Unix socket（容器部署推荐） |
| `--server <url>` | HTTPS 服务地址；回环地址允许 HTTP |

节点令牌通过 `LIVELOOM_NODE_TOKEN` 提供，由 LiveLoom Web 管理员签发。

## 其他命令

```sh
# 采集与上传状态（JSON）
liveloom-recorder --state ./data status

# 补传本地待传批次
LIVELOOM_NODE_TOKEN=... liveloom-recorder --state ./data flush --socket /run/liveloom/ingest.sock

# 用录好的原始命令回放，验证解析与批次生成（不连 B 站）
liveloom-recorder --state ./data replay --input ./tests/fixtures/room.jsonl
```

## 归档收录范围

多节点录制同一场时，`id` 是云端去重主键、`timestamp` 是共享时间轴，两者都必须由 B 站字段决定。
Recorder 只收录 `danmaku`、`gift`、`entry`、`superChat`、`guard`、`like`。

开播标记、房间统计等事件的 `id` 或时间依赖本机时钟（`subsec_nanos`、`Uuid::new_v4()`、
`system_unix_now()`），两个节点会得到不同值，因此不进归档。这让「同一场直播由不同节点录制」
能可靠合并，代价是页面时间线不展示开播 / 下播标记。

## 数据完整性

- **先去重再合并**：弹幕 `id` 取 B 站 `extra.id_str`（dmid），跨节点天然一致。
- **不记录覆盖区间**：连接时段来自各节点本机时钟，无法对齐；归档只保留「场次 ID + 官方时间」。
- **先落盘再上传**：网络中断时数据留在本地 SQLite，恢复后自动补传；上传成功的批次也保留在本地。

## 后续规划

- 本地 Web 控制台：浏览器里扫码登录、查看采集状态与日志，替代纯命令行操作。
- 多房间并发录制、可选本地 ASR。

## 相关页面

- [LiveLoom Web](/liveloom/)：归档服务、节点凭据与接口
- [DanmakuKit](/danmaku-kit/)：共享协议、事件模型与 React 渲染
- [DeskRadio](/deskradio/)：单机弹幕客户端，复用同一套内核
