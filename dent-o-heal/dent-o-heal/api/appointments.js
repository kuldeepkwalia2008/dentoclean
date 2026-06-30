import { validateAppointmentPayload } from './_lib/validate.js'

// Very small in-memory rate limiter. Resets whenever the serverless instance
// recycles — it's a basic spam deterrent, not a guarantee. For production-grade
// rate limiting, swap this for Vercel KV / Upstash Redis.
const recentRequests = new Map()
const WINDOW_MS = 60_000
const MAX_PER_WINDOW = 5

function isRateLimited(ip) {
  const now = Date.now()
  const entry = recentRequests.get(ip) || { count: 0, windowStart: now }

  if (now - entry.windowStart > WINDOW_MS) {
    entry.count = 0
    entry.windowStart = now
  }

  entry.count += 1
  recentRequests.set(ip, entry)
  return entry.count > MAX_PER_WINDOW
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Method not allowed.' })
  }

  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'unknown'
  if (isRateLimited(ip)) {
    return res.status(429).json({ error: 'Too many requests. Please try again in a minute, or call us directly.' })
  }

  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      return res.status(400).json({ error: 'Invalid request body.' })
    }
  }
  body = body || {}

  // Honeypot — if this hidden field is filled, silently pretend success.
  if (body.company) {
    return res.status(200).json({ ok: true })
  }

  const { valid, errors, data } = validateAppointmentPayload(body)
  if (!valid) {
    return res.status(400).json({ error: errors.join(' ') })
  }

  const submission = {
    ...data,
    submittedAt: new Date().toISOString(),
    ip
  }

  try {
    await notifyClinic(submission)
  } catch (err) {
    // Notification failing should not block the patient from getting a
    // success response if we were able to durably store/log the request.
    console.error('notifyClinic failed:', err)
  }

  console.log('New appointment request:', JSON.stringify(submission))

  return res.status(200).json({ ok: true })
}

/**
 * Sends an email notification to the clinic via the Resend API.
 * No-ops gracefully if RESEND_API_KEY / CLINIC_NOTIFY_EMAIL are not configured,
 * so the form still works out of the box before you wire up email.
 *
 * To enable: set RESEND_API_KEY and CLINIC_NOTIFY_EMAIL in your Vercel
 * project's Environment Variables (see .env.example).
 */
async function notifyClinic(submission) {
  const apiKey = process.env.RESEND_API_KEY
  const toEmail = process.env.CLINIC_NOTIFY_EMAIL
  const fromEmail = process.env.CLINIC_FROM_EMAIL || 'DENT-O-HEAL Website <onboarding@resend.dev>'

  if (!apiKey || !toEmail) {
    console.warn('Email notifications skipped: RESEND_API_KEY / CLINIC_NOTIFY_EMAIL not set.')
    return
  }

  const html = `
    <h2>New appointment request</h2>
    <p><strong>Name:</strong> ${escapeHtml(submission.name)}</p>
    <p><strong>Phone:</strong> ${escapeHtml(submission.phone)}</p>
    <p><strong>Treatment:</strong> ${escapeHtml(submission.service || 'Not specified')}</p>
    <p><strong>Preferred date:</strong> ${escapeHtml(submission.preferredDate || 'Not specified')}</p>
    <p><strong>Message:</strong> ${escapeHtml(submission.message || '—')}</p>
    <p style="color:#888;font-size:12px">Submitted ${submission.submittedAt} · IP ${submission.ip}</p>
  `

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      from: fromEmail,
      to: [toEmail],
      subject: `New appointment request — ${submission.name}`,
      html
    })
  })

  if (!res.ok) {
    const text = await res.text().catch(() => '')
    throw new Error(`Resend API error: ${res.status} ${text}`)
  }
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}
