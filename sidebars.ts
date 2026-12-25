import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/**
 * Creating a sidebar enables you to:
 - create an ordered group of docs
 - render a sidebar for each doc of that group
 - provide next/previous navigation

 The sidebars can be generated from the filesystem, or explicitly defined here.

 Create as many sidebars as you want.
 */
const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: '理解編',
      collapsed: false,
      items: [
        'code-review',
        'ai-code-review',
        'coderabbit',
        'github-flow-pr',
      ],
    },
    {
      type: 'category',
      label: '実践編',
      collapsed: false,
      items: [
        'application-overview',
        'environment-setup',
        {
          type: 'category',
          label: 'PRレビュー',
          collapsed: false,
          items: [
            'coderabbit-setup',
            'ogp-implementation',
            'create-pull-request',
            'experience-coderabbit-review',
          ],
        },
        {
          type: 'category',
          label: 'IDEレビュー',
          collapsed: false,
          items: [
            'vscode-extension-setup',
            'auth-implementation',
            'experience-ide-review',
          ],
        },
        {
          type: 'category',
          label: 'CLIレビュー',
          collapsed: false,
          items: [
            {
              type: 'category',
              label: 'CLIをインストールする',
              link: {type: 'doc', id: 'cli-installation'},
              collapsed: true,
              items: [
                'cli-installation/antigravity',
                'cli-installation/chatgpt-desktop',
                'cli-installation/claude-desktop',
                'cli-installation/grok-build',
                'cli-installation/orca',
                'cli-installation/t3-code',
                'cli-installation/other-agents',
              ],
            },
            'folder-implementation',
            'experience-cli-review',
          ],
        },
      ],
    },
    {
      type: 'category',
      label: '振り返り編',
      collapsed: false,
      items: [
        'good-review',
      ],
    },
  ],
};

export default sidebars;
