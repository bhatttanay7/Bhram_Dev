import { createNotification, notifyAdmins, previewText } from '../services/notifications.js'

const contactSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['name', 'email', 'subject', 'message'],
    properties: {
      name: { type: 'string', minLength: 1, maxLength: 120 },
      email: { type: 'string', format: 'email', maxLength: 254 },
      subject: { type: 'string', minLength: 3, maxLength: 180 },
      message: { type: 'string', minLength: 1, maxLength: 5000 },
    },
  },
}

export default async function contactRoutes(app) {
  app.post('/contact', { schema: contactSchema, preHandler: app.authenticate, config: { rateLimit: { max: 5, timeWindow: '1 minute' } } }, async (request, reply) => {
    try {
      const name = request.body.name.trim()
      const email = request.body.email.trim().toLowerCase()
      const subject = request.body.subject.trim()
      const message = request.body.message.trim()

      const { rows } = await app.pg.query(
        `INSERT INTO contact_messages (user_id, name, email, subject, message)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING id, created_at`,
        [request.authUser.id, name, email, subject, message],
      )
      const saved = rows[0]

      await createNotification(app.pg, {
        userId: request.authUser.id,
        category: 'messages',
        title: 'Message sent to Bhram',
        body: `Your message "${subject}" has been sent to Bhram. You'll receive a notification when Bhram replies.`,
        actionUrl: '/notifications?tab=messages',
        metadata: { messageId: String(saved.id), subject },
      })

      await notifyAdmins(app.pg, {
        category: 'messages',
        title: 'New contact message',
        body: `${name} (${email}) sent "${subject}": ${previewText(message, 100)}`,
        actionUrl: '/admin/messages',
        metadata: { messageId: String(saved.id), senderUserId: String(request.authUser.id) },
      })

      return reply.code(201).send({ message: 'Thanks for reaching out. Your message has been sent to Bhram.' })
    } catch (error) {
      app.log.error(error, 'Could not save contact message')
      return reply.code(503).send({ error: 'Your message could not be saved. Please try again later.' })
    }
  })

  app.get('/contact/mine', { preHandler: app.authenticate }, async (request, reply) => {
    try {
      const { rows } = await app.pg.query(
        `SELECT id, name, email, subject, message, status,
          admin_reply AS "bhramReply", replied_at AS "repliedAt", created_at AS "createdAt"
         FROM contact_messages
         WHERE user_id = $1 OR lower(email) = lower($2)
         ORDER BY created_at DESC`,
        [request.authUser.id, request.authUser.email],
      )
      return { messages: rows }
    } catch (error) {
      app.log.error(error, 'Could not load user contact messages')
      return reply.code(503).send({ error: 'Your messages are temporarily unavailable.' })
    }
  })
}
