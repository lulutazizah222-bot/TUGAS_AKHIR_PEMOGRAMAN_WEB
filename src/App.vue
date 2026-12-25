<script setup>
import { onMounted } from 'vue'
import { useTransaksiStore } from './stores/transaksi'

const transaksiStore = useTransaksiStore()

onMounted(async () => {
  await transaksiStore.ambilTransaksi()
  await transaksiStore.ambilSaldoAwal()
})
</script>


<template>
  <div class="app">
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

        <div class="profile">L</div>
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
}

.greeting {
  color: #bd527f;
  font-size: 14px;
  margin-bottom: 10px;
}

.top-header h2 {
  font-size: 25px;
}

.profile {
  width: 42px;
  height: 42px;
  border-radius: 50%;
  background: #f5c5d9;
  display: grid;
  place-items: center;
  color: #a74776;
  font-weight: bold;
}

@media (max-width: 700px) {
  .sidebar {
    width: 150px;
    padding: 20px 10px;
  }

  .content {
    padding: 20px 12px;
  }
}
</style>
