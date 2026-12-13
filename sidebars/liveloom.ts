import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  liveloom: [
    {
      type: 'category',
      label: '概览',
      items: ['index', 'changelog'],
    },
    {
      type: 'category',
      label: '当前实现',
      items: ['architecture', 'recording', 'data', 'api', 'admin', 'recorder'],
    },
    {
      type: 'category',
      label: '部署与运维',
      items: ['deployment', 'distributed-ingest'],
    },
    {
      type: 'category',
      label: '新一代实现',
      items: ['rust-archive'],
    },
    {
      type: 'category',
      label: '历史与重构',
      items: ['refactor'],
    },
  ],
};

export default sidebars;
