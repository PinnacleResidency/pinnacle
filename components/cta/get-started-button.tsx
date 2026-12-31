"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"

import { fluidText } from "@/lib/fluid"
import { cn } from "@/lib/utils"

const MotionLink = motion.create(Link)

const discHover = {
  rest: { x: 0, y: 0 },
  hover: { x: 2, y: -2 },
  tap: { x: 0, y: 0 },
}

export function GetStartedButton({ className }: { className?: string }) {
  const reduce = useReducedMotion() ?? false

  return (
    <MotionLink
      href="/book"
      data-cta=""
      className={cn(
        "inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-[32px] border border-solid border-[#47a62d] bg-[#489832] py-1 pr-1 pl-3 font-medium whitespace-nowrap text-white",
        className
      )}
      style={fluidText(16, 16, 20, 20)}
      initial={reduce ? false : "rest"}
      whileHover={reduce ? undefined : "hover"}
      whileTap={reduce ? undefined : "tap"}
    >
      Get Started
      <motion.span
        variants={discHover}
        className="flex size-7 shrink-0 items-center justify-center rounded-[32px] bg-white p-1.5 shadow-[0px_2px_2px_rgb(0_0_0_/_0.1)]"
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
      >
        <Image
          src="/images/hero/arrow-up-right.svg"
          alt=""
          width={16}
          height={16}
          unoptimized
          className="block size-4 max-w-none"
        />
      </motion.span>
    </MotionLink>
  )
}
