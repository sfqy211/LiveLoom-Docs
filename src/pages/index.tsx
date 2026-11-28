import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './index.module.css';

const products = [
  {
    name: 'DeskRadio',
    chinese: '工位电台',
    path: 'deskradio/',
    tag: '单机弹幕软件',
    description:
      '把直播间收进桌面小窗：弹幕、直播音频、实时字幕与视频播放，全部留在本地。',
    action: '查看安装与使用',
  },
  {
    name: 'LiveLoom Web',
    chinese: '织幕',
    path: 'liveloom/',
    tag: '网页平台',
    description:
      '云端录制、多账号调度、场次检索与多模态分析。前端与后端正在重建。',
    action: '查看规划',
  },
  {
    name: 'LiveLoom Recorder',
    chinese: '织幕录制器',
    path: 'recorder/',
    tag: '录制节点',
    description:
      '跨平台常驻录制节点：全量采集弹幕与礼物，可选本地转写，自动上传云端。',
    action: '查看规划',
  },
  {
    name: 'DanmakuKit',
    chinese: '共享内核',
    path: 'danmaku-kit/',
    tag: '公共仓库',
    description:
      '协议解析、事件模型、React 弹幕组件与共享契约，四个项目共用一份实现。',
    action: '查看 API',
  },
];

export default function Home() {
  const baseUrl = useBaseUrl('/');

  return (
    <Layout
      title="LiveLoom Docs"
      description="DeskRadio、LiveLoom Web、LiveLoom Recorder 与 DanmakuKit 的统一文档。"
    >
      <header className={styles.hero}>
        <div className={styles.heroInner}>
          <p className={styles.kicker}>LIVELOOM ECOSYSTEM</p>
          <h1 className={styles.title}>
            把每一场直播，
            <br />
            织成可检索的记忆。
          </h1>
          <p className={styles.subtitle}>
            LiveLoom 生态的统一文档。单机弹幕软件、网页平台、录制节点与共享内核，
            在这里找到各自的安装、使用与开发说明。
          </p>
          <div className={styles.actions}>
            <Link className={styles.primaryAction} to={`${baseUrl}deskradio/`}>
              从 DeskRadio 开始
            </Link>
            <Link className={styles.secondaryAction} to={`${baseUrl}danmaku-kit/`}>
              浏览 DanmakuKit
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

        <section className={styles.flow}>
          <div>
            <p className={styles.kicker}>HOW IT FITS TOGETHER</p>
            <h2 className={styles.sectionTitle}>一个内核，四种形态</h2>
            <p className={styles.sectionText}>
              DeskRadio 负责单机观看与创作，LiveLoom Web 负责云端录制、检索与分析，
              LiveLoom Recorder 把分散的算力和带宽接进来，DanmakuKit 提供唯一的协议与渲染实现。
            </p>
          </div>
          <div className={styles.diagram} aria-label="LiveLoom 生态关系图">
            <div className={styles.diagramCore}>DanmakuKit</div>
            <div className={styles.diagramRow}>
              <span>DeskRadio</span>
              <span>LiveLoom Web</span>
              <span>Recorder</span>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
