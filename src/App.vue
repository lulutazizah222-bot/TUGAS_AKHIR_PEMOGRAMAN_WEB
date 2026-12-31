
<script setup>
import { onMounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useTransaksiStore } from './stores/transaksi'
import { useAuthStore } from './stores/auth'

const router = useRouter()
const route = useRoute()

const transaksiStore = useTransaksiStore()
const authStore = useAuthStore()

// Mengambil data setelah halaman utama dibuka
onMounted(async () => {
  if (
    authStore.token &&
    route.name !== 'login' &&
    route.name !== 'register'
  ) {
    await transaksiStore.ambilTransaksi()
    await transaksiStore.ambilSaldoAwal()
  }
})

// Keluar dari akun
async function keluar() {
  await authStore.logout()

  transaksiStore.daftarTransaksi = []
  transaksiStore.saldoAwal = 0

  router.push('/login')
}
</script>

<template>
  <!-- Halaman Login dan Register -->
  <RouterView
    v-if="route.name === 'login' || route.name === 'register'"
  />

  <!-- Tampilan utama Finly -->
  <div v-else class="app">
    <aside class="sidebar">
      <h1 class="logo">finly<span>.</span></h1>

      <p class="menu-title">MENU UTAMA</p>

      <nav>
        <RouterLink to="/" exact-active-class="active">
          ▦ Dashboard
        </RouterLink>

        <RouterLink to="/pemasukan" active-class="active">
          ＋ Pemasukan
        </RouterLink>

        <RouterLink to="/pengeluaran" active-class="active">
          － Pengeluaran
        </RouterLink>

        <RouterLink to="/riwayat" active-class="active">
          ◷ Riwayat Transaksi
        </RouterLink>
      </nav>

      <div class="sidebar-bottom">
        <p>Kelola keuanganmu dengan mudah ♡</p>
      </div>
    </aside>

    <main class="content">
      <header class="top-header">
        <div>
          <p class="greeting">Selamat datang di Finly 👋</p>
          <h2>Finly</h2>
        </div>

        <div class="header-right">
          <span class="user-email">
            {{ authStore.pengguna?.email }}
          </span>

          <button class="logout-button" @click="keluar">
            Keluar
          </button>
        </div>
      </header>

      <RouterView />
    </main>
  </div>
</template>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  background: #fff8fb;
  color: #171717;
}

.app {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  width: 240px;
  background: white;
  padding: 30px 20px;
  border-right: 1px solid #f5e5ed;
}

.logo {
  font-size: 32px;
  color: #d96d9d;
  margin-bottom: 45px;
}

.logo span {
  color: #f4b6cf;
}

.menu-title {
  font-size: 11px;
  color: #3d3338;
  margin-bottom: 18px;
}

nav {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

nav a {
  text-decoration: none;
  color: #60535b;
  padding: 13px;
  border-radius: 10px;
  font-size: 14px;
}

nav a.active,
nav a:hover {
  background: #fce6f0;
  color: #a83d70;
}

.sidebar-bottom {
  margin-top: 70px;
  color: #bd527f;
  font-size: 12px;
  line-height: 1.6;
}

.content {
  flex: 1;
  padding: 40px;
  min-width: 0;
}

.top-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  gap: 15px;
}

.greeting {
  color: #bd527f;
  font-size: 14px;
  margin-bottom: 10px;
}

.top-header h2 {
  font-size: 25px;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-email {
  color: #887680;
  font-size: 13px;
}

.logout-button {
  padding: 10px 16px;
  border: none;
  border-radius: 9px;
  background: #fce6f0;
  color: #a83d70;
  font-weight: bold;
  cursor: pointer;
}

.logout-button:hover {
  background: #f5c5d9;
}

@media (max-width: 700px) {
  .sidebar {
    width: 150px;
    padding: 20px 10px;
  }

  .content {
    padding: 20px 12px;
  }

  .header-right {
    flex-direction: column;
    align-items: flex-end;
  }

  .user-email {
    max-width: 130px;
    overflow-wrap: anywhere;
    text-align: right;
  }
}
</style>
