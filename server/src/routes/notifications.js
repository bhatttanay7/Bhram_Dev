const validCategories = new Set(['security', 'registration', 'messages', 'orders', 'chat'])

export default async function notificationRoutes(app) {
  app.get('/notifications', { preHandler: app.authenticate }, async (request, reply) => {
    const rawCategory = String(request.query?.category || '').trim().toLowerCase()
    const category = validCategories.has(rawCategory) ? rawCategory : null
    try {
      const params = [request.authUser.id]
      let whereSql = 'WHERE user_id = $1'
      if (category) {
        params.push(category)
        whereSql += ' AND category = $2'
      }

      const [listResult, countsResult] = await Promise.all([
        app.pg.query(
          `SELECT id, category, title, body, action_url AS "actionUrl", metadata,
            is_read AS "isRead", created_at AS "createdAt"
           FROM notifications
           ${whereSql}
           ORDER BY created_at DESC
           LIMIT 120`,
          params,
        ),
        app.pg.query(
          `SELECT category,
            COUNT(*)::int AS total,
            COUNT(*) FILTER (WHERE is_read = FALSE)::int AS unread
           FROM notifications
           WHERE user_id = $1
           GROUP BY category`,
          [request.authUser.id],
        ),
      ])

      const countsByCategory = { security: 0, registration: 0, messages: 0, orders: 0, chat: 0 }
      const unreadByCategory = { security: 0, registration: 0, messages: 0, orders: 0, chat: 0 }
      let totalCount = 0
      let unreadCount = 0
      for (const row of countsResult.rows) {
        countsByCategory[row.category] = row.total
        unreadByCategory[row.category] = row.unread
        totalCount += row.total
        unreadCount += row.unread
      }

      return {
        notifications: listResult.rows,
        totalCount,
        unreadCount,
        countsByCategory,
        unreadByCategory,
      }
    } catch (error) {
      app.log.error(error, 'Could not load notifications')
      return reply.code(503).send({ error: 'Notifications are temporarily unavailable.' })
    }
  })

  app.get('/notifications/unread-count', { preHandler: app.authenticate }, async (request, reply) => {
    try {
      const isAdmin = request.authUser.role === 'admin'
      const [{ rows: notifRows }, { rows: orderRows }, { rows: chatRows }] = await Promise.all([
        app.pg.query(
          `SELECT COUNT(*)::int AS count FROM notifications WHERE user_id = $1 AND is_read = FALSE`,
          [request.authUser.id],
        ),
        isAdmin
          ? Promise.resolve({ rows: [{ count: 1 }] })
          : app.pg.query(
              `SELECT COUNT(*)::int AS count FROM website_requests WHERE user_id = $1 AND status IN ('approved', 'accepted')`,
              [request.authUser.id],
            ),
        isAdmin
          ? app.pg.query(`SELECT COUNT(*)::int AS count FROM chat_messages WHERE sender_role = 'user' AND is_read_by_admin = FALSE`)
          : app.pg.query(
              `SELECT COUNT(*)::int AS count FROM chat_messages WHERE client_user_id = $1 AND sender_role = 'admin' AND is_read_by_client = FALSE`,
              [request.authUser.id],
            ),
      ])

      return {
        unreadCount: notifRows[0]?.count || 0,
        chatUnlocked: (orderRows[0]?.count || 0) > 0,
        chatUnreadCount: chatRows[0]?.count || 0,
      }
    } catch (error) {
      app.log.error(error, 'Could not load unread notification count')
      return reply.code(503).send({ error: 'Temporarily unavailable.' })
    }
  })

  app.patch('/notifications/:id/read', { preHandler: app.authenticate }, async (request, reply) => {
    const id = Number(request.params.id)
    if (!Number.isInteger(id) || id <= 0) return reply.code(400).send({ error: 'Invalid notification ID.' })
    try {
      const { rows } = await app.pg.query(
        `UPDATE notifications SET is_read = TRUE
         WHERE id = $1 AND user_id = $2
         RETURNING id, is_read AS "isRead"`,
        [id, request.authUser.id],
      )
      if (!rows[0]) return reply.code(404).send({ error: 'Notification not found.' })
      return rows[0]
    } catch (error) {
      app.log.error(error, 'Could not mark notification read')
      return reply.code(503).send({ error: 'Could not update notification.' })
    }
  })

  app.post('/notifications/read-all', { preHandler: app.authenticate }, async (request, reply) => {
    const rawCategory = String(request.body?.category || '').trim().toLowerCase()
    const category = validCategories.has(rawCategory) ? rawCategory : null
    try {
      if (category) {
        await app.pg.query(
          `UPDATE notifications SET is_read = TRUE WHERE user_id = $1 AND category = $2 AND is_read = FALSE`,
          [request.authUser.id, category],
        )
      } else {
        await app.pg.query(
          `UPDATE notifications SET is_read = TRUE WHERE user_id = $1 AND is_read = FALSE`,
          [request.authUser.id],
        )
      }
      return { ok: true }
    } catch (error) {
      app.log.error(error, 'Could not mark notifications read')
      return reply.code(503).send({ error: 'Could not update notifications.' })
    }
  })

  app.delete('/notifications/:id', { preHandler: app.authenticate }, async (request, reply) => {
    const id = Number(request.params.id)
    if (!Number.isInteger(id) || id <= 0) return reply.code(400).send({ error: 'Invalid notification ID.' })
    try {
      const { rows } = await app.pg.query(
        `DELETE FROM notifications WHERE id = $1 AND user_id = $2 RETURNING id`,
        [id, request.authUser.id],
      )
      if (!rows[0]) return reply.code(404).send({ error: 'Notification not found.' })
      return { ok: true, id: rows[0].id }
    } catch (error) {
      app.log.error(error, 'Could not delete notification')
      return reply.code(503).send({ error: 'Could not delete notification.' })
    }
  })

  app.delete('/notifications', { preHandler: app.authenticate }, async (request, reply) => {
    const rawCategory = String(request.query?.category || '').trim().toLowerCase()
    const category = validCategories.has(rawCategory) ? rawCategory : null
    try {
      if (category) {
        const result = await app.pg.query(
          `DELETE FROM notifications WHERE user_id = $1 AND category = $2`,
          [request.authUser.id, category],
        )
        return { ok: true, deleted: result.rowCount }
      }
      const result = await app.pg.query(
        `DELETE FROM notifications WHERE user_id = $1`,
        [request.authUser.id],
      )
      return { ok: true, deleted: result.rowCount }
    } catch (error) {
      app.log.error(error, 'Could not clear notifications')
      return reply.code(503).send({ error: 'Could not clear notifications.' })
    }
  })
}

