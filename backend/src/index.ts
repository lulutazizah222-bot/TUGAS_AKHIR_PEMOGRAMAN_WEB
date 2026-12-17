import { Hono } from 'hono'

const app = new Hono()

app.get('/', (c) => {
  return c.json({
    pesan: 'Backend Finly berhasil berjalan!'
  })
})

app.get('/api', (c) => {
  return c.json({
    aplikasi: 'Finly',
    status: 'Berhasil',
    pesan: 'API Finly siap digunakan'
  })
})

export default app