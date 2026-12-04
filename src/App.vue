
<script setup>
import { ref } from 'vue'

const saldo = ref(0)
const pemasukan = ref(0)
const pengeluaran = ref(0)

const formatRupiah = (angka) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(angka)
}
</script>

<template>
  <div class="app">
    <aside class="sidebar">
      <h1 class="logo">finly<span>.</span></h1>
      <p class="menu-title">MENU UTAMA</p>

      <nav>
        <a href="/" class="active">▦ Dashboard</a>
        <a href="/pemasukan">＋ Pemasukan</a>
        <a href="/pengeluaran">－ Pengeluaran</a>
        <a href="/riwayat">◷ Riwayat Transaksi</a>
      </nav>

      <div class="sidebar-bottom">
        <p>Kelola keuanganmu dengan mudah ♡</p>
      </div>
    </aside>

    <main class="content">
      <header>
        <div>
          <p class="greeting">Selamat datang di Finly 👋</p>
          <h2>Dashboard</h2>
          <p class="subtitle">Pantau kondisi keuanganmu hari ini.</p>
        </div>
        <div class="profile">L</div>
      </header>

      <section class="balance-card">
        <p>Total Saldo</p>
        <h1>{{ formatRupiah(saldo) }}</h1>
        <span>♡ Keuanganmu dalam satu tempat</span>
      </section>

      <section class="summary">
        <div class="card">
          <div class="card-icon income">↗</div>
          <p>Total Pemasukan</p>
          <h3>{{ formatRupiah(pemasukan) }}</h3>
        </div>

        <div class="card">
          <div class="card-icon expense">↙</div>
          <p>Total Pengeluaran</p>
          <h3>{{ formatRupiah(pengeluaran) }}</h3>
        </div>
      </section>

      <section class="history">
        <h3>Ringkasan Keuangan</h3>
        <p>Selamat mengatur keuanganmu bersama Finly!</p>
        <div class="empty-icon">♡</div>
        <p class="note">Riwayat transaksi akan ditampilkan di sini.</p>
      </section>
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
  color: #cb6291;
}

.sidebar-bottom {
  margin-top: 70px;
  color: #bd94a6;
  font-size: 12px;
  line-height: 1.6;
}

.content {
  flex: 1;
  padding: 40px;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
}

.greeting {
  color: #cf7a9f;
  font-size: 14px;
  margin-bottom: 10px;
}

header h2 {
  font-size: 27px;
}

.subtitle {
  color: #a18e98;
  margin-top: 8px;
  font-size: 14px;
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

.balance-card {
  background: linear-gradient(120deg, #e99cbd, #d477a0);
  color: white;
  padding: 30px;
  border-radius: 18px;
  margin-bottom: 25px;
}

.balance-card p {
  font-size: 14px;
}

.balance-card h1 {
  font-size: 32px;
  margin: 15px 0;
}

.balance-card span {
  font-size: 12px;
  opacity: 0.9;
}

.summary {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.card {
  background: white;
  padding: 24px;
  border-radius: 15px;
  border: 1px solid #f5e5ed;
}

.card p {
  color: #9c8993;
  font-size: 13px;
  margin: 12px 0;
}

.card h3 {
  font-size: 21px;
}

.card-icon {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  border-radius: 10px;
  font-size: 20px;
}

.income {
  background: #e4f5ed;
  color: #55a77c;
}

.expense {
  background: #fde8ef;
  color: #d66d91;
}

.history {
  background: white;
  border: 1px solid #f5e5ed;
  border-radius: 15px;
  padding: 25px;
  margin-top: 25px;
}

.history h3 {
  margin-bottom: 12px;
}

.history p {
  color: #a18e98;
  font-size: 13px;
}

.empty-icon {
  text-align: center;
  font-size: 45px;
  color: #e9a6c2;
  margin: 20px 0;
}

.note {
  text-align: center;
}

@media (max-width: 700px) {
  .sidebar {
    width: 150px;
    padding: 20px 10px;
  }

  .content {
    padding: 20px 12px;
  }

  .summary {
    grid-template-columns: 1fr;
  }

  .balance-card h1 {
    font-size: 24px;
  }

  .card h3 {
    font-size: 17px;
  }
}
</style>
