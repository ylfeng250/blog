import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "六奇的博客",
  description: "六奇的博客",
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: '关于我', link: '/about' },
      { text: '博客', link: '/blog' }
    ],

    sidebar: [
      {
        text: '博客',
        items: [
          { text: '关于我', link: '/about' },
          { text: '博客', link: '/blog' }
        ]
      }
    ],
  }
})
