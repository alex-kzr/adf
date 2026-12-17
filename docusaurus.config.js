module.exports = {
  title: 'AI Development Factory',
  tagline: 'From a development task to a reviewed Git change',
  url: 'https://alex-kzr.github.io',
  baseUrl: '/adf/',
  trailingSlash: true,
  onBrokenLinks: 'throw',
  presets: [['classic', {
    docs: { routeBasePath: '/', sidebarPath: require.resolve('./sidebars.js') },
    blog: false,
    theme: { customCss: require.resolve('./theme.css') },
  }]],
  themeConfig: {
    navbar: { title: 'ADF', logo: { alt: '', src: 'mark.svg' }, items: [
      { to: '/', label: 'Guide', position: 'left', activeBaseRegex: '^/adf/$' },
      { to: '/repositories/', label: 'Repositories', position: 'right' },
      { href: 'https://github.com/alex-kzr/adf', label: 'GitHub', position: 'right' },
    ] },
    colorMode: { respectPrefersColorScheme: true },
  },
};
