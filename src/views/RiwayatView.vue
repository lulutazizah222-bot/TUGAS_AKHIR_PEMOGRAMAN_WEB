<script setup>
import { useTransaksiStore } from '../stores/transaksi'

const transaksiStore = useTransaksiStore()

function formatRupiah(angka) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  }).format(angka)
}
</script>

<template>
  <div class="riwayat">
    <div class="judul">
      <h2>Riwayat Transaksi</h2>
      <p>Daftar pemasukan dan pengeluaran kamu.</p>
    </div>

    <div class="kartu">
      <h3>Semua Transaksi</h3>

      <div
        v-if="transaksiStore.daftarTransaksi.length === 0"
        class="kosong"
      >
        <p>Belum ada transaksi.</p>
        <span>Transaksi yang kamu tambahkan akan muncul di sini.</span>
      </div>

      <div v-else>
        <div
          v-for="item in transaksiStore.daftarTransaksi"
          :key="item.id"
          class="transaksi-item"
        >
          <div>
            <strong>{{ item.kategori }}</strong>
            <p>{{ item.keterangan }}</p>
            <small>{{ item.tanggal }}</small>
          </div>

          <div>
            <strong>
              {{ item.jenis === 'pemasukan' ? '+' : '-' }}
              {{ formatRupiah(item.jumlah) }}
            </strong>
            <small>{{ item.jenis }}</small>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>


<style scoped>
.riwayat {
  padding: 25px;
}

.judul h2 {
  font-size: 25px;
  color: #222;
  margin-bottom: 8px;
}

.judul p {
  color: #888;
  margin-bottom: 25px;
}

.kartu {
  background: white;
  padding: 25px;
  border-radius: 12px;
}

.kartu h3 {
  color: #333;
  margin-bottom: 20px;
}

.kosong {
  text-align: center;
  padding: 45px 10px;
  color: #999;
}

.kosong p {
  font-weight: bold;
  color: #555;
  margin-bottom: 8px;
}

.transaksi-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 0;
  border-bottom: 1px solid #eee;
}

.transaksi-item p {
  color: #888;
  margin: 5px 0;
}

.transaksi-item small {
  color: #999;
  font-size: 12px;
}

.transaksi-item div:last-child {
  text-align: right;
}

.transaksi-item div:last-child strong {
  color: #333;
}
</style>
