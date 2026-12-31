
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import { useTransaksiStore } from '../stores/transaksi'

const router = useRouter()
const authStore = useAuthStore()
const transaksiStore = useTransaksiStore()

const email = ref('')
const password = ref('')
const pesanError = ref('')
const sedangMemuat = ref(false)

async function masuk() {
  pesanError.value = ''
  sedangMemuat.value = true

  try {
    await authStore.login(email.value, password.value)

    await transaksiStore.ambilTransaksi()
    await transaksiStore.ambilSaldoAwal()

    router.push('/')
  } catch (error) {
    pesanError.value = error.message
  } finally {
    sedangMemuat.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login-card">
      <h1 class="logo">finly<span>.</span></h1>
      <h2>Selamat Datang!</h2>
      <p class="subtitle">Silakan masuk ke akun Finly kamu.</p>

      <form @submit.prevent="masuk">
        <label>Email</label>
        <input
          v-model="email"
          type="email"
          placeholder="Masukkan email"
          required
        />

        <label>Password</label>
        <input
          v-model="password"
          type="password"
          placeholder="Masukkan password"
          required
        />

        <p v-if="pesanError" class="error">
          {{ pesanError }}
        </p>

        <button type="submit" :disabled="sedangMemuat">
          {{ sedangMemuat ? 'Memproses...' : 'Masuk' }}
        </button>
      </form>

      <p class="register-text">
        Belum punya akun?
        <RouterLink to="/register">Daftar sekarang</RouterLink>
      </p>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: #fff8fb;
}

.login-card {
  width: 100%;
  max-width: 420px;
  background: white;
  padding: 40px;
  border-radius: 18px;
  box-shadow: 0 5px 25px rgba(180, 100, 140, 0.10);
}

.logo {
  color: #d96d9d;
  font-size: 34px;
  margin-bottom: 25px;
}

.logo span {
  color: #f4b6cf;
}

h2 {
  margin-bottom: 8px;
}

.subtitle {
  color: #887680;
  margin-bottom: 28px;
  font-size: 14px;
}

label {
  display: block;
  margin: 15px 0 8px;
  font-size: 14px;
}

input {
  width: 100%;
  padding: 13px;
  border: 1px solid #ead6e0;
  border-radius: 9px;
  outline-color: #d96d9d;
}

button {
  width: 100%;
  margin-top: 24px;
  padding: 13px;
  border: none;
  border-radius: 9px;
  background: #d96d9d;
  color: white;
  font-weight: bold;
  cursor: pointer;
}

button:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.error {
  color: #d33;
  font-size: 13px;
  margin-top: 12px;
}

.register-text {
  margin-top: 22px;
  text-align: center;
  font-size: 13px;
  color: #887680;
}

.register-text a {
  color: #bd527f;
  font-weight: bold;
  text-decoration: none;
}
</style>
