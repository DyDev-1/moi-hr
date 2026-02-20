  // nuxt.config.ts
  export default defineNuxtConfig({
    ssr: false,
    build: {
      analyze: true
    },
    alias: {
      '@assets': '/<rootDir>/assets'
    },
    modules: [
      '@ant-design-vue/nuxt',
      '@pinia/nuxt'
    ],  
    plugins: ['~/plugins/pdfmake.js'],
    css: [
      '@/assets/css/main.scss',
    ],
    routeRules: {
      '/': { redirect: '/login' },
  }
  
  })
