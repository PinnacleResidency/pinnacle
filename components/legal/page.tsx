import { BlogCta } from "@/components/blog/cta"
import { LegalBody } from "@/components/legal/body"
import { LegalHero } from "@/components/legal/hero"
import type { LegalSection } from "@/lib/legal"

export function LegalPage({
  title,
  updatedOn,
  intro,
  sections,
}: {
  title: string
  updatedOn: string
  intro: string
  sections: readonly LegalSection[]
}) {
  return (
    <>
      <LegalHero title={title} updatedOn={updatedOn} />
      <LegalBody intro={intro} sections={sections} />
      <BlogCta />
    </>
  )
}
