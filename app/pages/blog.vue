<template>
  <v-container fluid class="page-bg">
    <v-container class="py-16">

      <div class="text-center mb-12">
        <h1 class="section-title text-h2 mb-4 glow">
          Blog & Updates
        </h1>

        <p
          class="subtitle text-h6 mx-auto"
          style="max-width: 700px;"
        >
          News, updates, and milestones from Kanato Hoshine.
        </p>
      </div>

      <v-row>
        <v-col
          v-for="post in posts"
          :key="post.id"
          cols="12"
        >
          <v-card class="pa-6">
            <div class="d-flex justify-space-between flex-wrap mb-3">
              <h2 class="text-h5">
                {{ post.title }}
              </h2>

              <span class="subtitle">
                {{ post.date }}
              </span>
            </div>

            <p class="mb-4">
              {{ post.description }}
            </p>

            <v-chip
              color="red"
              variant="outlined"
            >
              {{ post.category }}
            </v-chip>
          </v-card>
        </v-col>
      </v-row>

    </v-container>
  </v-container>
</template>

<script>
export default {
  name: 'BlogPage',

  data () {
    return {
      posts: [
        {
          id: 1,
          title: 'Website Launch',
          date: 'August 2026',
          category: 'Website',
          description:
            'The official Kanato Hoshine website is now live.'
        },
        {
          id: 2,
          title: 'New Palworld Adventure',
          date: 'August 2026',
          category: 'Gaming',
          description:
            'Started a new Palworld journey and uploaded the first episode.'
        },
        {
          id: 3,
          title: 'Future Streaming Plans',
          date: 'Coming Soon',
          category: 'Streaming',
          description:
            'Preparing future streams and community activities.'
        }
      ]
    }
  }
}
</script>