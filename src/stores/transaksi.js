
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { useAuthStore } from './auth'

const API_URL = 'https://backend.lulutazizah222.workers.dev/api/transaksi'
const SALDO_URL = 'https://backend.lulutazizah222.workers.dev/api/saldo-awal'

export const useTransaksiStore = defineStore('transaksi', () => {
  const authStore = useAuthStore()

  const saldoAwal = ref(0)
  const daftarTransaksi = ref([])

  // Header untuk mengirim token login
  function getHeaders() {
    return {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authStore.token}`
    }
  }

  // Mengambil transaksi dari database D1
  async function ambilTransaksi() {
    try {
      const response = await fetch(API_URL, {
        headers: getHeaders()
      })

      if (!response.ok) {
        throw new Error('Gagal mengambil transaksi')
      }

      daftarTransaksi.value = await response.json()
    } catch (error) {
      console.error('Gagal mengambil data:', error)
    }
  }

  // Mengambil saldo awal dari database D1
  async function ambilSaldoAwal() {
    try {
      const response = await fetch(SALDO_URL, {
        headers: getHeaders()
      })

      if (!response.ok) {
        throw new Error('Gagal mengambil saldo awal')
      }

      const data = await response.json()
      saldoAwal.value = data.saldo_awal ?? 0
    } catch (error) {
      console.error('Gagal mengambil saldo awal:', error)
    }
  }

  // Menyimpan saldo awal ke database D1
  async function simpanSaldoAwal(jumlah) {
    const response = await fetch(SALDO_URL, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({
        saldo_awal: jumlah
      })
    })

    if (!response.ok) {
      throw new Error('Gagal menyimpan saldo awal')
    }

    saldoAwal.value = jumlah
  }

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

  // Menyimpan transaksi ke database
  async function tambahTransaksi(data) {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: getHeaders(),
        body: JSON.stringify(data)
      })

      if (!response.ok) {
        throw new Error('Gagal menyimpan transaksi')
      }

      await ambilTransaksi()
    } catch (error) {
      console.error('Gagal menyimpan data:', error)
      throw error
    }
  }

  // Menambahkan pemasukan
  async function tambahPemasukan(data) {
    await tambahTransaksi({
      ...data,
      jenis: 'pemasukan'
    })
  }

  // Menambahkan pengeluaran
  async function tambahPengeluaran(data) {
    await tambahTransaksi({
      ...data,
      jenis: 'pengeluaran'
    })
  }

  return {
    saldoAwal,
    daftarTransaksi,
    totalPemasukan,
    totalPengeluaran,
    saldo,
    ambilTransaksi,
    ambilSaldoAwal,
    simpanSaldoAwal,
    tambahPemasukan,
    tambahPengeluaran
  }
})
