export default defineNuxtConfig({
  compatibilityDate: '2026-08-07',

  css: [
    '~/assets/main.css'
  ],

  modules: [
    'vuetify-nuxt-module'
  ],

  app: {
    head: {
      title: 'Kanato Hoshine',

      meta: [
        {
          name: 'description',
          content: 'Official website of Kanato Hoshine - Gamer, Content Creator, and Anime Enthusiast.'
        },
        {
          name: 'theme-color',
          content: '#dc2626'
        }
      ],

      link: [
        {
          rel: 'icon',
          type: 'image/png',
          href: '/favicon.png'
        },
        {
          rel: 'apple-touch-icon',
          href: '/apple-touch-icon.png'
        }
      ]
    }
  },

  vuetify: {
    moduleOptions: {
      /* Vuetify module options */
    },

    vuetifyOptions: {
      theme: {
        defaultTheme: 'dark'
      }
    }
  }
})