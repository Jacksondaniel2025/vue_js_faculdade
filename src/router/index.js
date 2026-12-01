import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import CatalogoView from '../views/CatalogoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/catalogo' },
    { path: '/login', component: LoginView },
    { path: '/catalogo', component: CatalogoView, meta: { requiresAuth: true } }
  ]
})

router.beforeEach(to => {
  const loggedIn = Boolean(localStorage.getItem('usuarioLogado'))
  if (to.meta.requiresAuth && !loggedIn) return '/login'
  if (to.path === '/login' && loggedIn) return '/catalogo'
})

export default router
