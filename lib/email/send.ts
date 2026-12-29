import { Resend } from "resend"

import { emailBrand, firstName, formatSubmittedAt } from "@/lib/email/brand"
import type { ContactInput } from "@/lib/email/contact"
import {
  contactConfirmationHtml,
  contactConfirmationText,
  contactNotificationHtml,
  contactNotificationText,
} from "@/lib/email/templates"

export class EmailConfigError extends Error {
  constructor(message = "Email is not configured.") {
    super(message)
    this.name = "EmailConfigError"
  }
}

export class EmailSendError extends Error {
  constructor(message = "Email could not be sent.") {
    super(message)
    this.name = "EmailSendError"
  }
}

function requiredEnv(
  name: "RESEND_API_KEY" | "CONTACT_FROM_EMAIL" | "CONTACT_TO_EMAIL"
) {
  const value = process.env[name]?.trim()
  if (!value) throw new EmailConfigError(`${name} is missing.`)
  return value
}

export async function sendContactEmails(input: ContactInput) {
  const apiKey = requiredEnv("RESEND_API_KEY")
  const from = requiredEnv("CONTACT_FROM_EMAIL")
  const to = requiredEnv("CONTACT_TO_EMAIL")
  const resend = new Resend(apiKey)
  const submittedAt = formatSubmittedAt(new Date())
  const data = { ...input, submittedAt }
  const greetingName = firstName(input.name)

  const notification = await resend.emails.send({
    from,
    to,
    replyTo: input.email,
    subject: input.subject
      ? `Website enquiry: ${input.subject}`
      : `New contact form message from ${input.name}`,
    html: contactNotificationHtml(data),
    text: contactNotificationText(data),
  })

  if (notification.error) {
    throw new EmailSendError(notification.error.message)
  }

  const confirmation = await resend.emails.send({
    from,
    to: input.email,
    replyTo: to,
    subject: "Thank you for reaching out to Pinnacle Residency",
    html: contactConfirmationHtml(data),
    text: contactConfirmationText(data),
  })

  if (confirmation.error) {
    console.error(
      "Contact confirmation email failed",
      confirmation.error.message
    )
    return { notificationId: notification.data?.id, confirmationSent: false }
  }

  return {
    notificationId: notification.data?.id,
    confirmationId: confirmation.data?.id,
    confirmationSent: true,
    greetingName,
    company: emailBrand.company,
  }
}
