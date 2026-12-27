const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default defineEventHandler(async (event) => {
  const rawBody = await readBody(event);
  const body =
    rawBody && typeof rawBody === "object"
      ? (rawBody as Record<string, unknown>)
      : {};

  const email = typeof body.email === "string" ? body.email.trim() : "";

  if (!email || !EMAIL_REGEX.test(email) || email.length > 254) {
    throw createError({
      statusCode: 400,
      statusMessage: "Please provide a valid email address.",
    });
  }

  // TODO: integrate with email marketing / CRM provider (e.g. Mailchimp, Brevo, HubSpot).
  if (import.meta.dev) {
    console.info("[newsletter-subscribe]", {
      email,
      receivedAt: new Date().toISOString(),
    });
  } else {
    console.info("[newsletter-subscribe] received", {
      receivedAt: new Date().toISOString(),
    });
  }

  return { success: true };
});
