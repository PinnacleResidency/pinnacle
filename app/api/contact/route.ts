import { parseContactInput, readContactBody } from "@/lib/email/contact"
import {
  EmailConfigError,
  EmailSendError,
  sendContactEmails,
} from "@/lib/email/send"

export async function POST(request: Request) {
  try {
    const parsed = parseContactInput(await readContactBody(request))
    if ("error" in parsed) {
      return Response.json({ error: parsed.error }, { status: 400 })
    }

    const result = await sendContactEmails(parsed)
    return Response.json({
      ok: true,
      confirmationSent: result.confirmationSent,
    })
  } catch (error) {
    if (error instanceof EmailConfigError) {
      console.error(error.message)
      return Response.json(
        {
          error:
            "We couldn't send your message. Please email info@pinnacleresidency.com.",
        },
        { status: 503 }
      )
    }

    const message =
      error instanceof EmailSendError
        ? error.message
        : error instanceof Error
          ? error.message
          : "Unknown error"

    console.error("Contact form send failed", message)
    return Response.json(
      {
        error:
          "We couldn't send your message. Please try again or email info@pinnacleresidency.com.",
      },
      { status: 500 }
    )
  }
}
