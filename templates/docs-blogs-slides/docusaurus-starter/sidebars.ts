import type { SidebarsConfig } from '@docusaurus/types';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Guides',
      collapsed: false,
      items: ['guides/getting-started', 'guides/mdx-components'],
    },
  ],
};

export default sidebars;
