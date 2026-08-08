```vue
<template>
  <v-container fluid class="page-bg">
    <v-container class="py-16">

      <!-- Header -->
      <div class="text-center mb-12">
        <h1 class="section-title text-h2 mb-4 glow">
          About Kanato
        </h1>

        <p
          class="subtitle text-h6 mx-auto"
          style="max-width: 700px;"
        >
          Gamer • Content Creator • Anime Enthusiast
        </p>
      </div>

      <!-- About Cards -->
      <v-row>
        <v-col cols="12">
          <v-card class="pa-6">
            <h2 class="text-h5 mb-4">
              Who Am I?
            </h2>

            <p>
              Hey, I'm Kanato Hoshine. I'm a gamer and content creator who
              enjoys exploring different worlds, overcoming challenges, and
              sharing memorable moments through videos and livestreams.
            </p>
          </v-card>
        </v-col>

        <v-col cols="12">
          <v-card class="pa-6">
            <h2 class="text-h5 mb-4">
              What I Do
            </h2>

            <p>
              I create gaming content, record gameplay highlights, stream live
              adventures, and share experiences from a variety of games and
              communities.
            </p>
          </v-card>
        </v-col>

        <v-col cols="12">
          <v-card class="pa-6">
            <h2 class="text-h5 mb-4">
              Favorite Games
            </h2>

            <p>
              Palworld, Uma Musume, Toram Online, and many other RPG,
              MMO, racing, and adventure games.
            </p>
          </v-card>
        </v-col>

        <v-col cols="12">
          <v-card class="pa-6">
            <h2 class="text-h5 mb-4">
              Interests
            </h2>

            <p>
              Anime, VTubers, gaming communities, content creation,
              streaming, music, and creative storytelling.
            </p>
          </v-card>
        </v-col>

        <v-col cols="12">
          <v-card class="pa-6">
            <h2 class="text-h5 mb-4">
              Goal
            </h2>

            <p>
              My goal is to build a welcoming community where people can relax,
              enjoy games together, and share memorable experiences.
            </p>
          </v-card>
        </v-col>
      </v-row>

    </v-container>
  </v-container>
</template>

<script>
export default {
  name: 'AboutPage'
}
</script>

<style scoped>
.page-bg {
  min-height: 100vh;
  background: radial-gradient(circle at top, rgba(79, 70, 229, 0.12), transparent 25%),
              linear-gradient(180deg, #090b16 0%, #111827 100%);
}
</style>
```