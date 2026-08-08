<script setup>
import { ref } from 'vue'

const drawer = ref(false)
</script>

<template>
  <v-app>

    <!-- Navigation -->
<v-app-bar
  elevation="0"
  color="transparent"
>
  <v-app-bar-nav-icon
    class="d-md-none"
    @click="drawer = !drawer"
  />

  <v-app-bar-title class="app-title">
    Hoshine Kanato
  </v-app-bar-title>

  <v-spacer />

  <div class="d-none d-md-flex ga-2">
    <v-btn to="/" variant="text" class="nav-link">Home</v-btn>
    <v-btn to="/about" variant="text" class="nav-link">About</v-btn>
    <v-btn to="/blog" variant="text" class="nav-link">Blog</v-btn>
    <v-btn to="/gallery" variant="text" class="nav-link">Gallery</v-btn>
  </div>
</v-app-bar>

<!-- Mobile Drawer -->
<v-navigation-drawer
  v-model="drawer"
  temporary
>
  <v-list nav>
    <v-list-item to="/" title="Home" />
    <v-list-item to="/about" title="About" />
    <v-list-item to="/blog" title="Blog" />
    <v-list-item to="/gallery" title="Gallery" />
  </v-list>
</v-navigation-drawer>

<!-- Page Content -->
<v-main>
  <NuxtPage />
</v-main>

<!-- Footer -->
<v-footer
  class="justify-center py-6 footer-text"
>
  © 2026 Hoshine Kanato
</v-footer>

  </v-app>
</template>