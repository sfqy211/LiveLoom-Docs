---
title: Rust API
sidebar_position: 1
---

`danmaku-kit` 是不依赖 Tauri、数据库或网络运行时的共享 crate。HTTP/WebSocket 生命周期、凭据存储和事件广播由调用方承接。

## 事件模型

```rust
use danmaku_kit::{DanmakuEvent, Medal};

let event: DanmakuEvent = /* 解析结果 */;
println!("{} {} {}", event.room_id, event.username, event.content);
```

`DanmakuEvent` 保留客户端现有的 Serde 字段、事件名称与金额语义。消息时间统一为 Unix **秒**；`id` 在同一房间内用于列表 key 与去重。

## 时间与事件标识

跨端交互必须用同一套时间单位和消息 ID：

| 场景 | 单位 / 规则 | 入口 |
| --- | --- | --- |
| `DanmakuEvent::timestamp` | Unix **秒** | 解析器产出 |
| 录制覆盖、归档事件 | Unix **毫秒** | `timeline::to_unix_millis` |
| 覆盖区间 | 半开 `[start_ms, end_ms)` | `timeline::Interval` |
| 区间并集 | 排序后合并重叠与相邻 | `timeline::merge_intervals` |
| 缺口 | 观察窗口 − 覆盖并集 | `timeline::gaps_in_window` |
| 心跳证据 | 间隔 ≤ 65 秒才计入覆盖 | `timeline::CoverageTracker` |
| 消息 ID | 原生 ID 优先，否则指纹 | `identity::message_id` |
| 去重 | 同 ID 同内容丢弃、不同内容冲突 | `identity::DedupWindow` |

`to_unix_millis` 按数量级识别秒 / 毫秒 / 微秒 / 纳秒，超出 2009–9999 年范围返回 `None`。指纹 schema 为 `danmaku-v1`，参与字段或顺序变化时必须升版本。

## 协议解析

- `protocol::{PacketHeader, ParsedPacket}`、`HEADER_SIZE`、`OP_*`：Bilibili 二进制包头与解包结果。
- `protocol::{auth_packet, heartbeat_packet, make_packet, decode_packets}`：封包、解包与 Brotli / Zlib 压缩载荷。
- `protocol::{parse_danmaku_command, parse_danmaku_events}`：命令转事件；`SEND_GIFT_V2` 可产生多件礼物。
- `protocol::parse_live_status`：调用方完成房间筛选后构造开播 / 下播系统事件。

`events` 模块覆盖 33 种事件，含开放平台与 V2 protobuf 变体；完整列表与字段见 [事件类型](/danmaku-kit/protocol/)。

## 直播流与关键帧

```rust
use danmaku_kit::live::{
    parse_room_play_info, parse_room_keyframe, room_play_info_params,
};

let params = room_play_info_params(123, true);
let stream = parse_room_play_info(&response)?;
let keyframe = parse_room_keyframe(&room_info)?;
```

- `room_play_info_params` 构造 `getRoomPlayInfo` 查询参数；`only_audio` 用于纯音频。
- `parse_room_play_info` 解析 `playurl_info` 并拼出完整 CDN URL。
- `parse_room_keyframe` 解析房间关键帧与开播状态。
- `keyframe_captured_at` 从关键帧文件名还原北京时间生成时刻。

## 其他模块

| 模块 | 内容 |
| --- | --- |
| `timeline` | 时间归一化、覆盖区间、缺口计算 |
| `identity` | 消息 ID、指纹、去重窗口 |
| `models` | B 站接口响应模型 |
| `live_context` | 直播间滚动上下文缓冲 |
| `emoticon` | 表情元信息与纯表情判定 |
| `flv_demux` | FLV 解封装取 AAC 帧 |
| `bili` | 凭据、WBI、buvid、API 客户端、心跳、主机探测（feature 门控） |
| `bili::login` | TV 扫码登录、状态轮询与授权刷新（feature `bili-api`） |
| `stream_proxy` | 本地 HTTP 流代理（feature `stream-proxy`） |
| `reference` | 上游 LAPLACE Chat SDK 事件字典查询 |

## 构建与测试

```sh
cargo check --workspace --locked
cargo build --workspace --locked
cargo test --workspace --locked
# 可选能力需要显式启用 feature
cargo check -p danmaku-kit --features full
cargo test -p danmaku-kit --features full
```

## 登录

`bili::login`（feature `bili-api`）提供 B 站 TV 扫码登录，供客户端、Recorder 与服务端共用：

```rust
use danmaku_kit::bili::login::{poll_tv_qr, request_tv_qr, QrPollResult};

let qr = request_tv_qr("Mozilla/5.0 MyApp/1.0").await?;   // qr.url 渲染成二维码
loop {
    match poll_tv_qr("Mozilla/5.0 MyApp/1.0", &qr.auth_code).await? {
        QrPollResult::Pending { .. } | QrPollResult::Scanned { .. } => { /* 继续轮询 */ }
        QrPollResult::Expired { .. } => break,                 // 重新申请
        QrPollResult::Success(success) => {
            // success.cookie / credential / access_token / uid / username
            break;
        }
    }
}
```

- 函数只处理协议，不碰持久化；Cookie、token 由调用方自行保存。
- HTTP 客户端由内核创建，调用方只传 `user_agent`，避免两边 `reqwest` 版本不兼容。
- `refresh_access_token` 用 refresh_token 续期，同样由内核发请求。

## 约束

- 不引入 Tauri、数据库或全局状态。
- 新增字段必须保持 Serde 兼容；事件时间单位变更需要同步两个消费方。
- 解析行为以现有测试样本为准，新增样本放入 `crates/danmaku-kit/tests/`。
