---
title: LiveLoom Recorder
slug: /
sidebar_position: 0
---

# LiveLoom Recorder

LiveLoom Recorder（织幕录制器）是 LiveLoom 的跨平台录制节点：常驻后台，录制直播间的弹幕、礼物、SC、进场、点赞与音频，可选在本地配置 ASR 做转写，再把结果上传云端。

## 计划中的能力

- Windows 与 Linux，单二进制、无桌面壳
- 本地网页控制台：概览、房间、配置、日志、配对
- 多房间并发录制与断网缓冲
- 可选本地 ASR：会后批量转写或准实时字幕
- 云端配对、任务租约、批量上传与幂等去重

## 当前状态

录制器仓库尚未建立。它会复用 [DanmakuKit](/danmaku-kit/) 的协议与事件模型，并与 [LiveLoom Web](/liveloom/) 共享摄入契约。

本页会随实现进展补齐安装、配对、角色配置与故障排查。
