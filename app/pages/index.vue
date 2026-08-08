<script setup>
const avatar = 'images/avatar.png'

const featuredGames = [
  {
    title: 'Palworld',
    image: '/games/palworld.jpg',
    description: 'Adventure, exploration, and base building.'
  },
  {
    title: 'Uma Musume',
    image: '/games/umamusume.jpg',
    description: 'Training champions and racing to victory.'
  },
  {
    title: 'Toram Online',
    image: '/games/toram.jpg',
    description: 'MMORPG adventures and character builds.'
  },
  {
    title: 'Minecraft',
    image: '/games/minecraft.jpg',
    description: 'Creative builds and modded gameplay.'
  }
]

const latestVideos = [
  {
    title: 'No Videos',
    image: '/videos/video1.jpg',
    description: 'Wait for an update.'
  },
  {
    title: 'No Videos',
    image: '/videos/video2.jpg',
    description: 'Wait for an update.'
  },
  {
    title: 'No Videos',
    image: '/videos/video3.jpg',
    description: 'Wait for an update.'
  }
]
</script>

<template>
  <!-- Hero -->
  <v-container
    fluid
    class="hero d-flex flex-column justify-center align-center text-center"
  >
    <v-avatar
      size="180"
      class="mb-6"
    >
      <v-img
        :src="avatar"
        alt="Kanato Hoshine"
      />
    </v-avatar>

    <h1 class="text-h2 font-weight-bold glow mb-4">
      Kanato Hoshine
    </h1>

    <p class="text-h6 subtitle mb-8">
      Gamer • Content Creator • Anime Enthusiast
    </p>

    <div class="d-flex ga-4 flex-wrap justify-center">
      <v-btn
        size="large"
        color="red-darken-2"
        href="https://www.youtube.com/@hoshinekanato"
        target="_blank"
      >
        YouTube
      </v-btn>

      <v-btn
        size="large"
        variant="outlined"
        href="https://x.com/hoshinekanato"
        target="_blank"
      >
        X / Twitter
      </v-btn>
    </div>

    <div class="mt-10 scroll-indicator">
      ↓ Scroll Down
    </div>
  </v-container>

  <!-- Featured Games -->
  <v-container class="games-section py-16">
    <h2 class="text-h4 text-center mb-8 section-title">
      Featured Games
    </h2>

    <v-row>
      <v-col
        v-for="game in featuredGames"
        :key="game.title"
        cols="12"
        sm="6"
        md="3"
      >
        <v-card class="game-card h-100">
          <v-img
            :src="game.image"
            height="200"
            cover
          />

          <v-card-title>
            {{ game.title }}
          </v-card-title>

          <v-card-text>
            {{ game.description }}
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>

  <!-- Latest Videos -->
  <v-container class="pb-16">
    <h2 class="text-h4 text-center mb-8 section-title">
      Latest Videos
    </h2>

    <v-row>
      <v-col
        v-for="video in latestVideos"
        :key="video.image"
        cols="12"
        md="4"
      >
        <v-card>
          <v-img
            :src="video.image"
            height="220"
            cover
          />

          <v-card-title>
            {{ video.title }}
          </v-card-title>

          <v-card-text>
            {{ video.description }}
          </v-card-text>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>