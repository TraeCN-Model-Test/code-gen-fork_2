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
        <!-- 主题切换按钮 -->
        <v-btn
          icon
          color="onSurface"
          @click="toggleTheme"
          class="theme-toggle"
          size="small"
        >
          <v-icon v-if="isDarkTheme">mdi-moon</v-icon>
          <v-icon v-else>mdi-sunny</v-icon>
        </v-btn>
      </v-toolbar-items>
    </v-container>


  </v-app-bar>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue';
import { useTheme } from 'vuetify';

const scrolled = ref(false);
const theme = useTheme();
const isDarkTheme = ref(theme.current.value === 'dark');

const navItems = [
  { path: '/', label: '首页' },
  { path: '/about', label: '关于我们' },
  { path: '/products', label: '产品服务' },
  { path: '/cases', label: '案例展示' },
  { path: '/team', label: '团队介绍' },
  { path: '/contact', label: '联系方式' }
];

const toggleTheme = () => {
  const newTheme = isDarkTheme.value ? 'light' : 'dark';
  theme.global.name.value = newTheme;
  isDarkTheme.value = !isDarkTheme.value;
  
  // 更新HTML根元素的类，用于CSS变量切换
  if (isDarkTheme.value) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
  
  // 保存主题偏好到localStorage
  localStorage.setItem('theme', newTheme);
};

const handleScroll = () => {
  scrolled.value = window.scrollY > 10;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  
  // 从localStorage加载主题偏好
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme) {
    theme.global.name.value = savedTheme;
    isDarkTheme.value = savedTheme === 'dark';
    if (isDarkTheme.value) {
      document.documentElement.classList.add('dark');
    }
  }
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

// 监听主题变化
watch(() => theme.current.value, (newTheme) => {
  isDarkTheme.value = newTheme === 'dark';
  if (isDarkTheme.value) {
    document.documentElement.classList.add('dark');
  } else {
    document.documentElement.classList.remove('dark');
  }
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
  
  :deep(.dark &.scrolled) {
    border-bottom-color: rgba(255, 255, 255, 0.1);
    background-color: rgba(30, 30, 30, 0.98);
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

.theme-toggle {
  &:hover {
    background-color: rgba(0, 0, 0, 0.08) !important;
    
    :deep(.dark &) {
      background-color: rgba(255, 255, 255, 0.1) !important;
    }
  }
}

.font-medium {
  font-weight: 500;
}
</style>