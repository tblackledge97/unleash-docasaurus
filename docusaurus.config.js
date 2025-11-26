// docasaurus-docs/docusaurus.config.js
// @ts-check
const config = {
  title: 'Unleash Docs',
  tagline: 'Documentation for Unleash',
  url: 'https://unleash-live.com', // Change to your site URL
  baseUrl: '/',
  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',
  favicon: 'img/favicon.ico',
  organizationName: 'your-org', // GitHub org/user
  projectName: 'unleash-docs',  // Repo name
  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          routeBasePath: '/', // Make docs accessible at site root
          editUrl: undefined,
        },
        theme: {
          customCss: require.resolve('./src/css/custom.css'), // optional
        },
      },
    ],
  ],
  plugins: ['@cmfcmf/docusaurus-search-local'],
};

module.exports = config;
