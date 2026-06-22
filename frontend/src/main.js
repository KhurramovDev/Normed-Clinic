import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import HomeView   from './views/HomeView.vue'
import AdminView  from './views/AdminView.vue'
import LoginView  from './views/LoginView.vue'
import './style.css'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/',       component: HomeView },
    { path: '/login',  component: LoginView },
    { path: '/admin',  component: AdminView, meta: { requiresAuth: true } },
  ],
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, behavior: 'smooth', top: 80 }
    return { top: 0 }
  }
})

// ── Route Guard ──
router.beforeEach((to, _from, next) => {
  if (to.meta.requiresAuth) {
    const token = localStorage.getItem('normed_token')
    if (!token) return next('/login')
  }
  // Agar login sahifasiga kirmoqchi bo'lsa va allaqachon kirgan bo'lsa
  if (to.path === '/login') {
    const token = localStorage.getItem('normed_token')
    if (token) return next('/admin')
  }
  next()
})

createApp(App).use(router).mount('#app')

