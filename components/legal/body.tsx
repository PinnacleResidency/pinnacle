import Link from "next/link"
import type { ReactNode } from "react"

import { Land } from "@/components/motion/land"
import { fluid, fluidText } from "@/lib/fluid"
import type { LegalBlock, LegalSection } from "@/lib/legal"

const LINK_HREFS: Record<string, string> = {
  "Privacy Policy": "/privacy",
  "Refund Policy": "/refund",
  "Terms of Service": "/terms",
  "info@pinnacleresidency.com": "mailto:info@pinnacleresidency.com",
}

const LINK_PATTERN =
  /Privacy Policy|Refund Policy|Terms of Service|info@pinnacleresidency.com/g

function Linkified({ text }: { text: string }) {
  const nodes: ReactNode[] = []
  let last = 0
  let match: RegExpExecArray | null
  const pattern = new RegExp(LINK_PATTERN.source, "g")

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > last) nodes.push(text.slice(last, match.index))
    const label = match[0]
    const href = LINK_HREFS[label]
    nodes.push(
      <Link
        key={`${href}-${match.index}`}
        href={href}
        className="underline decoration-from-font underline-offset-2"
      >
        {label}
      </Link>
    )
    last = match.index + label.length
  }

  if (last < text.length) nodes.push(text.slice(last))
  return <>{nodes}</>
}

function Section({
  n,
  title,
  children,
}: {
  n: number
  title: string
  children: ReactNode
}) {
  return (
    <section className="flex w-full flex-col" style={{ gap: fluid(12, 12) }}>
      <h2
        className="w-full font-medium text-[#707070]"
        style={fluidText(28, 40, 32, 40)}
      >
        {n}. {title}
      </h2>
      {children}
    </section>
  )
}

function Body({ children }: { children: ReactNode }) {
  return (
    <div className="w-full text-[#606060]" style={fluidText(18, 20, 22, 24)}>
      {children}
    </div>
  )
}

function NumberedList({ children }: { children: ReactNode }) {
  return (
    <ol className="list-decimal" style={{ paddingInlineStart: fluid(27, 30) }}>
      {children}
    </ol>
  )
}

function Block({ block }: { block: LegalBlock }) {
  if (block.type === "p") {
    return (
      <p>
        <Linkified text={block.text} />
      </p>
    )
  }

  if (block.type === "list") {
    return (
      <div className="flex flex-col" style={{ gap: fluid(22, 24) }}>
        {block.intro ? (
          <p>
            <Linkified text={block.intro} />
          </p>
        ) : null}
        <NumberedList>
          {block.items.map((item) => (
            <li key={item}>
              <Linkified text={item} />
            </li>
          ))}
        </NumberedList>
        {block.after ? (
          <p>
            <Linkified text={block.after} />
          </p>
        ) : null}
      </div>
    )
  }

  if (block.type === "labeled-list") {
    return (
      <div className="flex flex-col" style={{ gap: fluid(22, 24) }}>
        {block.intro ? (
          <p>
            <Linkified text={block.intro} />
          </p>
        ) : null}
        <NumberedList>
          {block.items.map((item) => (
            <li key={item.label}>
              <span className="font-bold">{item.label}</span>{" "}
              <Linkified text={item.body} />
            </li>
          ))}
        </NumberedList>
      </div>
    )
  }

  return (
    <div className="flex flex-col" style={{ gap: fluid(22, 24) }}>
      {block.items.map((item) => (
        <div key={item.title}>
          <p className="font-medium">{item.title}</p>
          <p>
            <Linkified text={item.body} />
          </p>
        </div>
      ))}
    </div>
  )
}

export function LegalBody({
  intro,
  sections,
}: {
  intro: string
  sections: readonly LegalSection[]
}) {
  return (
    <div className="bg-white">
      <div
        className="mx-auto flex w-full max-w-[1512px] flex-col"
        style={{
          paddingInline: fluid(24, 120),
          paddingTop: fluid(60, 60),
          paddingBottom: fluid(60, 60),
          gap: fluid(40, 60),
        }}
      >
        <Land>
          <p className="w-full text-[#606060]" style={fluidText(18, 20, 22, 24)}>
            <Linkified text={intro} />
          </p>
        </Land>

        {sections.map((section) => (
          <Land key={section.n}>
            <Section n={section.n} title={section.title}>
              <Body>
                {section.blocks.length === 1 ? (
                  <Block block={section.blocks[0]} />
                ) : (
                  <div className="flex flex-col" style={{ gap: fluid(22, 24) }}>
                    {section.blocks.map((block, index) => (
                      <Block key={index} block={block} />
                    ))}
                  </div>
                )}
              </Body>
            </Section>
          </Land>
        ))}
      </div>
    </div>
  )
}
