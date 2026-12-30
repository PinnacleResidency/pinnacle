import type { Metadata } from "next"

import { LegalPage } from "@/components/legal/page"
import { refundIntro, refundSections, refundUpdatedOn } from "@/lib/refund"

export const metadata: Metadata = {
  title: "Refund Policy | Pinnacle Residency",
  description:
    "Rescheduling and refund rules for Pinnacle Residency strategy sessions, petition support, and digital products.",
}

export default function Page() {
  return (
    <LegalPage
      title="Refund Policy"
      updatedOn={refundUpdatedOn}
      intro={refundIntro}
      sections={refundSections}
    />
  )
}
