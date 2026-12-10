
<script setup>
import { ref } from 'vue'

const daftarTransaksi = ref([])
</script>

<template>
  <div class="riwayat">
    <div class="judul">
      <h2>Riwayat Transaksi</h2>
      <p>Daftar pemasukan dan pengeluaran kamu.</p>
    </div>

    <div class="kartu">
      <h3>Semua Transaksi</h3>

      <div v-if="daftarTransaksi.length === 0" class="kosong">
        <p>Belum ada transaksi.</p>
        <span>Transaksi yang kamu tambahkan akan muncul di sini.</span>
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
</style>
