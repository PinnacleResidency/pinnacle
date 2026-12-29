import { emailBrand, logoUrl } from "@/lib/email/brand"

export function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
}

export function textToHtml(value: string) {
  return escapeHtml(value).replaceAll("\n", "<br />")
}

function attr(styles: Record<string, string>) {
  return Object.entries(styles)
    .map(([key, value]) => `${key}:${value}`)
    .join(";")
}

export function fieldRow(label: string, value: string) {
  return `
    <tr>
      <td style="${attr({
        padding: "0 0 20px 0",
        "font-family": emailBrand.font,
      })}">
        <p style="${attr({
          margin: "0 0 4px 0",
          "font-size": "13px",
          "line-height": "18px",
          color: emailBrand.muted,
        })}">${escapeHtml(label)}</p>
        <p style="${attr({
          margin: "0",
          "font-size": "16px",
          "line-height": "24px",
          color: emailBrand.ink,
          "font-weight": "500",
        })}">${textToHtml(value)}</p>
      </td>
    </tr>`
}

export function creamPanel(body: string, label?: string) {
  const heading = label
    ? `<p style="${attr({
        margin: "0 0 8px 0",
        "font-size": "13px",
        "line-height": "18px",
        color: emailBrand.muted,
      })}">${escapeHtml(label)}</p>`
    : ""

  return `
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="${attr(
      {
        "background-color": emailBrand.cream,
        "border-radius": "10px",
      }
    )}">
      <tr>
        <td style="${attr({
          padding: "20px",
          "font-family": emailBrand.font,
        })}">
          ${heading}
          <p style="${attr({
            margin: "0",
            "font-size": "16px",
            "line-height": "24px",
            color: emailBrand.ink,
          })}">${body}</p>
        </td>
      </tr>
    </table>`
}

export function pillButton(href: string, label: string) {
  return `
    <table role="presentation" cellpadding="0" cellspacing="0">
      <tr>
        <td bgcolor="${emailBrand.green}" style="${attr({
          "background-color": emailBrand.green,
          "border-radius": "32px",
        })}">
          <a href="${escapeHtml(href)}" style="${attr({
            display: "inline-block",
            padding: "12px 28px",
            "font-family": emailBrand.font,
            "font-size": "16px",
            "line-height": "20px",
            "font-weight": "500",
            color: emailBrand.white,
            "text-decoration": "none",
          })}">${escapeHtml(label)}</a>
        </td>
      </tr>
    </table>`
}

export function emailDocument({
  title,
  preheader,
  body,
}: {
  title: string
  preheader: string
  body: string
}) {
  const logo = logoUrl()

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <meta http-equiv="x-ua-compatible" content="ie=edge" />
  <title>${escapeHtml(title)}</title>
  <style>
    @media screen and (max-width: 620px) {
      .email-pad { padding-left: 24px !important; padding-right: 24px !important; }
      .email-card { width: 100% !important; }
    }
  </style>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
</head>
<body style="${attr({
    margin: "0",
    padding: "0",
    "background-color": emailBrand.cream,
    "font-family": emailBrand.font,
    color: emailBrand.ink,
  })}">
  <div style="${attr({
    display: "none",
    "max-height": "0",
    overflow: "hidden",
    "mso-hide": "all",
  })}">${escapeHtml(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="${attr(
    {
      width: "100%",
      "background-color": emailBrand.cream,
    }
  )}">
    <tr>
      <td align="center" style="padding:40px 16px;">
        <!--[if mso]>
        <table role="presentation" width="600" cellpadding="0" cellspacing="0"><tr><td>
        <![endif]-->
        <table role="presentation" class="email-card" width="100%" cellpadding="0" cellspacing="0" style="${attr(
          {
            width: "100%",
            "max-width": "600px",
            "background-color": emailBrand.white,
            border: `1px solid ${emailBrand.border}`,
            "border-radius": "20px",
          }
        )}">
          <tr>
            <td class="email-pad" style="${attr({
              padding: "40px 40px 32px 40px",
              "font-family": emailBrand.font,
            })}">
              <img src="${escapeHtml(logo)}" width="${emailBrand.logoWidth}" height="${emailBrand.logoHeight}" alt="${escapeHtml(emailBrand.company)}" style="${attr(
                {
                  display: "block",
                  border: "0",
                  width: `${emailBrand.logoWidth}px`,
                  height: "auto",
                }
              )}" />
              <div style="${attr({
                height: "1px",
                "background-color": emailBrand.hair,
                "margin-top": "24px",
                "margin-bottom": "24px",
                "line-height": "1px",
                "font-size": "1px",
              })}">&nbsp;</div>
              ${body}
            </td>
          </tr>
          <tr>
            <td class="email-pad" style="${attr({
              padding: "24px 40px",
              "background-color": emailBrand.cream,
              "border-radius": "0 0 20px 20px",
              "font-family": emailBrand.font,
            })}">
              <p style="${attr({
                margin: "0 0 8px 0",
                "font-size": "14px",
                "line-height": "20px",
                "font-weight": "500",
                color: emailBrand.ink,
              })}">${escapeHtml(emailBrand.company)}</p>
              <p style="${attr({
                margin: "0 0 12px 0",
                "font-size": "13px",
                "line-height": "20px",
                color: emailBrand.muted,
              })}">
                <a href="mailto:${emailBrand.email}" style="color:${emailBrand.muted};text-decoration:none;">${emailBrand.email}</a>
                &nbsp;·&nbsp;
                <a href="${emailBrand.whatsappHref}" style="color:${emailBrand.muted};text-decoration:none;">WhatsApp ${emailBrand.whatsappDisplay}</a>
              </p>
              <p style="${attr({
                margin: "0",
                "font-size": "12px",
                "line-height": "18px",
                color: emailBrand.muted,
              })}">${escapeHtml(emailBrand.footerNote)}</p>
            </td>
          </tr>
        </table>
        <!--[if mso]>
        </td></tr></table>
        <![endif]-->
      </td>
    </tr>
  </table>
</body>
</html>`
}
