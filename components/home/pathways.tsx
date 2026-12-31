"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"

import { BookStrategyButton } from "@/components/cta/book-strategy-button"
import { cardLinkClass } from "@/lib/card-link"
import { fluid, fluidText } from "@/lib/fluid"
import { useDesktop } from "@/lib/section-motion"
import { cn } from "@/lib/utils"

const MotionLink = motion.create(Link)

const landCards = {
  duration: 1.2,
  ease: [0.22, 1, 0.36, 1] as const,
}

const viewport = { once: true, amount: 0.35, margin: "0px 0px -8% 0px" } as const

const arrowHover = {
  rest: { x: 0 },
  hover: { x: 3 },
}

function Badge({
  label,
  tone,
}: {
  label: string
  tone: "mint" | "lime"
}) {
  return (
    <span
      className="inline-flex w-fit items-center justify-center self-start rounded-[5px] px-[5px] pt-1 pb-0.5 font-medium whitespace-nowrap text-[#489933]"
      style={{
        ...fluidText(12, 12, 16, 16),
        backgroundColor: tone === "mint" ? "#b9efaa" : "#b5f4a4",
      }}
    >
      {label}
    </span>
  )
}

function LearnMoreLabel() {
  const icon = fluid(18, 22)

  return (
    <span
      className="inline-flex items-center gap-2.5 border-b border-[#124a0a] font-medium text-[#124a0a]"
      style={fluidText(18, 20, 22, 24)}
    >
      Learn More
      <motion.span
        variants={arrowHover}
        className="inline-flex"
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
      >
        <Image
          src="/images/pathways/arrow-learn-more.svg"
          alt=""
          width={22}
          height={22}
          unoptimized
          className="block max-w-none"
          style={{ width: icon, height: icon }}
        />
      </motion.span>
    </span>
  )
}

function forkFrom(
  side: "left" | "down" | "right",
  desktop: boolean,
  reduce: boolean
) {
  if (reduce) return false
  if (!desktop) return { x: 0, y: 8 }
  if (side === "left") return { x: -32, y: 0 }
  if (side === "right") return { x: 32, y: 0 }
  return { x: 0, y: 12 }
}

function MintCard({
  badge,
  title,
  body,
  href,
  side,
  delay,
  desktop,
  ready,
  reduce,
}: {
  badge: string
  title: string
  body: string
  href: string
  side: "left" | "down" | "right"
  delay: number
  desktop: boolean
  ready: boolean
  reduce: boolean
}) {
  return (
    <motion.div
      className="w-full min-w-0 lg:flex-1"
      initial={ready ? forkFrom(side, desktop, reduce) : false}
      whileInView={{ x: 0, y: 0 }}
      viewport={viewport}
      transition={{ ...landCards, delay }}
    >
      <MotionLink
        href={href}
        data-cta=""
        className={cn(
          "flex h-full min-h-0 w-full flex-col overflow-hidden rounded-[24px] border border-solid border-[#c7e2c0] bg-[#f2ffef]",
          cardLinkClass
        )}
        style={{
          minHeight: fluid(388, 415),
          paddingTop: fluid(23, 24),
          paddingInline: fluid(24, 32),
          paddingBottom: fluid(39, 40),
        }}
        initial={reduce ? false : "rest"}
        whileHover={reduce ? undefined : "hover"}
      >
        <Badge label={badge} tone="mint" />
        <div
          className="flex flex-col"
          style={{ marginTop: fluid(40, 40), gap: fluid(12, 12) }}
        >
          <h3
            className="font-medium text-[#124a0a]"
            style={fluidText(20, 24, 24, 28)}
          >
            {title}
          </h3>
          <p className="text-[#707070]" style={fluidText(18, 20, 22, 24)}>
            {body}
          </p>
        </div>
        <div className="mt-auto" style={{ paddingTop: fluid(24, 32) }}>
          <LearnMoreLabel />
        </div>
      </MotionLink>
    </motion.div>
  )
}

