const contactSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['name', 'email', 'message'],
    properties: {
      name: { type: 'string', minLength: 1, maxLength: 120 },
      email: { type: 'string', format: 'email', maxLength: 254 },
      subject: { type: 'string', maxLength: 180 },
      message: { type: 'string', minLength: 1, maxLength: 5000 },
    },
  },
}

export default async function contactRoutes(app) {
  app.post('/contact', { schema: contactSchema, preHandler: app.authenticate, config: { rateLimit: { max: 5, timeWindow: '1 minute' } } }, async (request, reply) => {
    try {
      const { name, email, subject = '', message } = request.body
      await app.pg.query(
        'INSERT INTO contact_messages (name, email, subject, message) VALUES ($1, $2, $3, $4)',
        [name.trim(), email.trim(), subject.trim(), message.trim()],
      )
      return reply.code(201).send({ message: 'Thanks for reaching out. Your message has been received.' })
    } catch (error) {
      app.log.error(error, 'Could not save contact message')
      return reply.code(503).send({ error: 'Your message could not be saved. Please try again later.' })
    }
  })
}
