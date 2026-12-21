import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import Fastify from 'fastify'
import cors from '@fastify/cors'
import cookie from '@fastify/cookie'
import jwt from '@fastify/jwt'
import rateLimit from '@fastify/rate-limit'
import fastifyStatic from '@fastify/static'
import { pool } from './db/pool.js'
import homeRoutes from './routes/home.js'
import projectRoutes from './routes/projects.js'
import contactRoutes from './routes/contact.js'
import authRoutes from './routes/auth.js'
import orderRoutes from './routes/orders.js'
import notificationRoutes from './routes/notifications.js'
import adminRoutes from './routes/admin.js'
import chatRoutes from './routes/chat.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '../../dist')

export function buildApp() {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is required. Add a random secret to the environment before starting the API.')
  }
  const app = Fastify({ logger: true, bodyLimit: 16_384, trustProxy: true })
  app.decorate('pg', pool)

  const configuredOrigins = process.env.CORS_ORIGIN?.split(',').map((value) => value.trim()).filter(Boolean)
  const allowedOrigin = configuredOrigins?.length ? configuredOrigins : process.env.NODE_ENV === 'production' ? false : true
  app.register(cors, { origin: allowedOrigin, credentials: true })
  app.register(cookie)
  app.register(jwt, { secret: process.env.JWT_SECRET, sign: { expiresIn: '12h' } })
  app.register(rateLimit, { global: false })
  app.decorateRequest('authUser', null)
  app.decorate('authenticate', async (request, reply) => {
    const token = request.cookies?.bhram_session
    if (!token) return reply.code(401).send({ error: 'Please log in to continue.' })

    let payload
    try {
      payload = app.jwt.verify(token)
    } catch {
      return reply.code(401).send({ error: 'Your session has expired. Please log in again.' })
    }

    try {
      const { rows } = await pool.query(
        `SELECT id, full_name, mobile_number, email, role FROM users WHERE id = $1`,
        [payload.sub],
      )
      if (!rows[0]) return reply.code(401).send({ error: 'This account is no longer available.' })
      request.authUser = rows[0]
    } catch (error) {
      app.log.error(error, 'Could not authenticate the current user')
      return reply.code(503).send({ error: 'Authentication is temporarily unavailable.' })
    }
  })

  app.get('/api/health', async (_request, reply) => {
    try {
      await pool.query('SELECT 1')
      return { status: 'ok', database: 'connected' }
    } catch {
      return reply.code(503).send({ status: 'error', database: 'unavailable' })
    }
  })

  app.register(async (api) => {
    api.register(homeRoutes)
    api.register(projectRoutes)
    api.register(contactRoutes)
    api.register(authRoutes)
    api.register(orderRoutes)
    api.register(notificationRoutes)
    api.register(adminRoutes)
    api.register(chatRoutes)
  }, { prefix: '/api' })

  if (fs.existsSync(distDir)) {
    app.register(fastifyStatic, {
      root: distDir,
      prefix: '/',
      wildcard: false,
    })

    app.setNotFoundHandler((request, reply) => {
      if (request.url.startsWith('/api/')) {
        return reply.code(404).send({ error: 'API route not found.' })
      }
      return reply.sendFile('index.html')
    })
  }

  return app
}
