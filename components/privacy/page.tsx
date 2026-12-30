import { BlogCta } from "@/components/blog/cta"
import { LegalHero } from "@/components/legal/hero"
import { PrivacyPolicy } from "@/components/privacy/policy"
import { privacyUpdatedOn } from "@/lib/privacy"

export function PrivacyPage() {
  return (
    <>
      <LegalHero title="Privacy Policy" updatedOn={privacyUpdatedOn} />
      <PrivacyPolicy />
      <BlogCta />
    </>
  )
}
