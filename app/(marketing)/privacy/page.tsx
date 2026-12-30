import type { Metadata } from "next"

import { PrivacyPage } from "@/components/privacy/page"

export const metadata: Metadata = {
  title: "Privacy Policy | Pinnacle Residency",
  description:
    "How Pinnacle Residency collects, uses, and shares personal information. We do not sell your personal information.",
}

export default function Page() {
  return <PrivacyPage />
}
