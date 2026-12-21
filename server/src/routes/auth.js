import { hashPassword, verifyPassword } from '../security/passwords.js'
import { createNotification, describeClientContext, notifyAdmins } from '../services/notifications.js'

const sessionCookie = 'bhram_session'
const authRateLimit = { max: 8, timeWindow: '1 minute' }

const registerSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['fullName', 'mobileNumber', 'email', 'password'],
    properties: {
      fullName: { type: 'string', minLength: 1, maxLength: 120 },
      mobileNumber: { type: 'string', minLength: 9, maxLength: 16, pattern: '^\\+[1-9][0-9]{7,14}$' },
      email: { type: 'string', format: 'email', maxLength: 254 },
      password: { type: 'string', minLength: 8, maxLength: 128 },
    },
  },
}

const loginSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['email', 'password'],
    properties: {
      email: { type: 'string', format: 'email', maxLength: 254 },
      password: { type: 'string', minLength: 1, maxLength: 128 },
    },
  },
}

function publicUser(row) {
  return { id: row.id, fullName: row.full_name, mobileNumber: row.mobile_number || null, email: row.email, role: row.role }
}

async function startSession(reply, user) {
  const token = await reply.jwtSign({ sub: String(user.id), role: user.role })
  reply.setCookie(sessionCookie, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production' || process.env.RENDER === 'true',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 12,
  })
}

export default async function authRoutes(app) {
  app.post('/auth/register', { schema: registerSchema, config: { rateLimit: authRateLimit } }, async (request, reply) => {
    const fullName = request.body.fullName.trim()
    const mobileNumber = request.body.mobileNumber.trim()
    const email = request.body.email.trim().toLowerCase()
    if (!fullName) return reply.code(400).send({ error: 'Enter your full name.' })

    try {
      const passwordHash = await hashPassword(request.body.password)
      const { rows } = await app.pg.query(
        `INSERT INTO users (full_name, mobile_number, email, password_hash)
         VALUES ($1, $2, $3, $4)
         RETURNING id, full_name, mobile_number, email, role`,
        [fullName, mobileNumber, email, passwordHash],
      )
      const user = rows[0]
      const { time, ip } = describeClientContext(request)

      await notifyAdmins(app.pg, {
        category: 'registration',
        title: 'New user registered',
        body: `${fullName} (${email} · ${mobileNumber}) created an account on ${time}.`,
        actionUrl: '/admin/users',
        metadata: { registeredUserId: String(user.id), email, mobileNumber },
      })

      await createNotification(app.pg, {
        userId: user.id,
        category: 'security',
        title: 'Welcome to Bhram Dev',
        body: `Your account was created on ${time} from IP ${ip}. You will be notified here about sign-ins, messages, orders, and chat updates from Bhram.`,
        actionUrl: '/notifications?tab=security',
      })

      await startSession(reply, user)
      return reply.code(201).send({ user: publicUser(user) })
    } catch (error) {
      if (error.code === '23505') return reply.code(409).send({ error: 'An account with this email or mobile number already exists.' })
      app.log.error(error, 'Could not create account')
      return reply.code(503).send({ error: 'Registration is temporarily unavailable.' })
    }
  })

  app.post('/auth/login', { schema: loginSchema, config: { rateLimit: authRateLimit } }, async (request, reply) => {
    const email = request.body.email.trim().toLowerCase()
    const { time, ip } = describeClientContext(request)
    try {
      const { rows } = await app.pg.query(
        `SELECT id, full_name, mobile_number, email, role, password_hash FROM users WHERE email = $1 LIMIT 1`,
        [email],
      )
      const user = rows[0]
      if (!user || !(await verifyPassword(request.body.password, user.password_hash))) {
        if (user) {
          await createNotification(app.pg, {
            userId: user.id,
            category: 'security',
            title: 'Failed sign-in attempt',
            body: `Someone tried signing in to your account (${email}) on ${time} from IP ${ip} with an incorrect password.`,
            actionUrl: '/notifications?tab=security',
            metadata: { ip, outcome: 'failed' },
          })
        }
        return reply.code(401).send({ error: 'Email or password is incorrect.' })
      }

      await createNotification(app.pg, {
        userId: user.id,
        category: 'security',
        title: 'Successful sign-in',
        body: `You signed in to your account on ${time} from IP ${ip}. If this wasn't you, contact Bhram right away.`,
        actionUrl: '/notifications?tab=security',
        metadata: { ip, outcome: 'success' },
      })

      await startSession(reply, user)
      return { user: publicUser(user) }
    } catch (error) {
      app.log.error(error, 'Could not log in')
      return reply.code(503).send({ error: 'Login is temporarily unavailable.' })
    }
  })

  app.get('/auth/me', async (request, reply) => {
    try {
      const token = request.cookies[sessionCookie]
      if (!token) return reply.code(401).send({ error: 'You are not logged in.' })
      const { sub } = app.jwt.verify(token)
      const { rows } = await app.pg.query(
        'SELECT id, full_name, mobile_number, email, role FROM users WHERE id = $1',
        [sub],
      )
      if (!rows[0]) return reply.code(401).send({ error: 'This account is no longer available.' })
      return { user: publicUser(rows[0]) }
    } catch {
      return reply.code(401).send({ error: 'Your session has expired. Please log in again.' })
    }
  })

  app.post('/auth/logout', async (_request, reply) => {
    reply.clearCookie(sessionCookie, { path: '/' })
    return { message: 'You have been logged out.' }
  })
}
