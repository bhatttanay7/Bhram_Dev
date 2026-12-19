const orderSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['title', 'projectType', 'description'],
    properties: {
      title: { type: 'string', minLength: 3, maxLength: 160 },
      projectType: { type: 'string', enum: ['website', 'web_application', 'portfolio', 'e_commerce', 'other'] },
      description: { type: 'string', minLength: 20, maxLength: 5000 },
      requestedFeatures: { type: 'array', maxItems: 15, items: { type: 'string', minLength: 1, maxLength: 120 } },
      referenceUrl: { type: 'string', format: 'uri', maxLength: 2048 },
      budgetInr: { type: 'integer', minimum: 500 },
    },
  },
}

export default async function orderRoutes(app) {
  app.post('/orders', {
    schema: orderSchema,
    preHandler: app.authenticate,
    config: { rateLimit: { max: 5, timeWindow: '1 hour' } },
  }, async (request, reply) => {
    try {
      const { title, projectType, description, requestedFeatures = [], referenceUrl = null, budgetInr = null } = request.body
      const { rows } = await app.pg.query(
        `INSERT INTO website_requests (user_id, title, project_type, description, requested_features, reference_url, budget_inr)
         VALUES ($1, $2, $3, $4, $5::jsonb, $6, $7)
         RETURNING id, status, created_at`,
        [request.authUser.id, title.trim(), projectType, description.trim(), JSON.stringify(requestedFeatures), referenceUrl, budgetInr],
      )
      return reply.code(201).send({ message: 'Your project request has been received.', request: rows[0] })
    } catch (error) {
      app.log.error(error, 'Could not save website request')
      return reply.code(503).send({ error: 'Your request could not be saved right now.' })
    }
  })
}
