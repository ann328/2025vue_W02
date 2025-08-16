import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/viewsW01',
      component: () => import('../views/vueW01.vue'),
    },
    {
      path: '/viewsW02',
      component: () => import('../views/vueW02.vue'),
    },
  ],
})

export default router
