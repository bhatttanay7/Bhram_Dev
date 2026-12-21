import 'dotenv/config'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { pool } from './pool.js'
import { migrate } from './migrate.js'
import { hashPassword } from '../security/passwords.js'

export async function initializeAdminFromEnvironment(pg = pool) {
  const admin = {
    fullName: process.env.ADMIN_FULL_NAME?.trim() || '',
    email: process.env.ADMIN_EMAIL?.trim().toLowerCase() || '',
    password: process.env.ADMIN_PASSWORD || '',
  }
  const supplied = Object.values(admin).filter(Boolean).length
  if (supplied === 0) {
    console.log('Admin account bootstrap skipped; set ADMIN_FULL_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD to create it.')
    return
  }
  if (supplied !== Object.keys(admin).length) {
    throw new Error('Set ADMIN_FULL_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD together.')
  }
  if (admin.password.length < 8 || admin.password.length > 128) {
    throw new Error('ADMIN_PASSWORD must be between 8 and 128 characters.')
  }

  const passwordHash = await hashPassword(admin.password)
  await pg.query(
    `INSERT INTO users (full_name, email, password_hash, role)
     VALUES ($1, $2, $3, 'admin')
     ON CONFLICT (email) DO UPDATE SET
       full_name = EXCLUDED.full_name,
       password_hash = EXCLUDED.password_hash,
       role = 'admin',
       updated_at = NOW()`,
    [admin.fullName, admin.email, passwordHash],
  )
  console.log('Admin account is initialized from environment settings.')
}

export async function initializeDatabase(pg = pool) {
  await migrate()
  await initializeAdminFromEnvironment(pg)
  const { rows } = await pg.query(`
    SELECT
      (SELECT COUNT(*)::int FROM profile) AS profiles,
      (SELECT COUNT(*)::int FROM projects) AS projects,
      (SELECT COUNT(*)::int FROM skills) AS skills,
      (SELECT COUNT(*)::int FROM social_links) AS social_links,
      (SELECT COUNT(*)::int FROM users) AS users`)
  return rows[0]
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isDirectRun) {
  try {
    const summary = await initializeDatabase(pool)
    if (summary.profiles === 0) throw new Error('No profile row was initialized.')
    console.log('Database initialization complete (Neon / PostgreSQL ready).')
    console.log(
      `Profiles: ${summary.profiles}; projects: ${summary.projects}; skills: ${summary.skills}; social links: ${summary.social_links}; accounts: ${summary.users}.`,
    )
  } catch (error) {
    console.error('Database initialization failed:', error.message)
    process.exitCode = 1
  } finally {
    await pool.end()
  }
}
