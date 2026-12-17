import express from 'express'
import type { Portfolio } from '../src/data/portfolio.ts'

export function createApi(read: () => Promise<Portfolio>) {
  const api = express()
  api.disable('x-powered-by')
  api.get('/portfolio', async (_req, res) => {
    res.set('Cache-Control', 'no-store')
    try {
      res.json(await read())
    } catch (error) {
      console.error('Portfolio unavailable:', error instanceof Error ? error.name : 'Database error')
      res.status(503).json({ error: 'Portfolio temporarily unavailable' })
    }
  })
  api.use((_req, res) => { res.status(404).json({ error: 'Not found' }) })
  return api
}
