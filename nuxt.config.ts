// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from "@tailwindcss/vite";

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()]
  },

  modules: [
    '@pinia/nuxt',
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/scripts',
    '@nuxt/image',
    '@nuxt/icon',
    '@nuxt/fonts',
    ['@nuxtjs/sitemap', {
      hostname: 'https://example.com', // TODO: Replace with your actual hostname
      dynamicUrlsApi: '/api/_sitemap-urls',
    }]
  ],

  app: {
    head: {
      title: 'Nuxt 3 + Pinia + Tailwind CSS',
      meta: [
        { name: 'description', content: 'Nuxt 3 + Pinia + Tailwind CSS' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'charset', content: 'utf-8' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Roboto:wght@400;700&display=swap' },
      ],
      script: [
        { src: 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0-beta3/js/all.min.js', async: true, defer: true },
      ],
    }
  },
})

