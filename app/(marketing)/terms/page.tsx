import type { Metadata } from "next"

import { LegalPage } from "@/components/legal/page"
import { termsIntro, termsSections, termsUpdatedOn } from "@/lib/terms"

export const metadata: Metadata = {
  title: "Terms of Service | Pinnacle Residency",
  description:
    "Terms that govern use of the Pinnacle Residency website and services. Pinnacle is a strategic immigration consultancy, not a law firm.",
}

export default function Page() {
  return (
    <LegalPage
      title="Terms of Service"
      updatedOn={termsUpdatedOn}
      intro={termsIntro}
      sections={termsSections}
    />
  )
}
