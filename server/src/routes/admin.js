import { createNotification, previewText } from '../services/notifications.js'

const replySchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['reply'],
    properties: {
      reply: { type: 'string', minLength: 1, maxLength: 3000 },
    },
  },
}

const socialCreateSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['platform'],
    properties: {
      platform: { type: 'string', minLength: 2, maxLength: 40 },
      url: { type: 'string', maxLength: 1000 },
      username: { type: 'string', maxLength: 120 },
      isVisible: { type: 'boolean' },
      sortOrder: { type: 'integer', minimum: 0, maximum: 999 },
    },
  },
}

const socialUpdateSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    properties: {
      platform: { type: 'string', minLength: 2, maxLength: 40 },
      url: { type: 'string', maxLength: 1000 },
      username: { type: 'string', maxLength: 120 },
      isVisible: { type: 'boolean' },
      sortOrder: { type: 'integer', minimum: 0, maximum: 999 },
    },
  },
}

function normalizeSocialUrl(raw) {
  const val = String(raw ?? '').trim()
  if (!val) return null
  if (/^(https?:\/\/|mailto:)/i.test(val)) return val
  if (val.includes('@') && !val.includes('/') && !val.includes(' ')) return `mailto:${val}`
  return `https://${val}`
}

export default async function adminRoutes(app) {
  function ensureAdmin(request, reply) {
    if (request.authUser.role !== 'admin') {
      reply.code(403).send({ error: 'Access denied.' })
      return false
    }
    return true
  }

  app.get('/admin/stats', { preHandler: app.authenticate }, async (request, reply) => {
    if (!ensureAdmin(request, reply)) return
    try {
      const [usersR, messagesR, ordersR, chatR, socialR] = await Promise.all([
        app.pg.query(`SELECT COUNT(*)::int AS total FROM users`),
        app.pg.query(`SELECT
          COUNT(*)::int AS total,
          COUNT(*) FILTER (WHERE status = 'new')::int AS unread,
          COUNT(*) FILTER (WHERE status != 'replied')::int AS pending
          FROM contact_messages`),
        app.pg.query(`SELECT
          COUNT(*)::int AS total,
          COUNT(*) FILTER (WHERE status IN ('new', 'reviewing', 'quoted'))::int AS pending,
          COUNT(*) FILTER (WHERE status IN ('approved', 'accepted'))::int AS approved,
          COUNT(*) FILTER (WHERE status IN ('rejected', 'declined'))::int AS rejected,
          COUNT(*) FILTER (WHERE status = 'completed')::int AS completed
          FROM website_requests`),
        app.pg.query(`SELECT COUNT(DISTINCT cm.client_user_id)::int AS unread_threads
          FROM chat_messages cm
          WHERE cm.sender_role = 'user' AND cm.is_read_by_admin = FALSE
            AND EXISTS (
              SELECT 1 FROM website_requests wr
              WHERE wr.user_id = cm.client_user_id AND wr.status IN ('approved', 'accepted')
            )`),
        app.pg.query(`SELECT COUNT(*)::int AS total FROM social_links`),
      ])
      return {
        users: usersR.rows[0].total,
        messages: messagesR.rows[0].total,
        unreadMessages: messagesR.rows[0].unread,
        unrepliedMessages: messagesR.rows[0].pending,
        orders: ordersR.rows[0].total,
        pendingOrders: ordersR.rows[0].pending,
        approvedOrders: ordersR.rows[0].approved,
        rejectedOrders: ordersR.rows[0].rejected,
        completedOrders: ordersR.rows[0].completed,
        unreadChatThreads: chatR.rows[0].unread_threads,
        socialLinks: socialR.rows[0].total,
      }
    } catch (error) {
      app.log.error(error, 'Could not load admin stats')
      return reply.code(503).send({ error: 'Admin overview is temporarily unavailable.' })
    }
  })

  app.get('/admin/users', { preHandler: app.authenticate }, async (request, reply) => {
    if (!ensureAdmin(request, reply)) return
    try {
      const { rows } = await app.pg.query(
        `SELECT u.id, u.full_name AS "fullName", u.email, u.mobile_number AS "mobileNumber",
          u.role, u.created_at AS "createdAt", u.updated_at AS "updatedAt",
          (SELECT COUNT(*)::int FROM website_requests wr WHERE wr.user_id = u.id) AS "ordersCount",
          (SELECT COUNT(*)::int FROM website_requests wr WHERE wr.user_id = u.id AND wr.status IN ('approved', 'accepted')) AS "approvedOrdersCount",
          (SELECT COUNT(*)::int FROM contact_messages cm WHERE cm.user_id = u.id OR lower(cm.email) = lower(u.email)) AS "messagesCount"
         FROM users u
         ORDER BY u.created_at DESC`,
      )
      return { users: rows }
    } catch (error) {
      app.log.error(error, 'Could not load users for admin')
      return reply.code(503).send({ error: 'Users list is temporarily unavailable.' })
    }
  })

  app.get('/admin/messages', { preHandler: app.authenticate }, async (request, reply) => {
    if (!ensureAdmin(request, reply)) return
    try {
      const { rows } = await app.pg.query(
        `SELECT cm.id, cm.name, cm.email, cm.subject, cm.message, cm.status,
          cm.admin_reply AS "adminReply", cm.replied_at AS "repliedAt", cm.created_at AS "createdAt",
          u.id AS "userId", u.full_name AS "userFullName", u.email AS "userEmail",
          u.mobile_number AS "userMobile", u.role AS "userRole", u.created_at AS "userJoinedAt"
         FROM contact_messages cm
         LEFT JOIN users u ON u.id = cm.user_id OR (cm.user_id IS NULL AND lower(u.email) = lower(cm.email))
         ORDER BY cm.created_at DESC`,
      )
      return { messages: rows }
    } catch (error) {
      app.log.error(error, 'Could not load contact messages for admin')
      return reply.code(503).send({ error: 'Contact messages are temporarily unavailable.' })
    }
  })

  app.post('/admin/messages/:id/reply', { schema: replySchema, preHandler: app.authenticate }, async (request, reply) => {
    if (!ensureAdmin(request, reply)) return
    const messageId = Number(request.params.id)
    if (!Number.isInteger(messageId) || messageId <= 0) return reply.code(400).send({ error: 'Invalid message ID.' })
    const replyText = request.body.reply.trim()
    if (!replyText) return reply.code(400).send({ error: 'Enter a reply message.' })

    try {
      const { rows } = await app.pg.query(
        `UPDATE contact_messages
         SET status = 'replied', admin_reply = $1, replied_at = NOW(), replied_by = $2
         WHERE id = $3
         RETURNING id, user_id, email, subject, status, admin_reply AS "adminReply", replied_at AS "repliedAt"`,
        [replyText, request.authUser.id, messageId],
      )
      const msg = rows[0]
      if (!msg) return reply.code(404).send({ error: 'Contact message not found.' })

      let recipientId = msg.user_id
      if (!recipientId) {
        const lookup = await app.pg.query(`SELECT id FROM users WHERE lower(email) = lower($1) LIMIT 1`, [msg.email])
        recipientId = lookup.rows[0]?.id || null
      }

      if (recipientId) {
        await createNotification(app.pg, {
          userId: recipientId,
          category: 'messages',
          title: 'Bhram replied to your message',
          body: `Re: "${msg.subject}" — ${previewText(replyText, 400)}`,
          actionUrl: '/notifications?tab=messages',
          metadata: { messageId: String(msg.id), subject: msg.subject },
        })
      }

      return { message: msg }
    } catch (error) {
      app.log.error(error, 'Could not reply to contact message')
      return reply.code(503).send({ error: 'Could not send your reply.' })
    }
  })

  app.patch('/admin/messages/:id/read', { preHandler: app.authenticate }, async (request, reply) => {
    if (!ensureAdmin(request, reply)) return
    const messageId = Number(request.params.id)
    if (!Number.isInteger(messageId) || messageId <= 0) return reply.code(400).send({ error: 'Invalid message ID.' })
    try {
      const { rows } = await app.pg.query(
        `UPDATE contact_messages
         SET status = CASE WHEN status = 'new' THEN 'read' ELSE status END,
             read_at = COALESCE(read_at, NOW())
         WHERE id = $1
         RETURNING id, status, read_at AS "readAt"`,
        [messageId],
      )
      if (!rows[0]) return reply.code(404).send({ error: 'Contact message not found.' })
      return { message: rows[0] }
    } catch (error) {
      app.log.error(error, 'Could not mark contact message read')
      return reply.code(503).send({ error: 'Could not update message.' })
    }
  })

  app.post('/admin/messages/read-all', { preHandler: app.authenticate }, async (request, reply) => {
    if (!ensureAdmin(request, reply)) return
    try {
      const result = await app.pg.query(
        `UPDATE contact_messages
         SET status = 'read', read_at = NOW()
         WHERE status = 'new'`,
      )
      return { ok: true, updated: result.rowCount }
    } catch (error) {
      app.log.error(error, 'Could not mark all messages read')
      return reply.code(503).send({ error: 'Could not update messages.' })
    }
  })

  app.delete('/admin/messages/:id', { preHandler: app.authenticate }, async (request, reply) => {
    if (!ensureAdmin(request, reply)) return
    const messageId = Number(request.params.id)
    if (!Number.isInteger(messageId) || messageId <= 0) return reply.code(400).send({ error: 'Invalid message ID.' })
    try {
      const { rows } = await app.pg.query(`DELETE FROM contact_messages WHERE id = $1 RETURNING id`, [messageId])
      if (!rows[0]) return reply.code(404).send({ error: 'Contact message not found.' })
      return { ok: true, id: rows[0].id }
    } catch (error) {
      app.log.error(error, 'Could not delete contact message')
      return reply.code(503).send({ error: 'Could not delete message.' })
    }
  })

  app.delete('/admin/messages', { preHandler: app.authenticate }, async (request, reply) => {
    if (!ensureAdmin(request, reply)) return
    try {
      const result = await app.pg.query(`DELETE FROM contact_messages`)
      return { ok: true, deleted: result.rowCount }
    } catch (error) {
      app.log.error(error, 'Could not clear contact messages')
      return reply.code(503).send({ error: 'Could not clear messages.' })
    }
  })

  app.get('/admin/social-links', { preHandler: app.authenticate }, async (request, reply) => {
    if (!ensureAdmin(request, reply)) return
    try {
      const { rows } = await app.pg.query(
        `SELECT id, platform, url, username, is_visible AS "isVisible", sort_order AS "sortOrder"
         FROM social_links
         ORDER BY sort_order ASC, id ASC`,
      )
      return { socialLinks: rows }
    } catch (error) {
      app.log.error(error, 'Could not load social links')
      return reply.code(503).send({ error: 'Social links are temporarily unavailable.' })
    }
  })

  app.post('/admin/social-links', { schema: socialCreateSchema, preHandler: app.authenticate }, async (request, reply) => {
    if (!ensureAdmin(request, reply)) return
    const platform = request.body.platform.trim().toLowerCase().replace(/\s+/g, '-')
    const url = normalizeSocialUrl(request.body.url)
    const username = (request.body.username || '').trim() || null
    const isVisible = request.body.isVisible ?? true
    const sortOrder = request.body.sortOrder ?? 10
    try {
      const { rows } = await app.pg.query(
        `INSERT INTO social_links (platform, url, username, is_visible, sort_order)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, platform, url, username, is_visible AS "isVisible", sort_order AS "sortOrder"`,
        [platform, url, username, isVisible, sortOrder],
      )
      return reply.code(201).send({ socialLink: rows[0] })
    } catch (error) {
      if (error.code === '23505') return reply.code(409).send({ error: `A "${platform}" social link already exists.` })
      app.log.error(error, 'Could not create social link')
      return reply.code(503).send({ error: 'Could not add social link.' })
    }
  })

  app.patch('/admin/social-links/:id', { schema: socialUpdateSchema, preHandler: app.authenticate }, async (request, reply) => {
    if (!ensureAdmin(request, reply)) return
    const id = Number(request.params.id)
    if (!Number.isInteger(id) || id <= 0) return reply.code(400).send({ error: 'Invalid social link ID.' })

    const updates = []
    const values = []
    if (request.body.platform !== undefined) {
      values.push(request.body.platform.trim().toLowerCase().replace(/\s+/g, '-'))
      updates.push(`platform = $${values.length}`)
    }
    if (request.body.url !== undefined) {
      values.push(normalizeSocialUrl(request.body.url))
      updates.push(`url = $${values.length}`)
    }
    if (request.body.username !== undefined) {
      values.push((request.body.username || '').trim() || null)
      updates.push(`username = $${values.length}`)
    }
    if (request.body.isVisible !== undefined) {
      values.push(request.body.isVisible)
      updates.push(`is_visible = $${values.length}`)
    }
    if (request.body.sortOrder !== undefined) {
      values.push(request.body.sortOrder)
      updates.push(`sort_order = $${values.length}`)
    }
    if (updates.length === 0) return reply.code(400).send({ error: 'No fields provided to update.' })

    values.push(id)
    try {
      const { rows } = await app.pg.query(
        `UPDATE social_links
         SET ${updates.join(', ')}
         WHERE id = $${values.length}
         RETURNING id, platform, url, username, is_visible AS "isVisible", sort_order AS "sortOrder"`,
        values,
      )
      if (!rows[0]) return reply.code(404).send({ error: 'Social link not found.' })
      return { socialLink: rows[0] }
    } catch (error) {
      if (error.code === '23505') return reply.code(409).send({ error: 'That platform name already exists.' })
      app.log.error(error, 'Could not update social link')
      return reply.code(503).send({ error: 'Could not update social link.' })
    }
  })

  app.delete('/admin/social-links/:id', { preHandler: app.authenticate }, async (request, reply) => {
    if (!ensureAdmin(request, reply)) return
    const id = Number(request.params.id)
    if (!Number.isInteger(id) || id <= 0) return reply.code(400).send({ error: 'Invalid social link ID.' })
    try {
      const { rows } = await app.pg.query(`DELETE FROM social_links WHERE id = $1 RETURNING id`, [id])
      if (!rows[0]) return reply.code(404).send({ error: 'Social link not found.' })
      return { ok: true, id: rows[0].id }
    } catch (error) {
      app.log.error(error, 'Could not delete social link')
      return reply.code(503).send({ error: 'Could not delete social link.' })
    }
  })
}

