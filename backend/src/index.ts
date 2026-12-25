import { Hono } from 'hono'
import { cors } from 'hono/cors'

type Bindings = {
  DB: D1Database
}

const app = new Hono<{ Bindings: Bindings }>()

// Mengaktifkan CORS
app.use('/api/*', cors({
  origin: [
    'http://localhost:5173',
    'https://finly-t43.pages.dev',
    'https://finly-github.pages.dev'
  ],
  allowMethods: ['GET', 'POST', 'OPTIONS'],
  allowHeaders: ['Content-Type'],
}))

app.get('/', (c) => {
  return c.json({
    pesan: 'Backend Finly berhasil berjalan!'
  })
})

// Mengambil semua transaksi dari database
app.get('/api/transaksi', async (c) => {
  const { results } = await c.env.DB
    .prepare('SELECT * FROM transaksi ORDER BY id DESC')
    .all()

  return c.json(results)
})

// Menambahkan transaksi ke database
app.post('/api/transaksi', async (c) => {
  const data = await c.req.json<{
    jenis: string
    kategori: string
    jumlah: number
    keterangan: string
    tanggal: string
  }>()

  await c.env.DB.prepare(
    `INSERT INTO transaksi (jenis, kategori, jumlah, keterangan, tanggal)
     VALUES (?, ?, ?, ?, ?)`
  )
    .bind(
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

// Mengambil saldo awal dari database
app.get('/api/saldo-awal', async (c) => {
  const data = await c.env.DB
    .prepare('SELECT saldo_awal FROM pengaturan WHERE id = 1')
    .first()

  return c.json(data)
})

// Menyimpan saldo awal ke database
app.post('/api/saldo-awal', async (c) => {
  const data = await c.req.json<{
    saldo_awal: number
  }>()

  await c.env.DB
    .prepare('UPDATE pengaturan SET saldo_awal = ? WHERE id = 1')
    .bind(data.saldo_awal)
    .run()

  return c.json({
    pesan: 'Saldo awal berhasil disimpan!'
  })
})


export default app