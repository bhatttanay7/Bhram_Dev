export async function createNotification(pg, { userId, category, title, body, actionUrl = null, metadata = {} }) {
  if (!userId) return
  try {
    await pg.query(
      `INSERT INTO notifications (user_id, category, title, body, action_url, metadata)
       VALUES ($1, $2, $3, $4, $5, $6::jsonb)`,
      [
        userId,
        category,
        String(title).slice(0, 180),
        String(body).slice(0, 2000),
        actionUrl,
        JSON.stringify(metadata || {}),
      ],
    )
  } catch (error) {
    console.warn('Could not save notification:', error.message)
  }
}

export async function notifyAdmins(pg, { category, title, body, actionUrl = null, metadata = {} }) {
  try {
    const { rows } = await pg.query(`SELECT id FROM users WHERE role = 'admin'`)
    for (const admin of rows) {
      await createNotification(pg, { userId: admin.id, category, title, body, actionUrl, metadata })
    }
  } catch (error) {
    console.warn('Could not notify admin accounts:', error.message)
  }
}

export function previewText(text, max = 140) {
  const clean = String(text || '').replace(/\s+/g, ' ').trim()
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean
}

export function describeClientContext(request) {
  const ip = request.ip || request.headers['x-forwarded-for'] || 'Unknown IP'
  const ua = String(request.headers['user-agent'] || '').slice(0, 80)
  const time = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' })
  return { ip: String(ip).split(',')[0].trim(), ua, time }
}

