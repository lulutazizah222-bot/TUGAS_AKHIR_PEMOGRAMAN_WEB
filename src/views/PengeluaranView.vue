
<script setup>
import { ref } from 'vue'
import { useTransaksiStore } from '../stores/transaksi'

const transaksiStore = useTransaksiStore()

const kategori = ref('')
const jumlah = ref('')
const keterangan = ref('')
const tanggal = ref('')

const formatRupiah = (angka) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(angka)
}

const tambahPengeluaran = async () => {
  if (!kategori.value || !jumlah.value || !tanggal.value) {
    alert('Mohon lengkapi kategori, jumlah, dan tanggal!')
    return
  }

  try {
    await transaksiStore.tambahPengeluaran({
      kategori: kategori.value,
      jumlah: Number(jumlah.value.replace(/\./g, '')),
      keterangan: keterangan.value,
      tanggal: tanggal.value
    })

    alert('Pengeluaran berhasil disimpan!')

    kategori.value = ''
    jumlah.value = ''
    keterangan.value = ''
    tanggal.value = ''

  } catch (error) {
    alert('Gagal menyimpan pengeluaran. Silakan coba lagi!')
  }
}
</script>


<template>
  <div class="pengeluaran-page">
    <header>
      <p class="greeting">Kelola keuanganmu ♡</p>
      <h1>Pengeluaran</h1>
      <p class="subtitle">Catat semua uang yang kamu keluarkan.</p>
    </header>

    <section class="total-card">
      <p>Total Pengeluaran</p>
      <h2>{{ formatRupiah(transaksiStore.totalPengeluaran) }}</h2>
    </section>

    <section class="form-card">
      <h3>Tambah Pengeluaran</h3>

      <form @submit.prevent="tambahPengeluaran">
        <label>Kategori</label>
        <select v-model="kategori">
          <option value="">Pilih kategori</option>
          <option value="Makanan">Makanan</option>
          <option value="Transportasi">Transportasi</option>
          <option value="Belanja">Belanja</option>
          <option value="Tagihan">Tagihan</option>
          <option value="Lainnya">Lainnya</option>
        </select>

        <label>Jumlah Pengeluaran (Rp)</label>
        <input
          v-model="jumlah"
          type="text"
          inputmode="numeric"
          placeholder="Contoh: 50.000"
          @input="jumlah = jumlah.replace(/\D/g, '').replace(/\B(?=(\d{3})+(?!\d))/g, '.')"
        />

        <label>Tanggal</label>
        <input v-model="tanggal" type="date" />

        <label>Keterangan</label>
        <input
          v-model="keterangan"
          type="text"
          placeholder="Contoh: Makan siang"
        />

        <button type="submit">+ Simpan Pengeluaran</button>
      </form>
    </section>

    <section class="list-card">
      <h3>Daftar Pengeluaran</h3>

      <p v-if="transaksiStore.daftarTransaksi.filter(item => item.jenis === 'pengeluaran').length === 0" class="empty">
     Belum ada data pengeluaran.
</p>

      <div
        v-for="item in transaksiStore.daftarTransaksi.filter(item => item.jenis === 'pengeluaran')"
        :key="item.id"
        class="expense-item"
      >
        <div>
          <strong>{{ item.kategori }}</strong>
          <p>{{ item.tanggal }} · {{ item.keterangan }}</p>
        </div>

        <strong class="amount">
          - {{ formatRupiah(item.jumlah) }}
        </strong>
      </div>
    </section>
  </div>
</template>

<style scoped>
.pengeluaran-page {
  max-width: 1000px;
  margin: auto;
}

header {
  margin-bottom: 25px;
}

.greeting {
  color: #bd527f;
  font-size: 14px;
  margin-bottom: 8px;
}

h1 {
  font-size: 27px;
  color: #171717;
}

.subtitle {
  color: #555;
  margin-top: 8px;
  font-size: 14px;
}

.total-card {
  background: linear-gradient(120deg, #e99cbd, #d477a0);
  color: white;
  padding: 25px;
  border-radius: 16px;
  margin-bottom: 25px;
}

.total-card h2 {
  font-size: 28px;
  margin-top: 12px;
}

.form-card,
.list-card {
  background: white;
  border: 1px solid #f2dce6;
  border-radius: 15px;
  padding: 25px;
  margin-bottom: 25px;
}

h3 {
  margin-bottom: 20px;
  color: #171717;
}

form {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

label {
  font-size: 14px;
  font-weight: bold;
  color: #333;
}

input,
select {
  padding: 12px;
  border: 1px solid #e8cbd8;
  border-radius: 8px;
  font-size: 14px;
  margin-bottom: 8px;
  color: #171717;
  background: white;
}

button {
  padding: 13px;
  background: #d477a0;
  color: white;
  border: none;
  border-radius: 9px;
  font-weight: bold;
  cursor: pointer;
}

button:hover {
  background: #bd527f;
}

.empty {
  color: #666;
  font-size: 14px;
}

.expense-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  padding: 15px 0;
  border-bottom: 1px solid #f3e4eb;
}

.expense-item p {
  color: #666;
  font-size: 12px;
  margin-top: 6px;
}

.amount {
  color: #d65c7e;
  white-space: nowrap;
  font-size: 14px;
}

@media (max-width: 600px) {
  .expense-item {
    align-items: flex-start;
    flex-direction: column;
  }
}
</style>
