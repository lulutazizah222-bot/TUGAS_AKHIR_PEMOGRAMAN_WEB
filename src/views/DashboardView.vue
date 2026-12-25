<script setup>
import { useTransaksiStore } from '../stores/transaksi'

const transaksiStore = useTransaksiStore()

async function simpanSaldoAwal(event) {
  const jumlah = Number(
    event.target.value.replace(/\D/g, '')
  )

  try {
    await transaksiStore.simpanSaldoAwal(jumlah)

    event.target.value = jumlah.toLocaleString('id-ID')
    alert('Saldo awal berhasil disimpan!')
  } catch (error) {
    alert('Gagal menyimpan saldo awal. Silakan coba lagi!')
  }
}

const formatRupiah = (angka) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(angka)
}
</script>

<template>
  <div class="dashboard">
    <header>
      <p class="greeting">Selamat datang di Finly 👋</p>
      <h2>Dashboard</h2>
      <p class="subtitle">Pantau kondisi keuanganmu hari ini.</p>
    </header>

<section class="input-saldo">
  <label>Masukkan Saldo Awal</label>
  <input
    type="text"
    placeholder="Contoh: 1000000"
    :value="transaksiStore.saldoAwal.toLocaleString('id-ID')"
    @change="simpanSaldoAwal"
  />
</section>

    <section class="balance-card">
      <p>Total Saldo</p>
      <h1>{{ formatRupiah(transaksiStore.saldo) }}</h1>
      <span>♡ Keuanganmu dalam satu tempat</span>
    </section>

    <section class="summary">
      <div class="card">
        <div class="card-icon income">↗</div>
        <p>Total Pemasukan</p>
        <h3>{{ formatRupiah(transaksiStore.totalPemasukan) }}</h3>
      </div>

      <div class="card">
        <div class="card-icon expense">↙</div>
        <p>Total Pengeluaran</p>
        <h3>{{ formatRupiah(transaksiStore.totalPengeluaran) }}</h3>
      </div>
    </section>

    <section class="history">
      <h3>Ringkasan Keuangan</h3>
      <p>Selamat mengatur keuanganmu bersama Finly!</p>
      <div class="empty-icon">♡</div>
      <p class="note">Riwayat transaksi akan ditampilkan di sini.</p>
    </section>
  </div>
</template>

<style scoped>
.greeting {
  color: #bd527f;
  font-size: 14px;
  margin-bottom: 10px;
}

header h2 {
  font-size: 27px;
}

.subtitle {
  color: #555;
  margin-top: 8px;
  font-size: 14px;
}

.balance-card {
  background: linear-gradient(120deg, #e99cbd, #d477a0);
  color: white;
  padding: 30px;
  border-radius: 18px;
  margin: 30px 0 25px;
}

.balance-card h1 {
  font-size: 32px;
  margin: 15px 0;
}

.balance-card span {
  font-size: 12px;
}

.summary {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
}

.card, .history {
  background: white;
  padding: 24px;
  border-radius: 15px;
  border: 1px solid #f5e5ed;
}

.card p, .history p {
  color: #555;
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
  color: #26945d;
}

.expense {
  background: #fde8ef;
  color: #bd527f;
}

.history {
  margin-top: 25px;
}

.empty-icon, .note {
  text-align: center;
}

.empty-icon {
  font-size: 45px;
  color: #d477a0;
  margin: 20px 0;
}

@media (max-width: 700px) {
  .summary {
    grid-template-columns: 1fr;
  }
}

.input-saldo {
  background: white;
  padding: 20px;
  border-radius: 12px;
  margin-bottom: 20px;
}

.input-saldo label {
  display: block;
  color: #333;
  font-weight: bold;
  margin-bottom: 10px;
}

.input-saldo input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 8px;
  font-size: 15px;
  outline: none;
}

.input-saldo input:focus {
  border-color: #e89ab5;
}

</style>
