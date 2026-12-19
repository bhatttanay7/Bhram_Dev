import 'dotenv/config'
import { readFile, readdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { pool } from './pool.js'

const migrationsDirectory = fileURLToPath(new URL('../../migrations/', import.meta.url))

export async function migrate() {
  await pool.query(`CREATE TABLE IF NOT EXISTS schema_migrations (
    filename TEXT PRIMARY KEY,
    applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
  )`)
  const { rows: applied } = await pool.query('SELECT filename FROM schema_migrations')
  const appliedFiles = new Set(applied.map(({ filename }) => filename))
  const files = (await readdir(migrationsDirectory)).filter((file) => file.endsWith('.sql')).sort()

  for (const filename of files) {
    if (appliedFiles.has(filename)) continue
    const sql = await readFile(path.join(migrationsDirectory, filename), 'utf8')
    const client = await pool.connect()
    try {
      await client.query('BEGIN')
      await client.query(sql)
      await client.query('INSERT INTO schema_migrations (filename) VALUES ($1)', [filename])
      await client.query('COMMIT')
      console.log(`Applied ${filename}`)
    } catch (error) {
      await client.query('ROLLBACK')
      throw error
    } finally {
      client.release()
    }
  }
}

const isDirectRun = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)
if (isDirectRun) {
  try {
    await migrate()
    console.log('Database migrations are up to date.')
  } catch (error) {
    console.error('Database migration failed:', error.message)
    process.exitCode = 1
  } finally {
    await pool.end()
  }
}
