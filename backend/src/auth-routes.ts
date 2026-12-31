import { Hono } from 'hono'
import {
  hashPassword,
  verifyPassword,
  createSessionToken,
  hashToken,
  getAuthenticatedUser
} from './auth'

type Bindings = {
  DB: D1Database
  OWNER_SETUP_CODE: string
}

const authRoutes = new Hono<{ Bindings: Bindings }>()
// API untuk mendaftarkan akun baru
authRoutes.post('/register', async (c) => {
  const data = await c.req.json<{
    email: string
    password: string
    setupCode?: string
  }>()

  const email = data.email?.trim().toLowerCase()
  const password = data.password

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return c.json({ pesan: 'Email tidak valid!' }, 400)
  }

  if (typeof password !== 'string' || password.length < 8) {
    return c.json({ pesan: 'Password minimal 8 karakter!' }, 400)
  }

  const pemilikDataLama = await c.env.DB
  .prepare('SELECT user_id FROM pemilik_data_lama WHERE id = 1')
  .first<{ user_id: number }>()

if (!pemilikDataLama) {
  
  if (
  !c.env.OWNER_SETUP_CODE ||
  data.setupCode?.trim() !== c.env.OWNER_SETUP_CODE.trim()
) {
    return c.json({
      pesan: 'Kode pendaftaran pemilik tidak valid!'
    }, 403)
  }
}

  const passwordData = await hashPassword(password)

  let userId: number | null = null

  try {
    const hasil = await c.env.DB
      .prepare(
        `INSERT INTO pengguna (email, password_hash, password_salt)
         VALUES (?, ?, ?)`
      )
      .bind(email, passwordData.hash, passwordData.salt)
      .run()

    const userIdBaru = Number(hasil.meta.last_row_id)
userId = userIdBaru

await c.env.DB.batch([
  // Mengklaim data lama jika belum memiliki pemilik
  c.env.DB.prepare(
    `INSERT OR IGNORE INTO pemilik_data_lama (id, user_id)
     VALUES (1, ?)`
  ).bind(userIdBaru),

  // Memindahkan transaksi lama kepada pemilik yang sah
  c.env.DB.prepare(
    `UPDATE transaksi
     SET user_id = ?
     WHERE user_id IS NULL
     AND EXISTS (
       SELECT 1 FROM pemilik_data_lama
       WHERE id = 1 AND user_id = ?
     )`
     ).bind(userIdBaru, userIdBaru),
  

  // Membuat saldo sesuai kepemilikan akun
  c.env.DB.prepare(
    `INSERT INTO pengaturan_pengguna (user_id, saldo_awal)
     SELECT ?, CASE
       WHEN (SELECT user_id FROM pemilik_data_lama WHERE id = 1) = ?
       THEN COALESCE(
         (SELECT saldo_awal FROM pengaturan WHERE id = 1), 0
       )
       ELSE 0
     END`
  ).bind(userId, userId)
])

    return c.json({ pesan: 'Pendaftaran berhasil!' }, 201)

    } catch (error) {
    console.error('Pendaftaran gagal:', error)

    if (userId !== null) {
      try {
        await c.env.DB
          .prepare('DELETE FROM pengguna WHERE id = ?')
          .bind(userId)
          .run()
      } catch (cleanupError) {
        console.error('Pembersihan akun gagal:', cleanupError)
      }
    }

    return c.json({
      pesan: 'Email sudah digunakan atau pendaftaran gagal!'
    }, 400)
  }
})
// API untuk login
authRoutes.post('/login', async (c) => {
  const data = await c.req.json<{
    email: string
    password: string
  }>()

  const email = data.email?.trim().toLowerCase()

  if (!email || typeof data.password !== 'string') {
    return c.json({ pesan: 'Email atau password salah!' }, 401)
  }

  const pengguna = await c.env.DB
    .prepare(
      `SELECT id, password_hash, password_salt
       FROM pengguna
       WHERE email = ?`
    )
    .bind(email)
    .first<{
      id: number
      password_hash: string
      password_salt: string
    }>()

  if (!pengguna) {
    return c.json({ pesan: 'Email atau password salah!' }, 401)
  }

  const cocok = await verifyPassword(
    data.password,
    pengguna.password_hash,
    pengguna.password_salt
  )

  if (!cocok) {
    return c.json({ pesan: 'Email atau password salah!' }, 401)
  }

  const token = createSessionToken()
  const tokenHash = await hashToken(token)
  const waktuKedaluwarsa = Date.now() + 7 * 24 * 60 * 60 * 1000

  await c.env.DB
    .prepare(
      `INSERT INTO sesi (token_hash, user_id, expires_at)
       VALUES (?, ?, ?)`
    )
    .bind(tokenHash, pengguna.id, waktuKedaluwarsa)
    .run()

  return c.json({
    pesan: 'Login berhasil!',
    token,
    pengguna: {
      id: pengguna.id,
      email
    }
  })
})
// API untuk logout
authRoutes.post('/logout', async (c) => {
  const authorization = c.req.header('Authorization')
  const token = authorization?.startsWith('Bearer ')
    ? authorization.slice(7)
    : ''

  if (!token) {
    return c.json({ pesan: 'Token tidak ditemukan!' }, 401)
  }

  const tokenHash = await hashToken(token)

  await c.env.DB
    .prepare('DELETE FROM sesi WHERE token_hash = ?')
    .bind(tokenHash)
    .run()

  return c.json({
    pesan: 'Logout berhasil!'
  })
})
// API untuk memeriksa sesi login
authRoutes.get('/me', async (c) => {
  const authorization = c.req.header('Authorization')
  const token = authorization?.startsWith('Bearer ')
    ? authorization.slice(7)
    : ''

  const userId = await getAuthenticatedUser(c.env.DB, token)

  if (!userId) {
    return c.json({ pesan: 'Sesi login tidak valid!' }, 401)
  }

  const pengguna = await c.env.DB
    .prepare('SELECT id, email FROM pengguna WHERE id = ?')
    .bind(userId)
    .first()

  if (!pengguna) {
    return c.json({ pesan: 'Pengguna tidak ditemukan!' }, 401)
  }

  return c.json({ pengguna })
})
export default authRoutes