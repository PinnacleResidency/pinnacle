import { emailBrand, firstName } from "@/lib/email/brand"
import {
  creamPanel,
  emailDocument,
  escapeHtml,
  fieldRow,
  pillButton,
  textToHtml,
} from "@/lib/email/html"

export type ContactEmailData = {
  name: string
  email: string
  phone?: string
  subject?: string
  message: string
  submittedAt: string
}

export function contactNotificationHtml(data: ContactEmailData) {
  const greetingName = firstName(data.name)
  const replyHref = `mailto:${data.email}?subject=${encodeURIComponent(
    data.subject
      ? `Re: ${data.subject}`
      : `Re: Website enquiry from ${data.name}`
  )}`

  const fields = [
    fieldRow("Name", data.name),
    fieldRow("Email", data.email),
    data.phone ? fieldRow("Phone", data.phone) : "",
    data.subject ? fieldRow("Subject", data.subject) : "",
    fieldRow("Submitted", data.submittedAt),
  ].join("")

  const body = `
    <h1 style="margin:0 0 12px 0;font-size:28px;line-height:34px;font-weight:500;letter-spacing:-0.02em;color:${emailBrand.ink};">${escapeHtml("New Contact Form Submission")}</h1>
    <p style="margin:0 0 24px 0;font-size:16px;line-height:24px;color:${emailBrand.label};">A visitor sent a message from the website contact form.</p>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">${fields}</table>
    ${creamPanel(textToHtml(data.message), "Message")}
    <div style="height:24px;line-height:24px;font-size:1px;">&nbsp;</div>
    ${pillButton(replyHref, `Reply to ${greetingName}`)}`

  return emailDocument({
    title: "New Contact Form Submission",
    preheader: `${data.name} sent a message from the website contact form.`,
    body,
  })
}

export function contactNotificationText(data: ContactEmailData) {
  const lines = [
    "New Contact Form Submission",
    "",
    `Name: ${data.name}`,
    `Email: ${data.email}`,
    data.phone ? `Phone: ${data.phone}` : null,
    data.subject ? `Subject: ${data.subject}` : null,
    `Submitted: ${data.submittedAt}`,
    "",
    "Message:",
    data.message,
  ]
  return lines.filter((line) => line !== null).join("\n")
}

export function contactConfirmationHtml(data: ContactEmailData) {
  const greetingName = firstName(data.name)

  const body = `
    <h1 style="margin:0 0 16px 0;font-size:28px;line-height:34px;font-weight:500;letter-spacing:-0.02em;color:${emailBrand.ink};">${escapeHtml("Thank You for Reaching Out")}</h1>
    <p style="margin:0 0 16px 0;font-size:16px;line-height:24px;color:${emailBrand.ink};">Dear ${escapeHtml(greetingName)},</p>
    <p style="margin:0 0 16px 0;font-size:16px;line-height:24px;color:${emailBrand.label};">We have received your message. A member of the Pinnacle team will review your enquiry and get back to you within 24 hours.</p>
    <p style="margin:0 0 16px 0;font-size:16px;line-height:24px;color:${emailBrand.label};">If you need to add anything in the meantime, reply to this email or write to us at <a href="mailto:${emailBrand.email}" style="color:${emailBrand.label};">${emailBrand.email}</a>.</p>
    <p style="margin:0 0 0 0;font-size:16px;line-height:24px;color:${emailBrand.ink};">Warm regards,<br />The Pinnacle Residency team</p>`

  return emailDocument({
    title: "Thank You for Reaching Out",
    preheader:
      "We have received your message and will get back to you within 24 hours.",
    body,
  })
}

export function contactConfirmationText(data: ContactEmailData) {
  const greetingName = firstName(data.name)
  return [
    "Thank You for Reaching Out",
    "",
    `Dear ${greetingName},`,
    "",
    "We have received your message. A member of the Pinnacle team will review your enquiry and get back to you within 24 hours.",
    "",
    `If you need to add anything in the meantime, reply to this email or write to us at ${emailBrand.email}.`,
    "",
    "Warm regards,",
    "The Pinnacle Residency team",
  ].join("\n")
}

export const previewContactData: ContactEmailData = {
  name: "Amara Okonkwo",
  email: "amara.okonkwo@example.com",
  phone: "+234 801 234 5678",
  message:
    "I would like to understand whether my research profile is a fit for EB-1A, and what evidence I should gather before a strategy session.",
  submittedAt: "29 December 2026 at 20:34 WAT",
}
