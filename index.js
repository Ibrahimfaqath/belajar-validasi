// index.js

import { serve } from '@hono/node-server'
import { Hono } from 'hono'

const app = new Hono()

// Route sederhana Hello World
app.get('/', (c) => {
  return c.text('Hello World! Server siap menerima data.')
})

const port = 1111
console.log(`Server berjalan di port ${port}`)

serve({
  fetch: app.fetch,
  port
})
