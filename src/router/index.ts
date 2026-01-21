import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../pages/HomePage.vue'
import AboutPage from '../pages/AboutPage.vue'
import ProductsPage from '../pages/ProductsPage.vue'
import CasesPage from '../pages/CasesPage.vue'
import TeamPage from '../pages/TeamPage.vue'
import ContactPage from '../pages/ContactPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage
    },
    {
      path: '/about',
      name: 'about',
      component: AboutPage
    },
    {
      path: '/products',
      name: 'products',
      component: ProductsPage
    },
    {
      path: '/cases',
      name: 'cases',
      component: CasesPage
    },
    {
      path: '/team',
      name: 'team',
      component: TeamPage
    },
    {
      path: '/contact',
      name: 'contact',
      component: ContactPage
    }
  ],
  scrollBehavior(to, from, savedPosition) {
    // 只有在路由导航时才滚动到顶部，页面刷新时保持默认行为
    if (savedPosition) {
      return savedPosition;
    } else if (from && from.fullPath !== to.fullPath) {
      return { top: 0 };
    }
    // 页面刷新时返回undefined，使用浏览器默认行为
    return undefined;
  }
})

export default router