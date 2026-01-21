<template>
  <v-app>
    <Navbar />
    <main class="main-content">
      <router-view />
    </main>
  </v-app>
</template>

<script setup lang="ts">
import Navbar from './components/Navbar.vue';
</script>

<style lang="scss">
.main-content {
  margin-top: 64px; // 与导航栏高度一致，避免内容被遮挡
}
</style>