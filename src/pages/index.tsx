import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './index.module.css';

const products = [
  {
    name: 'LiveLoom Web',
    chinese: '万象台',
    path: 'liveloom/',
    tag: '主产品 · 网页平台',
    description:
      '当前版本为 Vue 3 + .NET 10，负责录制、归档、检索与统计；React + Rust 重构进行中。',
    action: '查看当前实现',
  },
  {
    name: 'DeskRadio',
    chinese: '工位电台',
    path: 'deskradio/',
    tag: '客户端产品',
    description:
      '把直播间收进桌面小窗：弹幕、直播音频、实时字幕与视频播放，全部留在本地。',
    action: '查看安装与使用',
  },
  {
    name: 'DanmakuKit',
    chinese: '共享内核',
    path: 'danmaku-kit/',
    tag: '公共仓库',
    description:
      '协议解析、事件模型、React 弹幕组件与共享契约，三个项目共用一份实现。',
    action: '查看 API',
  },
];

export default function Home() {
  const baseUrl = useBaseUrl('/');

  return (
    <Layout
      title="LiveLoom Docs"
      description="LiveLoom（万象）品牌下 LiveLoom Web（万象台）、DeskRadio 与 DanmakuKit 的统一文档。"
    >
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.kicker}>LIVELOOM DOCS</p>
          <h1 className={styles.title}>
            把每一场直播，
            <br />
            织成可检索的记忆。
          </h1>
          <p className={styles.subtitle}>
            LiveLoom（万象）是一个品牌：LiveLoom Web（万象台）是主产品，DeskRadio 是客户端产品，
            DanmakuKit 是共享内核。这里集中维护三者的安装、使用与开发文档。
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryAction} to={`${baseUrl}liveloom/`}>
              从 LiveLoom Web 开始
            </Link>
            <Link className={styles.secondaryAction} to={`${baseUrl}deskradio/`}>
              查看 DeskRadio
            </Link>
          </div>
        </div>
        <div className={styles.loom} aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.grid}>
          {products.map((product) => (
            <Link
              key={product.name}
              className={styles.card}
              to={`${baseUrl}${product.path}`}
            >
              <div className={styles.cardTop}>
                <span className={styles.tag}>{product.tag}</span>
                <span className={styles.arrow}>→</span>
              </div>
              <h2 className={styles.cardTitle}>{product.name}</h2>
              <p className={styles.cardChinese}>{product.chinese}</p>
              <p className={styles.cardDescription}>{product.description}</p>
              <span className={styles.cardAction}>{product.action}</span>
            </Link>
          ))}
        </section>

        <section className={styles.showcase}>
          <div className={styles.showcaseHead}>
            <p className={styles.kicker}>INSIDE THE PRODUCT</p>
            <h2 className={styles.sectionTitle}>真实界面，先看一眼</h2>
            <p className={styles.sectionText}>
              截图来自开发版本：LiveLoom Web 的 Vue 站点、DeskRadio 的桌面弹幕窗，以及 DanmakuKit 渲染的弹幕消息。
              DeskRadio 部分截图为 0.4.x 版本，界面以当前版本为准。
            </p>
          </div>
          <div className={styles.showcaseGrid}>
            <figure className={styles.showcaseFigure}>
              <img
                src={`${baseUrl}media/deskradio/danmaku-panel.webp`}
                alt="DeskRadio 弹幕窗：醒目留言、礼物、舰长与普通弹幕"
                loading="lazy"
              />
              <figcaption>DeskRadio · 弹幕窗与消息列表</figcaption>
            </figure>
            <figure className={styles.showcaseFigure}>
              <img
                src={`${baseUrl}media/liveloom/song-history.webp`}
                alt="LiveLoom 当前 Vue 版本的点歌历史页：按场次筛选、搜索歌曲或点歌人"
                loading="lazy"
              />
              <figcaption>LiveLoom · 点歌历史（当前 Vue 版本）</figcaption>
            </figure>
            <figure className={styles.showcaseFigure}>
              <img
                src={`${baseUrl}media/danmaku-kit/message-render.webp`}
                alt="DanmakuKit 渲染的弹幕消息：粉丝牌、金额与用户名颜色"
                loading="lazy"
              />
              <figcaption>DanmakuKit · DanmakuMessageItem 渲染结果</figcaption>
            </figure>
          </div>
          <figure className={styles.showcaseWide}>
            <img
              src={`${baseUrl}media/deskradio/demo.gif`}
              alt="DeskRadio 直播间列表操作演示"
              loading="lazy"
            />
            <figcaption>DeskRadio · 直播间列表（开发版本演示）</figcaption>
          </figure>
        </section>

        <section className={styles.flow}>
          <div>
            <p className={styles.kicker}>HOW IT FITS TOGETHER</p>
            <h2 className={styles.sectionTitle}>一个内核，两个产品</h2>
            <p className={styles.sectionText}>
              DeskRadio 负责单机观看与创作，LiveLoom 负责云端录制、检索与分析，
              DanmakuKit 提供唯一的协议与渲染实现。LiveLoom Recorder 是 LiveLoom
              后续的跨平台录制节点。
            </p>
          </div>
          <div className={styles.diagram} aria-label="LiveLoom 生态关系图">
            <div className={styles.diagramCore}>DanmakuKit</div>
            <div className={styles.diagramRow}>
              <span>DeskRadio</span>
              <span>LiveLoom</span>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
