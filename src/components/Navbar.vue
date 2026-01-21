<template>
  <v-app-bar
    color="surface"
    flat
    elevation="1"
    fixed
    app
    :scrolled="scrolled"
    class="navbar"
    height="64"
    density="compact"
  >
    <v-container fluid>
      <v-toolbar-title>
        <router-link to="/" class="navbar-logo">
          <span class="logo-text">VueShowcase</span>
        </router-link>
      </v-toolbar-title>

      <!-- Desktop Navigation -->
      <v-spacer></v-spacer>
      <v-toolbar-items class="hidden-sm-and-down">
        <v-btn
          v-for="item in navItems"
          :key="item.path"
          :to="item.path"
          text
          color="onSurface"
          active-class="active"
          router
          :class="{ 'text-primary font-medium': $route.path === item.path }"
          rounded="sm"
          size="small"
        >
          {{ item.label }}
        </v-btn>
      </v-toolbar-items>
    </v-container>


  </v-app-bar>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';

const scrolled = ref(false);

const navItems = [
  { path: '/', label: '首页' },
  { path: '/about', label: '关于我们' },
  { path: '/products', label: '产品服务' },
  { path: '/cases', label: '案例展示' },
  { path: '/team', label: '团队介绍' },
  { path: '/contact', label: '联系方式' }
];

const handleScroll = () => {
  scrolled.value = window.scrollY > 10;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});
</script>

<style lang="scss" scoped>
.navbar {
  backdrop-filter: blur(10px);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border-bottom: 1px solid transparent;
  
  &.scrolled {
    border-bottom-color: rgba(0, 0, 0, 0.1);
    background-color: rgba(255, 255, 255, 0.98);
  }
}

.navbar-logo {
  display: flex;
  align-items: center;
  font-size: 18px;
  font-weight: 700;
  text-decoration: none;
  transition: all 0.3s ease;
  
  .logo-text {
    color: var(--color-text-primary);
    background: linear-gradient(135deg, #1976D2 0%, #42A5F5 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  &:hover {
    transform: translateY(-1px);
  }
}

.v-btn {
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  border-radius: 6px !important;
  margin: 0 4px;
  
  &:hover {
    background-color: rgba(25, 118, 210, 0.08);
    color: #1976D2;
    transform: translateY(-1px);
  }
  
  &.active {
    font-weight: 600;
  }
}

.font-medium {
  font-weight: 500;
}
</style>