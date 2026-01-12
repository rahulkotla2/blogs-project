// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  future: {
    compatibilityVersion: 5,
  },
  devtools: { enabled: true },
  modules: [
    "@nuxtjs/tailwindcss",
    "@nuxtjs/color-mode",
    '@nuxtjs/sitemap',
    "@nuxt/content",
  ],
  site: {
    url: "http://localhost:3000",
    name: "Rahul Kotla - Blogs Website",
  },
  app: {
    pageTransition: { name: "page", mode: "out-in" },
  },
  content: {
    build: {
      markdown: {
        highlight: {
          langs: ["js", "javascript", "ts", "vue"],
          theme: {
            default: "github-light",
            dark: "github-dark",
          },
        },
      },
    },
  },
  router: {
    options: {
      scrollBehaviorType: "smooth",
    },
  },
  colorMode: {
    classSuffix: "",
  },
});
