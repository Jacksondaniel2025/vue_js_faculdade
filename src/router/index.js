import { createRouter, createWebHistory } from 'vue-router'
import LoginView from '../views/LoginView.vue'
import CatalogoView from '../views/CatalogoView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/login', component: LoginView },
    { path: '/catalogo', component: CatalogoView, meta: { requiresAuth: true } }
  ]
})

router.beforeEach(to => {
  const loggedIn = Boolean(sessionStorage.getItem('usuarioLogado'))
  if (to.meta.requiresAuth && !loggedIn) return '/login'
})

export default router
