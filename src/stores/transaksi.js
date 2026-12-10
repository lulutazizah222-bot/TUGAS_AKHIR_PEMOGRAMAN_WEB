
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTransaksiStore = defineStore('transaksi', () => {
  // Saldo awal
  const saldoAwal = ref(0)

  // Daftar semua transaksi
  const daftarTransaksi = ref([])

  // Menghitung total pemasukan
  const totalPemasukan = computed(() => {
    return daftarTransaksi.value
      .filter(item => item.jenis === 'pemasukan')
      .reduce((total, item) => total + item.jumlah, 0)
  })

  // Menghitung total pengeluaran
  const totalPengeluaran = computed(() => {
    return daftarTransaksi.value
      .filter(item => item.jenis === 'pengeluaran')
      .reduce((total, item) => total + item.jumlah, 0)
  })

  // Menghitung saldo akhir
  const saldo = computed(() => {
    return saldoAwal.value + totalPemasukan.value - totalPengeluaran.value
  })

  // Menambahkan pemasukan
  function tambahPemasukan(data) {
    daftarTransaksi.value.push({
      id: Date.now(),
      jenis: 'pemasukan',
      ...data
    })
  }

  // Menambahkan pengeluaran
  function tambahPengeluaran(data) {
    daftarTransaksi.value.push({
      id: Date.now(),
      jenis: 'pengeluaran',
      ...data
    })
  }

  return {
    saldoAwal,
    daftarTransaksi,
    totalPemasukan,
    totalPengeluaran,
    saldo,
    tambahPemasukan,
    tambahPengeluaran
  }
})
