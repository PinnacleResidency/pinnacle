import {
  contactConfirmationHtml,
  contactNotificationHtml,
  previewContactData,
} from "@/lib/email/templates"

export async function GET(request: Request) {
  if (process.env.NODE_ENV === "production") {
    return new Response(null, { status: 404 })
  }

  const { searchParams } = new URL(request.url)
  const template = searchParams.get("template")
  const html =
    template === "confirmation"
      ? contactConfirmationHtml(previewContactData)
      : contactNotificationHtml(previewContactData)

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
    },
  })
}
