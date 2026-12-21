import { createNotification, notifyAdmins, previewText } from '../services/notifications.js'

const messageSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['body'],
    properties: {
      body: { type: 'string', minLength: 1, maxLength: 3000 },
    },
  },
}

async function getClientChatAccess(pg, userId) {
  const [{ rows: approvedRows }, { rows: latestRows }, { rows: unreadRows }] = await Promise.all([
    pg.query(
      `SELECT id, title, status, decided_at AS "decidedAt", created_at AS "createdAt"
       FROM website_requests
       WHERE user_id = $1 AND status IN ('approved', 'accepted')
       ORDER BY COALESCE(decided_at, created_at) DESC
       LIMIT 1`,
      [userId],
    ),
    pg.query(
      `SELECT id, title, status, admin_note AS "bhramNote", decided_at AS "decidedAt", created_at AS "createdAt"
       FROM website_requests
       WHERE user_id = $1
       ORDER BY created_at DESC
       LIMIT 1`,
      [userId],
    ),
    pg.query(
      `SELECT COUNT(*)::int AS count
       FROM chat_messages
       WHERE client_user_id = $1 AND sender_role = 'admin' AND is_read_by_client = FALSE`,
      [userId],
    ),
  ])
  return {
    unlocked: Boolean(approvedRows[0]),
    approvedOrder: approvedRows[0] || null,
    latestOrder: latestRows[0] || null,
    unreadCount: unreadRows[0]?.count || 0,
  }
}

