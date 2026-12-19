import 'dotenv/config'
import { buildApp } from './app.js'
import { migrate } from './db/migrate.js'

const port = Number(process.env.PORT || 3001)
const isProduction = process.env.NODE_ENV === 'production' || Boolean(process.env.RENDER)
const host = process.env.HOST || (isProduction ? '0.0.0.0' : '127.0.0.1')

try {
  await migrate()
  const app = buildApp()
  await app.listen({ port, host })
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, async () => {
      await app.close()
      process.exit(0)
    })
  }
} catch (error) {
  console.error('API startup failed:', error)
  process.exit(1)
}
