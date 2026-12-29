export const emailBrand = {
  cream: "#FFFAEF",
  white: "#FFFFFF",
  ink: "#202020",
  muted: "#707070",
  label: "#505050",
  green: "#489832",
  border: "#E4E2DD",
  hair: "#EFE9DC",
  font: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  logoWidth: 149,
  logoHeight: 24,
  company: "Pinnacle Residency",
  email: "info@pinnacleresidency.com",
  whatsappDisplay: "+234 911 036 0079",
  whatsappHref: "https://wa.me/2349110360079",
  linkedinHref: "https://www.linkedin.com/company/pinnacle-residency/",
  linkedinLabel: "linkedin.com/company/pinnacle-residency",
  footerNote:
    "Strategic immigration consultancy for EB-1A and EB-2 NIW. Not a law firm. Past outcomes do not guarantee future results.",
} as const

export function siteUrl() {
  const raw =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : process.env.NODE_ENV === "development"
        ? "http://localhost:3000"
        : "https://pinnacle-beige.vercel.app")
  return raw.replace(/\/$/, "")
}

export function logoUrl() {
  return `${siteUrl()}/branding/logo-header.png`
}

export function firstName(fullName: string) {
  return fullName.trim().split(/\s+/)[0] ?? fullName
}

export function formatSubmittedAt(date: Date) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Africa/Lagos",
    timeZoneName: "short",
  }).format(date)
}