export default async function chatRoutes(app) {
  app.get('/chat/status', { preHandler: app.authenticate }, async (request, reply) => {
    try {
      if (request.authUser.role === 'admin') {
        return { unlocked: true, isBhram: true, approvedOrder: null, latestOrder: null, unreadCount: 0 }
      }
      const access = await getClientChatAccess(app.pg, request.authUser.id)
      return { ...access, isBhram: false }
    } catch (error) {
      app.log.error(error, 'Could not check chat status')
      return reply.code(503).send({ error: 'Chat status is temporarily unavailable.' })
    }
  })

  app.get('/chat/messages', { preHandler: app.authenticate }, async (request, reply) => {
    try {
      const access = await getClientChatAccess(app.pg, request.authUser.id)
      if (!access.unlocked) {
        return reply.code(403).send({
          error: 'Chat with Bhram unlocks once you submit a website order request and Bhram approves it.',
          unlocked: false,
        })
      }

      const { rows } = await app.pg.query(
        `SELECT id, sender_role AS "senderRole", body, created_at AS "createdAt"
         FROM chat_messages
         WHERE client_user_id = $1
         ORDER BY created_at ASC`,
        [request.authUser.id],
      )

      await app.pg.query(
        `UPDATE chat_messages SET is_read_by_client = TRUE
         WHERE client_user_id = $1 AND sender_role = 'admin' AND is_read_by_client = FALSE`,
        [request.authUser.id],
      )

      return { unlocked: true, approvedOrder: access.approvedOrder, messages: rows }
    } catch (error) {
      app.log.error(error, 'Could not load chat messages')
      return reply.code(503).send({ error: 'Messages are temporarily unavailable.' })
    }
  })

  app.post('/chat/messages', {
    schema: messageSchema,
    preHandler: app.authenticate,
    config: { rateLimit: { max: 30, timeWindow: '1 minute' } },
  }, async (request, reply) => {
    const body = request.body.body.trim()
    if (!body) return reply.code(400).send({ error: 'Write a message first.' })

    try {
      const access = await getClientChatAccess(app.pg, request.authUser.id)
      if (!access.unlocked) {
        return reply.code(403).send({
          error: 'Chat with Bhram unlocks once Bhram approves your website order request.',
        })
      }

      const { rows } = await app.pg.query(
        `INSERT INTO chat_messages (client_user_id, sender_user_id, sender_role, body, is_read_by_client, is_read_by_admin)
         VALUES ($1, $1, 'user', $2, TRUE, FALSE)
         RETURNING id, sender_role AS "senderRole", body, created_at AS "createdAt"`,
        [request.authUser.id, body],
      )

      await notifyAdmins(app.pg, {
        category: 'chat',
        title: `New chat from ${request.authUser.full_name}`,
        body: previewText(body, 140),
        actionUrl: `/admin/chat?client=${request.authUser.id}`,
        metadata: { clientUserId: String(request.authUser.id), messageId: String(rows[0].id) },
      })

      return reply.code(201).send({ message: rows[0] })
    } catch (error) {
      app.log.error(error, 'Could not send chat message')
      return reply.code(503).send({ error: 'Could not send your message.' })
    }
  })

  app.get('/admin/chat/threads', { preHandler: app.authenticate }, async (request, reply) => {
    if (request.authUser.role !== 'admin') return reply.code(403).send({ error: 'Access denied.' })
    try {
      const { rows } = await app.pg.query(
        `SELECT u.id AS "clientUserId", u.full_name AS "clientName", u.email AS "clientEmail",
          u.mobile_number AS "clientMobile",
          (SELECT wr.title FROM website_requests wr
           WHERE wr.user_id = u.id AND wr.status IN ('approved', 'accepted')
           ORDER BY COALESCE(wr.decided_at, wr.created_at) DESC LIMIT 1) AS "latestOrderTitle",
          (SELECT cm.body FROM chat_messages cm WHERE cm.client_user_id = u.id ORDER BY cm.created_at DESC LIMIT 1) AS "lastMessage",
          (SELECT cm.sender_role FROM chat_messages cm WHERE cm.client_user_id = u.id ORDER BY cm.created_at DESC LIMIT 1) AS "lastSenderRole",
          (SELECT cm.created_at FROM chat_messages cm WHERE cm.client_user_id = u.id ORDER BY cm.created_at DESC LIMIT 1) AS "lastMessageAt",
          (SELECT COUNT(*)::int FROM chat_messages cm WHERE cm.client_user_id = u.id AND cm.sender_role = 'user' AND cm.is_read_by_admin = FALSE) AS "unreadCount"
         FROM users u
         WHERE EXISTS (
           SELECT 1 FROM website_requests wr
           WHERE wr.user_id = u.id AND wr.status IN ('approved', 'accepted')
         )
         ORDER BY COALESCE(
           (SELECT MAX(cm.created_at) FROM chat_messages cm WHERE cm.client_user_id = u.id),
           (SELECT MAX(COALESCE(wr.decided_at, wr.created_at)) FROM website_requests wr WHERE wr.user_id = u.id AND wr.status IN ('approved', 'accepted'))
         ) DESC`,
      )
      return { threads: rows }
    } catch (error) {
      app.log.error(error, 'Could not load admin chat threads')
      return reply.code(503).send({ error: 'Chat threads are temporarily unavailable.' })
    }
  })

  app.get('/admin/chat/:clientUserId', { preHandler: app.authenticate }, async (request, reply) => {
    if (request.authUser.role !== 'admin') return reply.code(403).send({ error: 'Access denied.' })
    const clientUserId = Number(request.params.clientUserId)
    if (!Number.isInteger(clientUserId) || clientUserId <= 0) return reply.code(400).send({ error: 'Invalid user ID.' })
    try {
      const [{ rows: userRows }, { rows: messages }] = await Promise.all([
        app.pg.query(
          `SELECT id, full_name AS "fullName", email, mobile_number AS "mobileNumber"
           FROM users WHERE id = $1 LIMIT 1`,
          [clientUserId],
        ),
        app.pg.query(
          `SELECT id, sender_role AS "senderRole", body, created_at AS "createdAt"
           FROM chat_messages WHERE client_user_id = $1 ORDER BY created_at ASC`,
          [clientUserId],
        ),
      ])
      if (!userRows[0]) return reply.code(404).send({ error: 'Client not found.' })

      await app.pg.query(
        `UPDATE chat_messages SET is_read_by_admin = TRUE
         WHERE client_user_id = $1 AND sender_role = 'user' AND is_read_by_admin = FALSE`,
        [clientUserId],
      )

      return { client: userRows[0], messages }
    } catch (error) {
      app.log.error(error, 'Could not load client chat')
      return reply.code(503).send({ error: 'Could not load conversation.' })
    }
  })

  app.post('/admin/chat/:clientUserId', {
    schema: messageSchema,
    preHandler: app.authenticate,
  }, async (request, reply) => {
    if (request.authUser.role !== 'admin') return reply.code(403).send({ error: 'Access denied.' })
    const clientUserId = Number(request.params.clientUserId)
    if (!Number.isInteger(clientUserId) || clientUserId <= 0) return reply.code(400).send({ error: 'Invalid user ID.' })
    const body = request.body.body.trim()
    if (!body) return reply.code(400).send({ error: 'Write a message first.' })

    try {
      const { rows } = await app.pg.query(
        `INSERT INTO chat_messages (client_user_id, sender_user_id, sender_role, body, is_read_by_client, is_read_by_admin)
         VALUES ($1, $2, 'admin', $3, FALSE, TRUE)
         RETURNING id, sender_role AS "senderRole", body, created_at AS "createdAt"`,
        [clientUserId, request.authUser.id, body],
      )

      await createNotification(app.pg, {
        userId: clientUserId,
        category: 'chat',
        title: 'New message from Bhram',
        body: previewText(body, 140),
        actionUrl: '/chat',
        metadata: { messageId: String(rows[0].id) },
      })

      return reply.code(201).send({ message: rows[0] })
    } catch (error) {
      app.log.error(error, 'Could not send message to client')
      return reply.code(503).send({ error: 'Could not send message.' })
    }
  })
}

