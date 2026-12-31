
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const email = ref('')
const password = ref('')
const konfirmasiPassword = ref('')
const setupCode = ref('')

const pesanError = ref('')
const pesanSukses = ref('')
const sedangMemuat = ref(false)

async function daftar() {
  pesanError.value = ''
  pesanSukses.value = ''

  if (password.value !== konfirmasiPassword.value) {
    pesanError.value = 'Konfirmasi password tidak sama!'
    return
  }

  sedangMemuat.value = true

  try {
    const hasil = await authStore.register(
      email.value,
      password.value,
      setupCode.value
    )

    pesanSukses.value = hasil.pesan

    setTimeout(() => {
      router.push('/login')
    }, 1500)
  } catch (error) {
    pesanError.value = error.message
  } finally {
    sedangMemuat.value = false
  }
}
</script>

<template>
  <div class="register-page">
    <div class="register-card">
      <h1 class="logo">finly<span>.</span></h1>
      <h2>Buat Akun Baru</h2>
      <p class="subtitle">
        Daftar untuk mulai mengelola keuanganmu.
      </p>

      <form @submit.prevent="daftar">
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
          placeholder="Minimal 8 karakter"
          minlength="8"
          required
        />

        <label>Konfirmasi Password</label>
        <input
          v-model="konfirmasiPassword"
          type="password"
          placeholder="Ulangi password"
          required
        />

        <label>Kode Pendaftaran Pemilik (jika diminta)</label>
        <input
          v-model="setupCode"
          type="password"
          placeholder="Masukkan kode jika diperlukan"
        />

        <p v-if="pesanError" class="error">
          {{ pesanError }}
        </p>

        <p v-if="pesanSukses" class="success">
          {{ pesanSukses }}
        </p>

        <button type="submit" :disabled="sedangMemuat">
          {{ sedangMemuat ? 'Memproses...' : 'Daftar' }}
        </button>
      </form>

      <p class="login-text">
        Sudah punya akun?
        <RouterLink to="/login">Masuk sekarang</RouterLink>
      </p>
    </div>
  </div>
</template>

<style scoped>
.register-page {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  background: #fff8fb;
}

.register-card {
  width: 100%;
  max-width: 440px;
  background: white;
  padding: 40px;
  border-radius: 18px;
  box-shadow: 0 5px 25px rgba(180, 100, 140, 0.10);
}

.logo {
  color: #d96d9d;
  font-size: 34px;
  margin-bottom: 20px;
}

.logo span {
  color: #f4b6cf;
}

h2 {
  margin-bottom: 8px;
}

.subtitle {
  color: #887680;
  margin-bottom: 22px;
  font-size: 14px;
}

label {
  display: block;
  margin: 14px 0 8px;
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

.success {
  color: #23834a;
  font-size: 13px;
  margin-top: 12px;
}

.login-text {
  margin-top: 22px;
  text-align: center;
  font-size: 13px;
  color: #887680;
}

.login-text a {
  color: #bd527f;
  font-weight: bold;
  text-decoration: none;
}
</style>
