import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { createApi } from './server/api.ts'
import { database } from './server/database.ts'

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    {
      name: 'portfolio-api',
      configureServer(server) {
        const env = loadEnv(mode, process.cwd(), 'MONGODB_')
        const db = database(env.MONGODB_URI)
        server.middlewares.use('/api', createApi(db.read))
        server.httpServer?.once('close', () => { void db.close() })
      },
    },
  ],
  server: {
    fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/.git/**', '**/*.local/**'] },
  },
}))
