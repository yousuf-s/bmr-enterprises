const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default defineEventHandler(async (event) => {
  const body = await readBody(event);

  const name = typeof body?.name === "string" ? body.name.trim() : "";
  const company = typeof body?.company === "string" ? body.company.trim() : "";
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
  const details = typeof body?.details === "string" ? body.details.trim() : "";

  if (!name || !company || !email) {
    throw createError({
      statusCode: 400,
      statusMessage: "Name, company and email are required.",
    });
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    throw createError({
      statusCode: 400,
      statusMessage: "Please provide a valid email address.",
    });
  }

  if (name.length > 120 || company.length > 160 || phone.length > 40 || details.length > 4000) {
    throw createError({
      statusCode: 400,
      statusMessage: "One or more fields exceed the allowed length.",
    });
  }

  // TODO: integrate with CRM / email service (e.g. HubSpot, SendGrid, internal lead pipeline).
  console.log("[quote-request]", {
    name,
    company,
    email,
    phone,
    details,
    receivedAt: new Date().toISOString(),
  });

  return { success: true };
});