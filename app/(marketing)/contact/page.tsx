import type { Metadata } from "next"

import { ContactPage } from "@/components/contact/page"

export const metadata: Metadata = {
  title: "Contact Us | Pinnacle Residency",
  description:
    "Send Pinnacle Residency a message and we’ll get back to you within 24 hours.",
}

export default function Page() {
  return <ContactPage />
}
