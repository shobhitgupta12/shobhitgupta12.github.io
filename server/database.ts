import { MongoClient } from 'mongodb'
import { seed, type Portfolio } from '../src/data/portfolio.ts'
import { portfolioSchema } from './schema.ts'

export function database(uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/shobhit_portfolio') {
  const client = new MongoClient(uri, {
    serverSelectionTimeoutMS: 2500, maxPoolSize: 5, socketTimeoutMS: 4000,
  })
  const content = client.db().collection<{ _id: string, data: Portfolio }>('portfolio')
  const key = { _id: 'public-v1' }

  return {
    async read() {
      const item = await content.findOne(key)
      if (item) return portfolioSchema.parse(item.data)
      // Initialise an empty database without overwriting edits to an existing portfolio.
      const data = portfolioSchema.parse(seed)
      await content.updateOne(key, { $setOnInsert: { data } }, { upsert: true })
      return data
    },
    async sync() {
      const data = portfolioSchema.parse(seed)
      await content.updateOne(key, { $set: { data } }, { upsert: true })
    },
    close: () => client.close(),
  }
}
