export default defineNuxtConfig({
  compatibilityDate: '2026-08-07',

  css: [
    '~/assets/main.css'
  ],

  modules: [
    'vuetify-nuxt-module'
  ],

  vuetify: {
    moduleOptions: {
      /* Vuetify options here */
    },
    vuetifyOptions: {
      /* Vuetify framework options here */
    }
  }
})