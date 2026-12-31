"use client"

import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"

import { fromContainer, fluidText } from "@/lib/fluid"
import { cn } from "@/lib/utils"

const MotionLink = motion.create(Link)

const discHover = {
  rest: { x: 0, y: 0 },
  hover: { x: 2, y: -2 },
  tap: { x: 0, y: 0 },
}

const variants = {
  primary: {
    link: "border-[#47a62d] bg-[#489832] text-white",
    disc: "bg-white",
    arrow: "/images/hero/arrow-up-right.svg",
  },
  onGreen: {
    link: "border-[#47a62d] bg-white text-[#283d22]",
    disc: "bg-[#489832]",
    arrow: "/images/pathways/arrow-book-on-green.svg",
  },
} as const

export function BookStrategyButton({
  className,
  variant = "primary",
  fit = "hug",
  href = "/book",
  target,
  rel,
  type,
  disabled,
  presentational = false,
  children = "Book a Strategy Session",
}: {
  className?: string
  variant?: keyof typeof variants
  fit?: "hug" | "card"
  href?: string
  target?: string
  rel?: string
  type?: "button" | "submit"
  disabled?: boolean
  presentational?: boolean
  children?: ReactNode
}) {
  const reduce = useReducedMotion() ?? false
  const styles = variants[variant]
  const line = variant === "onGreen" ? 26 : 22
  const cardFit = fit === "card"
  const disc = cardFit ? fromContainer(42) : undefined
  const arrow = cardFit ? fromContainer(26) : undefined

  const classNames = cn(
    "inline-flex cursor-pointer items-center justify-center overflow-hidden rounded-[32px] border border-solid font-medium whitespace-nowrap",
    cardFit ? "max-w-full" : "w-fit gap-2.5 py-2 pr-2 pl-5",
    type && "disabled:cursor-not-allowed disabled:opacity-60",
    styles.link,
    className
  )
  const style = cardFit
    ? {
        fontSize: fromContainer(20),
        lineHeight: fromContainer(line),
        letterSpacing: "-0.02em",
        paddingTop: fromContainer(8),
        paddingBottom: fromContainer(8),
        paddingRight: fromContainer(8),
        paddingLeft: fromContainer(20),
        gap: fromContainer(10),
        borderRadius: fromContainer(32),
      }
    : fluidText(20, 20, line, 26)

  const content = (
    <>
      {children}
      <motion.span
        variants={discHover}
        className={cn(
          "flex shrink-0 items-center justify-center rounded-full shadow-[0px_2px_2px_rgb(0_0_0_/_0.1)]",
          cardFit ? undefined : "size-[42px] p-2",
          styles.disc
        )}
        style={
          cardFit
            ? { width: disc, height: disc, padding: fromContainer(8) }
            : undefined
        }
        transition={{ type: "spring", stiffness: 420, damping: 24 }}
      >
        <Image
          src={styles.arrow}
          alt=""
          width={26}
          height={26}
          unoptimized
          className="block max-w-none"
          style={
            cardFit
              ? { width: arrow, height: arrow }
              : { width: 26, height: 26 }
          }
        />
      </motion.span>
    </>
  )

  const motionProps = reduce
    ? {}
    : {
        initial: "rest" as const,
        whileHover: "hover" as const,
        whileTap: disabled ? undefined : ("tap" as const),
      }

  if (presentational) {
    return (
      <motion.span
        data-cta=""
        aria-hidden
        className={classNames}
        style={style}
      >
        {content}
      </motion.span>
    )
  }

  if (type) {
    return (
      <motion.button
        type={type}
        disabled={disabled}
        data-cta=""
        className={classNames}
        style={style}
        {...motionProps}
      >
        {content}
      </motion.button>
    )
  }

  return (
    <MotionLink
      href={href}
      target={target}
      rel={rel}
      data-cta=""
      className={classNames}
      style={style}
      {...motionProps}
    >
      {content}
    </MotionLink>
  )
}
