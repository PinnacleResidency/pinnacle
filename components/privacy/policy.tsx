import type { ReactNode } from "react"

import { Land } from "@/components/motion/land"
import { fluid, fluidText } from "@/lib/fluid"
import {
  privacyCaseStudy,
  privacyChanges,
  privacyChildren,
  privacyCollect,
  privacyCookies,
  privacyIntro,
  privacyLinks,
  privacyRetention,
  privacyRights,
  privacySecurity,
  privacyShareIntro,
  privacyShareItems,
  privacyTransfers,
  privacyUseIntro,
  privacyUseItems,
  privacyWhoWeAre,
} from "@/lib/privacy"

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
    <Land>
      <section className="flex w-full flex-col" style={{ gap: fluid(12, 12) }}>
        <h2
          className="w-full font-medium text-[#707070]"
          style={fluidText(28, 40, 32, 40)}
        >
          {n}. {title}
        </h2>
        {children}
      </section>
    </Land>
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
    <ol
      className="list-decimal"
      style={{ paddingInlineStart: fluid(27, 30) }}
    >
      {children}
    </ol>
  )
}

export function PrivacyPolicy() {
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
            {privacyIntro}
          </p>
        </Land>

        <Section n={1} title="Who Are We?">
          <Body>
            <p>{privacyWhoWeAre}</p>
          </Body>
        </Section>

        <Section n={2} title="Information We Collect">
          <Body>
            <div className="flex flex-col" style={{ gap: fluid(22, 24) }}>
              {privacyCollect.map((item) => (
                <div key={item.title}>
                  <p className="font-medium">{item.title}</p>
                  <p>{item.body}</p>
                </div>
              ))}
            </div>
          </Body>
        </Section>

        <Section n={3} title="How We Use Your Information">
          <Body>
            <p>{privacyUseIntro}</p>
            <NumberedList>
              {privacyUseItems.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </NumberedList>
          </Body>
        </Section>

        <Section n={4} title="Case Study And Testimonial Use">
          <Body>
            <p>{privacyCaseStudy}</p>
          </Body>
        </Section>

        <Section n={5} title="How We Share Information">
          <Body>
            <div className="flex flex-col" style={{ gap: fluid(22, 24) }}>
              <p>{privacyShareIntro}</p>
              <NumberedList>
                {privacyShareItems.map((item) => (
                  <li key={item.label}>
                    <span className="font-bold">{item.label}</span> {item.body}
                  </li>
                ))}
              </NumberedList>
            </div>
          </Body>
        </Section>

        <Section n={6} title="Cookies And Analytics">
          <Body>
            <p>{privacyCookies}</p>
          </Body>
        </Section>

        <Section n={7} title="Data Retention">
          <Body>
            <p>{privacyRetention}</p>
          </Body>
        </Section>

        <Section n={8} title="Security">
          <Body>
            <p>{privacySecurity}</p>
          </Body>
        </Section>

        <Section n={9} title="Your Rights and Choices">
          <Body>
            <p>{privacyRights}</p>
          </Body>
        </Section>

        <Section n={10} title="International Transfers">
          <Body>
            <p>{privacyTransfers}</p>
          </Body>
        </Section>

        <Section n={11} title={"Children\u2019s Privacy"}>
          <Body>
            <p>{privacyChildren}</p>
          </Body>
        </Section>

        <Section n={12} title="Third Party Links">
          <Body>
            <p>{privacyLinks}</p>
          </Body>
        </Section>

        <Section n={13} title="Changes to This Policy">
          <Body>
            <p>{privacyChanges}</p>
          </Body>
        </Section>
      </div>
    </div>
  )
}
