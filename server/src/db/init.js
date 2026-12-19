import 'dotenv/config'
import { pool } from './pool.js'
import { migrate } from './migrate.js'
import { hashPassword } from '../security/passwords.js'

async function initializeAdminFromEnvironment() {
  const admin = {
    fullName: process.env.ADMIN_FULL_NAME?.trim() || '',
    email: process.env.ADMIN_EMAIL?.trim().toLowerCase() || '',
    password: process.env.ADMIN_PASSWORD || '',
  }
  const supplied = Object.values(admin).filter(Boolean).length
  if (supplied === 0) {
    console.log('Admin account bootstrap skipped; fill all ADMIN_* values in .env to create it.')
    return
  }
  if (supplied !== Object.keys(admin).length) throw new Error('Fill ADMIN_FULL_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD together.')
  if (admin.password.length < 8 || admin.password.length > 128) throw new Error('ADMIN_PASSWORD must be between 8 and 128 characters.')

  const passwordHash = await hashPassword(admin.password)
  await pool.query(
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

try {
  await migrate()
  await initializeAdminFromEnvironment()
  const { rows } = await pool.query(`
    SELECT
      (SELECT COUNT(*)::int FROM profile) AS profiles,
      (SELECT COUNT(*)::int FROM skills) AS skills,
      (SELECT COUNT(*)::int FROM social_links WHERE is_visible = TRUE) AS social_links,
      (SELECT COUNT(*)::int FROM users) AS users`)

  if (rows[0].profiles === 0) throw new Error('No profile row was initialized.')
  console.log('Database initialization complete.')
  console.log(`Profile rows: ${rows[0].profiles}; skills: ${rows[0].skills}; social link slots: ${rows[0].social_links}; accounts: ${rows[0].users}.`)
} catch (error) {
  console.error('Database initialization failed:', error.message)
  process.exitCode = 1
} finally {
  await pool.end()
}
