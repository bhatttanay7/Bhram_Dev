import 'dotenv/config'
import pg from 'pg'

const { Pool } = pg
const connectionString = process.env.DATABASE_URL

if (!connectionString) {
  throw new Error('DATABASE_URL is missing. Set DATABASE_URL to your Neon or local PostgreSQL connection string.')
}

function resolveSslConfig(url) {
  if (process.env.DATABASE_SSL === 'true') return { rejectUnauthorized: false }
  if (process.env.DATABASE_SSL === 'false') {
    const requiresTls = /neon\.tech|sslmode=(require|verify-ca|verify-full|no-verify)/i.test(url)
    return requiresTls ? { rejectUnauthorized: false } : false
  }
  if (/neon\.tech|sslmode=(require|verify-ca|verify-full|no-verify)|render\.com|supabase\.co/i.test(url)) {
    return { rejectUnauthorized: false }
  }
  return undefined
}

export const pool = new Pool({
  connectionString,
  ssl: resolveSslConfig(connectionString),
  max: Number(process.env.DATABASE_POOL_SIZE || 10),
  idleTimeoutMillis: 30_000,
  connectionTimeoutMillis: 15_000,
})

pool.on('error', (error) => console.error('Unexpected PostgreSQL pool error:', error.message))
