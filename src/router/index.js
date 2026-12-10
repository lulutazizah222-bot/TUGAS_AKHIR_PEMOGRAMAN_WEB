
import { createRouter, createWebHistory } from 'vue-router'

import DashboardView from '../views/DashboardView.vue'
import PemasukanView from '../views/PemasukanView.vue'
import PengeluaranView from '../views/PengeluaranView.vue'
import RiwayatView from '../views/RiwayatView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: DashboardView
    },
    {
      path: '/pemasukan',
      name: 'pemasukan',
      component: PemasukanView
    },
    {
      path: '/pengeluaran',
      name: 'pengeluaran',
      component: PengeluaranView
    },
    {
      path: '/riwayat',
      name: 'riwayat',
      component: RiwayatView
    }
  ]
})

export default router
