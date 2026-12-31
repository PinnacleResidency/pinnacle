"use client"

import { useState } from "react"
import { motion, useReducedMotion } from "motion/react"

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { homeFaqs } from "@/lib/faq"
import { fluid, fluidText } from "@/lib/fluid"
import type { FaqItem } from "@/lib/pathways"
import { inViewOnce, landCards, useDesktop } from "@/lib/section-motion"

export type { FaqItem }

const iconSpin = {
  duration: 0.45,
  ease: [0.4, 0, 0.2, 1],
} as const

function PlusMinusIcon({ open }: { open: boolean }) {
  const reduce = useReducedMotion() ?? false

  return (
    <span className="relative block size-[22px] shrink-0" aria-hidden>
      <span className="absolute top-1/2 right-[3px] left-[3px] h-[2px] -translate-y-1/2 rounded-full bg-[#202020]" />
      <motion.span
        className="absolute inset-0"
        initial={false}
        animate={{ rotate: open ? 90 : 0 }}
        transition={reduce ? { duration: 0 } : iconSpin}
      >
        <span className="absolute top-[3px] bottom-[3px] left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-[#202020]" />
      </motion.span>
    </span>
  )
}

export function FaqList({
  items = homeFaqs,
  inset = false,
}: {
  items?: readonly FaqItem[]
  inset?: boolean
}) {
  const reduce = useReducedMotion() ?? false
  const { desktop, ready } = useDesktop()
  const forkKey = `${ready ? (desktop ? "d" : "m") : "s"}`
  const [openValues, setOpenValues] = useState<string[]>(
    items.length ? ["0"] : []
  )
  const itemPad = {
    paddingInline: inset ? fluid(12, 36) : 0,
    ["--faq-pb" as string]: fluid(28, 32),
  }

  return (
    <Accordion
      value={openValues}
      onValueChange={(value) => setOpenValues(value)}
      className="w-full"
    >
      {items.map((item, index) => (
        <motion.div
          key={`${item.question}-${forkKey}`}
          className="border-t border-[#e6e6e6] last:border-b"
          initial={
            ready && !reduce ? { y: desktop ? 16 : 8 } : false
          }
          whileInView={{ y: 0 }}
          viewport={inViewOnce}
          transition={{ ...landCards, delay: index * 0.08 }}
        >
          <AccordionItem
            value={String(index)}
            className="border-0"
          >
            <AccordionTrigger
              className="cursor-pointer rounded-none border-0 py-0 pb-(--faq-pb) font-medium hover:no-underline focus-visible:ring-0 aria-expanded:pb-0 [&_[data-slot=accordion-trigger-icon]]:hidden"
              style={{
                ...itemPad,
                paddingTop: fluid(28, 32),
                gap: fluid(16, 20),
              }}
            >
              <span
                className="min-w-0 flex-1 text-[#202020]"
                style={fluidText(18, 20, 22, 24)}
              >
                {item.question}
              </span>
              <PlusMinusIcon open={openValues.includes(String(index))} />
            </AccordionTrigger>
            {item.answer ? (
              <AccordionContent
                className="pb-0 text-[#606060]"
                style={{
                  ...itemPad,
                  paddingTop: fluid(10, 10),
                  paddingBottom: "var(--faq-pb)",
                  ...fluidText(18, 20, 22, 28),
                }}
              >
                {item.answer}
              </AccordionContent>
            ) : null}
          </AccordionItem>
        </motion.div>
      ))}
    </Accordion>
  )
}
