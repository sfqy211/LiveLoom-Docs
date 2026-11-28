---
title: DeskRadio
slug: /
sidebar_position: 0
description: DeskRadio（工位电台）桌面弹幕伴侣的安装、使用、架构与 API 文档。
---

DeskRadio（工位电台）是 LiveLoom 生态的单机弹幕软件。它把 B 站直播弹幕和视频音频放进桌面：弹幕窗可以透明、贴边收起、隐藏到托盘，也可以收成一行输入框；视频在后台播放，字幕和弹幕留在眼前。

## 从这里开始

| 文档 | 内容 |
| --- | --- |
| [快速开始](/deskradio/guide/quick-start/) | 下载安装、登录账号、进入直播间 |
| [安装与更新](/deskradio/guide/install/) | 平台安装包、共享核心准备、开发环境 |
| [功能总览](/deskradio/guide/features/) | 桌面与窗口、直播与消息、视频 |
| [常见问题](/deskradio/faq/) | 免费吗、支持哪些平台、匿名能不能用 |

## 主要能力

- **弹幕小窗**：置顶、贴边自动收起、仅输入框、鼠标透传、隐身，透明度与字号可调。
- **直播互动**：多账号、礼物 / 弹幕 / 活动三栏、表情、关键词与用户屏蔽、自动发送与自动点赞。
- **听视频**：收藏夹与稍后再看、字幕跟随、迷你播放条、独立视频弹幕窗。
- **本地优先**：账号、房间、设置与缓存保存在本地 SQLite；直播音频与实时字幕在本地处理。
- **AI 接入**：本地 MCP server 把应用能力暴露给外部 AI 客户端。

## 产品信息

- 源码与问题反馈：[GitHub · sfqy211/DeskRadio](https://github.com/sfqy211/DeskRadio)
- 下载：[最新版本](https://github.com/sfqy211/DeskRadio/releases/latest)
- 共享核心：[DanmakuKit](/danmaku-kit/)
- 许可证：AGPL-3.0
