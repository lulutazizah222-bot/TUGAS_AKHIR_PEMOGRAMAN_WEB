import { Hono } from 'hono'
import { cors } from 'hono/cors'
import authRoutes from './auth-routes'
import { getAuthenticatedUser } from './auth'

type Bindings = {
  DB: D1Database
  OWNER_SETUP_CODE: string
}

type Variables = {
  userId: number
}

const app = new Hono<{
  Bindings: Bindings
  Variables: Variables
}>()

// Mengaktifkan CORS
app.use('/api/*', cors({
  origin: [
    'http://localhost:5173',
    'https://finly-t43.pages.dev',
    'https://finly-github.pages.dev'
  ],
  allowMethods: ['GET', 'POST', 'OPTIONS'],
  allowHeaders: ['Content-Type', 'Authorization'],
}))

// Menghubungkan API autentikasi
app.route('/api/auth', authRoutes)

// Memeriksa login pengguna
app.use('/api/transaksi', async (c, next) => {
  const authorization = c.req.header('Authorization')

  const token = authorization?.startsWith('Bearer ')
    ? authorization.slice(7)
    : ''

  const userId = await getAuthenticatedUser(c.env.DB, token)

  if (!userId) {
    return c.json({ pesan: 'Silakan login terlebih dahulu!' }, 401)
  }

  c.set('userId', userId)

  await next()
})

app.use('/api/saldo-awal', async (c, next) => {
  const authorization = c.req.header('Authorization')

  const token = authorization?.startsWith('Bearer ')
    ? authorization.slice(7)
    : ''

  const userId = await getAuthenticatedUser(c.env.DB, token)

  if (!userId) {
    return c.json({ pesan: 'Silakan login terlebih dahulu!' }, 401)
  }

  c.set('userId', userId)

  await next()
})

app.get('/', (c) => {
  return c.json({
    pesan: 'Backend Finly berhasil berjalan!'
  })
})

// Mengambil transaksi milik pengguna yang sedang login
app.get('/api/transaksi', async (c) => {
  const userId = c.get('userId')

  const { results } = await c.env.DB
    .prepare(
      'SELECT * FROM transaksi WHERE user_id = ? ORDER BY id DESC'
    )
    .bind(userId)
    .all()

  return c.json(results)
})

// Menambahkan transaksi milik pengguna yang sedang login
app.post('/api/transaksi', async (c) => {
  const userId = c.get('userId')

  const data = await c.req.json<{
    jenis: string
    kategori: string
    jumlah: number
    keterangan: string
    tanggal: string
  }>()

  await c.env.DB.prepare(
    `INSERT INTO transaksi
     (user_id, jenis, kategori, jumlah, keterangan, tanggal)
     VALUES (?, ?, ?, ?, ?, ?)`
  )
    .bind(
      userId,
      data.jenis,
      data.kategori,
      data.jumlah,
      data.keterangan,
      data.tanggal
    )
    .run()

  return c.json({
    pesan: 'Transaksi berhasil ditambahkan!'
  })
})

// Mengambil saldo awal milik pengguna yang sedang login
app.get('/api/saldo-awal', async (c) => {
  const userId = c.get('userId')

  const data = await c.env.DB
    .prepare(
      'SELECT saldo_awal FROM pengaturan_pengguna WHERE user_id = ?'
    )
    .bind(userId)
    .first()

  return c.json(data ?? { saldo_awal: 0 })
})

// Menyimpan saldo awal milik pengguna yang sedang login
app.post('/api/saldo-awal', async (c) => {
  const userId = c.get('userId')

  const data = await c.req.json<{
    saldo_awal: number
  }>()

  await c.env.DB
    .prepare(
      `INSERT INTO pengaturan_pengguna (user_id, saldo_awal)
       VALUES (?, ?)
       ON CONFLICT(user_id) DO UPDATE SET saldo_awal = excluded.saldo_awal`
    )
    .bind(userId, data.saldo_awal)
    .run()

  return c.json({
    pesan: 'Saldo awal berhasil disimpan!'
  })
})


export default app