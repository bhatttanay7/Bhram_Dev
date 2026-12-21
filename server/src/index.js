import 'dotenv/config'
import { buildApp } from './app.js'
import { initializeDatabase } from './db/init.js'
import { pool } from './db/pool.js'

const port = Number(process.env.PORT || 3001)
const isProduction = process.env.NODE_ENV === 'production' || Boolean(process.env.RENDER)
const host = process.env.HOST || (isProduction ? '0.0.0.0' : '127.0.0.1')

try {
  const summary = await initializeDatabase(pool)
  console.log(
    `Database ready — profiles: ${summary.profiles}, projects: ${summary.projects}, skills: ${summary.skills}, social links: ${summary.social_links}, accounts: ${summary.users}.`,
  )
  const app = buildApp()
  await app.listen({ port, host })
  for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, async () => {
      await app.close()
      await pool.end()
      process.exit(0)
    })
  }
} catch (error) {
  console.error('API startup failed:', error)
  process.exit(1)
}
