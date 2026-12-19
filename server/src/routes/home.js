export default async function homeRoutes(app) {
  app.get('/home', { preHandler: app.authenticate }, async (_request, reply) => {
    try {
      const [settings, profile, skills, socialLinks, projectCount] = await Promise.all([
        app.pg.query('SELECT site_name, tagline FROM site_settings WHERE id = 1'),
        app.pg.query('SELECT display_name, role, age, projects_completed, bio FROM profile WHERE id = 1'),
        app.pg.query('SELECT name, category FROM skills ORDER BY sort_order, name'),
        app.pg.query('SELECT platform, url, username FROM social_links WHERE is_visible = TRUE ORDER BY sort_order, platform'),
        app.pg.query('SELECT COUNT(*)::int AS total FROM projects'),
      ])

      return {
        site: settings.rows[0] ?? { site_name: 'Bhram Dev', tagline: 'Turning ideas into digital reality.' },
        profile: profile.rows[0] ?? null,
        skills: skills.rows,
        socialLinks: socialLinks.rows,
        projectCount: projectCount.rows[0]?.total ?? 0,
      }
    } catch (error) {
      app.log.error(error, 'Could not load home page data')
      return reply.code(503).send({ error: 'Portfolio data is temporarily unavailable.' })
    }
  })
}
