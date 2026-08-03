export default defineEventHandler(async (event) => {
  const body = await readBody(event)

  const { name, company, email, phone, details } = body ?? {}

  if (!name || !company || !email) {
    throw createError({ statusCode: 400, statusMessage: 'Name, company and email are required.' })
  }

  // TODO: integrate with CRM / email service (e.g. HubSpot, SendGrid, internal lead pipeline).
  // For now, log the lead server-side so the flow is functional out of the box.
  console.log('[quote-request]', { name, company, email, phone, details, receivedAt: new Date().toISOString() })

  return { success: true }
})
