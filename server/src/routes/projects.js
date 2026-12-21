const projectSelect = `
  SELECT p.id, p.title, p.slug, p.summary, p.description, p.image_url, p.live_url, p.source_url,
    p.featured, p.ecosystem, p.project_type, p.deployment_platform, p.status, p.created_date,
    p.target_audience, p.uses, p.key_features, p.architecture_summary,
    p.challenges_and_solutions, p.future_improvements, p.metrics,
    p.languages, p.how_it_works, p.development_story, p.blog_content, p.screenshots,
    COALESCE(json_agg(t.name ORDER BY t.sort_order) FILTER (WHERE t.id IS NOT NULL), '[]') AS technologies
  FROM projects p
  LEFT JOIN project_technologies pt ON pt.project_id = p.id
  LEFT JOIN technologies t ON t.id = pt.technology_id
`

export default async function projectRoutes(app) {
  app.get('/projects', { preHandler: app.authenticate }, async (_request, reply) => {
    try {
      const { rows } = await app.pg.query(`${projectSelect}
        GROUP BY p.id
        ORDER BY p.featured DESC, p.sort_order, p.created_at DESC`)
      return rows
    } catch (error) {
      app.log.error(error, 'Could not load projects')
      return reply.code(503).send({ error: 'Projects are temporarily unavailable.' })
    }
  })

  app.get('/projects/:slug', { preHandler: app.authenticate }, async (request, reply) => {
    try {
      const { rows } = await app.pg.query(`${projectSelect}
        WHERE p.slug = $1
        GROUP BY p.id`, [request.params.slug])
      if (!rows[0]) return reply.code(404).send({ error: 'This project could not be found.' })
      return rows[0]
    } catch (error) {
      app.log.error(error, 'Could not load project details')
      return reply.code(503).send({ error: 'Project details are temporarily unavailable.' })
    }
  })
}
