"use client"

import { useRef } from "react"
import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react"

import { BookStrategyButton } from "@/components/cta/book-strategy-button"
import { fluid, fluidText } from "@/lib/fluid"
import { inViewOnce, landCards, slideFrom, useDesktop } from "@/lib/section-motion"

export function Guide() {
  const reduce = useReducedMotion() ?? false
  const { desktop, ready } = useDesktop()
  const forkKey = `${ready ? (desktop ? "d" : "m") : "s"}`
  const bookRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: bookRef,
    offset: ["start end", "end start"],
  })
  const bookY = useTransform(scrollYProgress, [0, 1], [0, 18])
  const allowParallax = ready && desktop && !reduce

  return (
    <section id="guide" className="overflow-x-clip bg-[#fffaef]">
      <div
        className="mx-auto flex w-full max-w-[1512px] flex-col-reverse lg:flex-row lg:items-center lg:justify-between"
        style={{
          paddingInline: fluid(24, 120),
          paddingTop: fluid(60, 120),
          paddingBottom: fluid(60, 120),
          gap: fluid(50, 122),
        }}
      >
        <motion.div
          key={`book-${forkKey}`}
          ref={bookRef}
          className="relative w-full min-w-0 overflow-hidden rounded-[24px] lg:flex-[650]"
          style={{
            maxWidth: fluid(392, 650),
            height: fluid(360, 480),
          }}
          initial={ready ? slideFrom("left", desktop, reduce, 40) : false}
          whileInView={{ x: 0, y: 0 }}
          viewport={inViewOnce}
          transition={landCards}
        >
          <motion.div
            className="absolute inset-x-0"
            style={{
              top: -18,
              bottom: -18,
              y: allowParallax ? bookY : 0,
            }}
          >
            <Image
              src="/images/guide/book.jpg"
              alt="A Practical Guide to EB-1A and EB-2 NIW Petitions"
              fill
              sizes="(min-width: 1024px) 650px, 392px"
              className="object-cover"
            />
          </motion.div>
          <motion.div
            className="pointer-events-none absolute"
            style={{
              right: fluid(16, 24),
              bottom: fluid(16, 24),
              width: fluid(72, 96),
              height: fluid(72, 96),
            }}
            initial={
              ready && !reduce
                ? desktop
                  ? { rotate: 10, scale: 0.92 }
                  : { y: 8 }
                : false
            }
            whileInView={{ rotate: 0, scale: 1, y: 0 }}
            viewport={inViewOnce}
            transition={{ ...landCards, delay: 0.28 }}
          >
            <Image
              src="/images/guide/sticker.png"
              alt="$47 Instant Access"
              fill
              sizes="96px"
              className="object-contain"
            />
          </motion.div>
        </motion.div>

        <motion.div
          key={`copy-${forkKey}`}
          className="flex w-full min-w-0 flex-col items-start lg:flex-[500]"
          style={{
            maxWidth: fluid(392, 500),
            gap: fluid(40, 40),
          }}
          initial={ready ? slideFrom("right", desktop, reduce, 40) : false}
          whileInView={{ x: 0, y: 0 }}
          viewport={inViewOnce}
          transition={landCards}
        >
          <div className="flex w-full flex-col" style={{ gap: fluid(12, 12) }}>
            <h2 className="w-full font-medium" style={fluidText(44, 60, 45, 66)}>
              <span className="text-[#707070]">Want to Handle </span>
              <span className="text-[#1c2f00]">Your Green Card</span>
              <span className="text-[#707070]"> Petition Yourself?</span>
            </h2>
            <p className="w-full text-[#606060]" style={fluidText(18, 20, 22, 24)}>
              Skip the guesswork and confusion. This comprehensive guide walks
              you through framing your profile, drafting your letters, and
              organizing your filing packet.
            </p>
          </div>
          <BookStrategyButton type="button">
            Get the Step-by-Step Guide
          </BookStrategyButton>
        </motion.div>
      </div>
    </section>
  )
}
