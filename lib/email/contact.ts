export type ContactInput = {
  name: string
  email: string
  phone?: string
  subject?: string
  message: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function asString(value: unknown) {
  return typeof value === "string" ? value.trim() : ""
}

export function parseContactInput(
  input: unknown
): ContactInput | { error: string } {
  if (!input || typeof input !== "object") {
    return { error: "Invalid request." }
  }

  const data = input as Record<string, unknown>
  const name = asString(data.name)
  const email = asString(data.email)
  const phone = asString(data.phone)
  const subject = asString(data.subject)
  const message = asString(data.message)

  if (!name || name.length > 120) {
    return { error: "Please enter your name." }
  }
  if (!email || email.length > 254 || !EMAIL_RE.test(email)) {
    return { error: "Please enter a valid email address." }
  }
  if (phone.length > 40) {
    return { error: "Please enter a valid phone number." }
  }
  if (subject.length > 160) {
    return { error: "Please shorten the subject." }
  }
  if (!message || message.length > 5000) {
    return { error: "Please enter a message." }
  }

  return {
    name,
    email,
    phone: phone || undefined,
    subject: subject || undefined,
    message,
  }
}

export async function readContactBody(request: Request) {
  const contentType = request.headers.get("content-type") ?? ""
  if (contentType.includes("application/json")) {
    return request.json()
  }

  const form = await request.formData()
  return Object.fromEntries(form.entries())
}
