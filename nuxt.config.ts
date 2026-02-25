export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  devtools: { enabled: true },

  build: {
    transpile: ['vuetify'],
  },

  modules: ['vuetify-nuxt-module'],

  vuetify: {
    moduleOptions: {
      locales: {
        ar: 'vuetify/lib/locale/ar.mjs',
      },
    },

    vuetifyOptions: {
      ssr: true,

      theme: {
        defaultTheme: 'light',
      },

      locale: {
        locale: 'ar',
        fallback: 'en',
      },

      rtl: true,
    },
  },
})