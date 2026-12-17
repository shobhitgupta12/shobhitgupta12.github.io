import express from 'express'
import { existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { createApi } from './api.ts'
import { database } from './database.ts'

if (existsSync('.env')) process.loadEnvFile()
const db = database()

if (process.argv.includes('--sync')) {
  try {
    await db.sync()
    console.log('Portfolio content synced to MongoDB.')
  } finally {
    await db.close()
  }
} else {
  const app = express()
  app.disable('x-powered-by')
  app.use('/api', createApi(db.read))
  app.use(express.static(resolve('dist'), { dotfiles: 'deny' }))
  const port = Number(process.env.PORT || 3000)
  const host = process.env.HOST || '127.0.0.1'
  const server = app.listen(port, host, () => console.log(`Portfolio running at http://${host}:${port}`))
  function shutdown() {
    server.close(() => { void db.close() })
  }
  process.once('SIGINT', shutdown)
  process.once('SIGTERM', shutdown)
}
