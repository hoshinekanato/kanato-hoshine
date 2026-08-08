````vue
<template>
  <v-container fluid class="page-bg">
    <v-container class="py-16">

      <!-- Header -->
      <div class="text-center mb-12">
        <h1 class="section-title text-h2 mb-4 glow">
          Gallery
        </h1>

        <p
          class="subtitle text-h6 mx-auto"
          style="max-width: 700px;"
        >
          Screenshots, videos, memorable moments, and highlights.
        </p>
      </div>

      <!-- Media Grid -->
      <v-row>
        <v-col
          v-for="item in media"
          :key="item.file"
          cols="12"
          md="6"
        >
          <v-card class="pa-4 gallery-card">

            <!-- IMAGE -->
            <v-img
              v-if="item.type === 'image'"
              :src="`/gallery/${item.file}`"
              height="350"
              cover
              class="rounded-lg"
            />

            <!-- VIDEO -->
            <video
              v-else
              controls
              preload="metadata"
              class="gallery-video"
            >
              <source
                :src="`/gallery/${item.file}`"
                type="video/mp4"
              >
              Your browser does not support video playback.
            </video>

            <!-- INFO -->
            <div class="mt-4">
              <h2 class="text-h5 mb-2">
                {{ item.title }}
              </h2>

              <p class="subtitle">
                {{ item.description }}
              </p>
            </div>

          </v-card>
        </v-col>
      </v-row>

    </v-container>
  </v-container>
</template>

<script>
export default {
  name: 'GalleryPage',

  data () {
    return {
      media: [
        {
          type: 'image',
          file: 'gallery1.jpg',
          title: 'Palworld Adventure',
          description: 'Exploring new areas and collecting Pals.'
        },

        {
          type: 'video',
          file: 'clip1.mp4',
          title: 'Epic Boss Fight',
          description: 'One of my favorite gaming moments.'
        },

        {
          type: 'image',
          file: 'gallery2.jpg',
          title: 'Toram Online',
          description: 'Guild activities and adventures.'
        },

        {
          type: 'video',
          file: 'clip2.mp4',
          title: 'Funny Stream Moment',
          description: 'A memorable livestream highlight.'
        }
      ]
    }
  }
}
</script>

<style scoped>
.page-bg {
  min-height: 100vh;
  background: radial-gradient(circle at top, rgba(79, 70, 229, 0.12), transparent 25%),
              linear-gradient(180deg, #090b16 0%, #111827 100%);
}

.gallery-card {
  background: rgba(16, 24, 39, 0.95);
  border: 1px solid rgba(148, 163, 184, 0.12);
  box-shadow: 0 20px 40px rgba(15, 23, 42, 0.35);
}

.gallery-video {
  width: 100%;
  max-height: 350px;
  border-radius: 0.75rem;
  background: #000;
}
</style>
````