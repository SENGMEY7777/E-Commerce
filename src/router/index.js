import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import CardViewProduct from '@/views/CardViewProduct.vue'
import ViewDetailProduct from '@/components/layout/ViewDetailProduct.vue'


const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/product/:id',
      name: 'cardProduct',
      component: CardViewProduct,
    },
    {
      path: '/viewProduct/:id',
      name: 'viewProduct',
      component: ViewDetailProduct,
    },
    
    
  ],
})

export default router