export function Pathways() {
  const reduce = useReducedMotion() ?? false
  const { desktop, ready } = useDesktop()
  const forkKey = `${ready ? (desktop ? "d" : "m") : "s"}`

  return (
    <section
      id="pathways"
      className="overflow-x-clip bg-white"
      style={{ scrollMarginTop: fluid(48, 64) }}
    >
      <div
        className="mx-auto w-full max-w-[1512px]"
        style={{
          paddingInline: fluid(26, 121),
          paddingTop: fluid(64, 120),
          paddingBottom: fluid(83, 120),
        }}
      >
        <div
          className="mx-auto flex w-full flex-col items-center text-center"
          style={{
            gap: fluid(6, 12),
            marginBottom: fluid(40, 60),
          }}
        >
          <h2
            className="w-full font-medium"
            style={{
              ...fluidText(44, 60, 45, 68),
              maxWidth: fluid(380, 720),
            }}
          >
            <span className="text-[#707070]">Pathways Designed for </span>
            <span className="text-[#1c2f00]">Your Career</span>
            <span className="text-[#707070]"> Profile</span>
          </h2>
          <p
            className="w-full text-[#606060]"
            style={{
              ...fluidText(18, 20, 22, 24),
              maxWidth: fluid(380, 480),
            }}
          >
            Explore tailored pathways designed to turn your career achievements
            into permanent residency
          </p>
        </div>

        <div
          className="mx-auto flex w-full flex-col lg:flex-row lg:items-stretch"
          style={{ gap: fluid(16, 20), maxWidth: fluid(388, 1270) }}
        >
          <MintCard
            key={`eb1a-${forkKey}`}
            badge="EB-1A"
            title="For Recognized Leaders in Their Field"
            body="Built for founders, researchers, physicians, and engineers who have achieved sustained national or international acclaim, without needing an employer or job offer."
            href="/pathways/eb-1a"
            side="left"
            delay={0}
            desktop={desktop}
            ready={ready}
            reduce={reduce}
          />
          <MintCard
            key={`eb2-${forkKey}`}
            badge="EB-2 NIW"
            title="For Skilled Professionals And Problem-Solvers"
            body="Ideal for people with an advanced degree or exceptional ability whose work will benefit the US. This pathway waives the job offer and labor certification requirement."
            href="/pathways/eb-2-niw"
            side="down"
            delay={0.08}
            desktop={desktop}
            ready={ready}
            reduce={reduce}
          />
          <motion.div
            key={`eval-${forkKey}`}
            className="w-full min-w-0 lg:flex-[1.06]"
            initial={ready ? forkFrom("right", desktop, reduce) : false}
            whileInView={{ x: 0, y: 0 }}
            viewport={viewport}
            transition={{ ...landCards, delay: 0.18 }}
          >
            <MotionLink
              href="/book"
              data-cta=""
              className={cn(
                "@container flex h-full min-h-0 w-full flex-col overflow-hidden rounded-[24px] bg-[#489832]",
                cardLinkClass
              )}
              style={{
                minHeight: fluid(420, 415),
                paddingTop: fluid(24, 24),
                paddingInline: fluid(24, 32),
                paddingBottom: fluid(40, 40),
              }}
              initial={reduce ? false : "rest"}
              whileHover={reduce ? undefined : "hover"}
              whileTap={reduce ? undefined : "tap"}
            >
              <Badge label="CASE EVALUATION" tone="lime" />
              <div
                className="flex flex-col"
                style={{ marginTop: fluid(40, 40), gap: fluid(12, 12) }}
              >
                <h3 className="font-medium text-white" style={fluidText(20, 24, 24, 28)}>
                  For Anyone Planning Their US Journey
                </h3>
                <p className="text-[#eeeeee]" style={fluidText(18, 20, 22, 24)}>
                  Not sure which pathway fits your background? We&apos;ll assess
                  your profile against EB-1A and EB-2 NIW criteria and give you an
                  honest read on where you stand and what your options look like.
                </p>
              </div>
              <div className="mt-auto" style={{ paddingTop: fluid(24, 32) }}>
                <BookStrategyButton variant="onGreen" fit="card" presentational />
              </div>
            </MotionLink>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
