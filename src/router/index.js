
import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

import DashboardView from '../views/DashboardView.vue'
import PemasukanView from '../views/PemasukanView.vue'
import PengeluaranView from '../views/PengeluaranView.vue'
import RiwayatView from '../views/RiwayatView.vue'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/login',
      name: 'login',
      component: LoginView
    },
    {
      path: '/register',
      name: 'register',
      component: RegisterView
    },
    {
      path: '/',
      name: 'dashboard',
      component: DashboardView,
      meta: { requiresAuth: true }
    },
    {
      path: '/pemasukan',
      name: 'pemasukan',
      component: PemasukanView,
      meta: { requiresAuth: true }
    },
    {
      path: '/pengeluaran',
      name: 'pengeluaran',
      component: PengeluaranView,
      meta: { requiresAuth: true }
    },
    {
      path: '/riwayat',
      name: 'riwayat',
      component: RiwayatView,
      meta: { requiresAuth: true }
    }
  ]
})

// Memeriksa login sebelum membuka halaman
router.beforeEach(async (to) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth) {
    const valid = await authStore.cekSesi()

    if (!valid) {
      return { name: 'login' }
    }
  }

  if (
    (to.name === 'login' || to.name === 'register') &&
    authStore.token
  ) {
    const valid = await authStore.cekSesi()

    if (valid) {
      return { name: 'dashboard' }
    }
  }
})

export default router
