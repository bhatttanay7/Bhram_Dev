import { pool } from './pool.js'

try {
  const { rowCount } = await pool.query("SELECT COUNT(*)::int AS count FROM profile WHERE id = 1")
  if (!rowCount) throw new Error('Profile table is missing. Run npm run db:migrate first.')
  console.log('Initial content is inserted by migration 002; no additional seed data is required.')
} catch (error) {
  console.error('Database seed check failed:', error.message)
  process.exitCode = 1
} finally {
  await pool.end()
}
