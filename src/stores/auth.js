
import { defineStore } from 'pinia'
import { ref } from 'vue'

const API_URL = 'https://backend.lulutazizah222.workers.dev/api/auth'

export const useAuthStore = defineStore('auth', () => {
  const token = ref(sessionStorage.getItem('finly_token') || '')
  const pengguna = ref(null)

  // Mendaftarkan akun baru
  async function register(email, password, setupCode = '') {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email,
        password,
        setupCode
      })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.pesan || 'Pendaftaran gagal')
    }

    return data
  }

  // Login pengguna
  async function login(email, password) {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.pesan || 'Login gagal')
    }

    token.value = data.token
    pengguna.value = data.pengguna

    sessionStorage.setItem('finly_token', data.token)

    return data
  }

  // Memeriksa sesi login
  async function cekSesi() {
    if (!token.value) {
      return false
    }

    try {
      const response = await fetch(`${API_URL}/me`, {
        headers: {
          Authorization: `Bearer ${token.value}`
        }
      })

      if (!response.ok) {
        hapusSesi()
        return false
      }

      const data = await response.json()
      pengguna.value = data.pengguna

      return true
    } catch (error) {
      console.error('Gagal memeriksa sesi:', error)
      return false
    }
  }

  // Logout pengguna
  async function logout() {
    try {
      if (token.value) {
        await fetch(`${API_URL}/logout`, {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${token.value}`
          }
        })
      }
    } finally {
      hapusSesi()
    }
  }

  // Menghapus data sesi dari browser
  function hapusSesi() {
    token.value = ''
    pengguna.value = null
    sessionStorage.removeItem('finly_token')
  }

  return {
    token,
    pengguna,
    register,
    login,
    cekSesi,
    logout,
    hapusSesi
  }
})
