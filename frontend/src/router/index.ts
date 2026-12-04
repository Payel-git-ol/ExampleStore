import { createRouter, createWebHistory } from 'vue-router'
import Home from '../pages/Home.vue'
import Products from '../pages/Products.vue'
import ProductDetail from '../pages/ProductDetail.vue'
import Category from '../pages/Category.vue'
import Search from '../pages/Search.vue'
import Cart from '../pages/Cart.vue'

const routes = [
  { path: '/', name: 'home', component: Home },
  { path: '/products', name: 'products', component: Products },
  { path: '/products/:slug', name: 'product', component: ProductDetail },
  { path: '/categories/:slug', name: 'category', component: Category },
  { path: '/search', name: 'search', component: Search },
  { path: '/cart', name: 'cart', component: Cart },
]

const router = createRouter({ history: createWebHistory(), routes })
export default router
