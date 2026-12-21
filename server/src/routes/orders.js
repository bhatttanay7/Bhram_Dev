import { createNotification, notifyAdmins } from '../services/notifications.js'

const orderSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['title', 'projectType', 'description', 'termsAccepted'],
    properties: {
      title: { type: 'string', minLength: 3, maxLength: 160 },
      projectType: { type: 'string', enum: ['single_page_website', 'single_page_web_application', 'multipage_website', 'multipage_web_application'] },
      description: { type: 'string', minLength: 20, maxLength: 5000 },
      requestedFeatures: { type: 'array', maxItems: 15, items: { type: 'string', minLength: 1, maxLength: 120 } },
      referenceUrl: { type: 'string', format: 'uri', maxLength: 2048 },
      budgetInr: { type: 'integer', minimum: 1 },
      approximateChargeInr: { type: 'integer', enum: [500, 1000, 1500] },
      termsAccepted: { type: 'boolean', const: true },
    },
  },
}

const decideOrderSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['status'],
    properties: {
      status: { type: 'string', enum: ['approved', 'rejected'] },
      note: { type: 'string', maxLength: 1000 },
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
      const charges = { single_page_website: 500, single_page_web_application: 1000, multipage_website: 1000, multipage_web_application: 1500 }
      if (requestedFeatures.length === 0) return reply.code(400).send({ error: 'Please list at least one feature you have in mind.' })
      const cleanTitle = title.trim()

      const { rows } = await app.pg.query(
        `INSERT INTO website_requests (user_id, title, project_type, description, requested_features, reference_url, budget_inr, approximate_charge_inr, terms_accepted_at)
         VALUES ($1, $2, $3, $4, $5::jsonb, $6, $7, $8, NOW())
         RETURNING id, status, created_at`,
        [request.authUser.id, cleanTitle, projectType, description.trim(), JSON.stringify(requestedFeatures), referenceUrl, budgetInr, charges[projectType]],
      )
      const created = rows[0]

      await createNotification(app.pg, {
        userId: request.authUser.id,
        category: 'orders',
        title: 'Order request submitted',
        body: `Your project request #${created.id} "${cleanTitle}" has been sent to Bhram for review. Once Bhram approves it, Chat with Bhram will unlock automatically.`,
        actionUrl: '/notifications?tab=orders',
        metadata: { orderId: String(created.id), status: created.status },
      })

      await notifyAdmins(app.pg, {
        category: 'orders',
        title: 'New website order request',
        body: `${request.authUser.full_name} (${request.authUser.email}) requested "${cleanTitle}" (#${created.id}) starting at ₹${charges[projectType].toLocaleString('en-IN')}.`,
        actionUrl: '/admin/orders',
        metadata: { orderId: String(created.id), clientUserId: String(request.authUser.id) },
      })

      return reply.code(201).send({ message: 'Your project request has been sent to Bhram.', request: created })
    } catch (error) {
      app.log.error(error, 'Could not save website request')
      return reply.code(503).send({ error: 'Your request could not be saved right now.' })
    }
  })

  app.get('/orders/mine', { preHandler: app.authenticate }, async (request, reply) => {
    try {
      const { rows } = await app.pg.query(
        `SELECT id, title, project_type AS "projectType", description,
          requested_features AS "requestedFeatures", reference_url AS "referenceUrl",
          budget_inr AS "budgetInr", approximate_charge_inr AS "approximateChargeInr",
          status, admin_note AS "bhramNote", decided_at AS "decidedAt", created_at AS "createdAt"
         FROM website_requests
         WHERE user_id = $1
         ORDER BY created_at DESC`,
        [request.authUser.id],
      )
      return { requests: rows }
    } catch (error) {
      app.log.error(error, 'Could not load user website requests')
      return reply.code(503).send({ error: 'Your orders are temporarily unavailable.' })
    }
  })

  app.get('/admin/orders', { preHandler: app.authenticate }, async (request, reply) => {
    if (request.authUser.role !== 'admin') return reply.code(403).send({ error: 'Access denied.' })
    try {
      const { rows } = await app.pg.query(
        `SELECT wr.id, wr.user_id AS "userId", wr.title, wr.project_type AS "projectType", wr.description,
          wr.requested_features AS "requestedFeatures", wr.reference_url AS "referenceUrl",
          wr.budget_inr AS "budgetInr", wr.approximate_charge_inr AS "approximateChargeInr",
          wr.status, wr.admin_note AS "adminNote", wr.decided_at AS "decidedAt",
          wr.terms_accepted_at AS "termsAcceptedAt", wr.created_at AS "createdAt",
          u.full_name AS "clientName", u.email AS "clientEmail", u.mobile_number AS "clientMobile",
          u.created_at AS "clientJoinedAt"
         FROM website_requests wr JOIN users u ON u.id = wr.user_id
         ORDER BY wr.created_at DESC`,
      )
      return { requests: rows }
    } catch (error) {
      app.log.error(error, 'Could not load website requests for admin')
      return reply.code(503).send({ error: 'Website requests are temporarily unavailable.' })
    }
  })

  app.patch('/admin/orders/:id', {
    schema: decideOrderSchema,
    preHandler: app.authenticate,
  }, async (request, reply) => {
    if (request.authUser.role !== 'admin') return reply.code(403).send({ error: 'Access denied.' })
    const orderId = Number(request.params.id)
    if (!Number.isInteger(orderId) || orderId <= 0) return reply.code(400).send({ error: 'Invalid order ID.' })
    const { status } = request.body
    const note = (request.body.note || '').trim() || null

    try {
      const { rows } = await app.pg.query(
        `UPDATE website_requests
         SET status = $1, admin_note = $2, decided_at = NOW(), decided_by = $3, updated_at = NOW()
         WHERE id = $4
         RETURNING id, user_id, title, status, admin_note AS "adminNote", decided_at AS "decidedAt"`,
        [status, note, request.authUser.id, orderId],
      )
      const order = rows[0]
      if (!order) return reply.code(404).send({ error: 'Website order not found.' })

      if (status === 'approved') {
        await createNotification(app.pg, {
          userId: order.user_id,
          category: 'orders',
          title: 'Bhram approved your order request!',
          body: `Great news! Your request #${order.id} "${order.title}" has been approved by Bhram. Chat with Bhram is now unlocked!${note ? ` Note from Bhram: ${note}` : ''}`,
          actionUrl: '/chat',
          metadata: { orderId: String(order.id), status: 'approved' },
        })
      } else {
        await createNotification(app.pg, {
          userId: order.user_id,
          category: 'orders',
          title: 'Order request update from Bhram',
          body: `Your request #${order.id} "${order.title}" could not be approved at this time.${note ? ` Note from Bhram: ${note}` : ''}`,
          actionUrl: '/notifications?tab=orders',
          metadata: { orderId: String(order.id), status: 'rejected' },
        })
      }

      return { request: order }
    } catch (error) {
      app.log.error(error, 'Could not update website request status')
      return reply.code(503).send({ error: 'Could not update the order status.' })
    }
  })
}
