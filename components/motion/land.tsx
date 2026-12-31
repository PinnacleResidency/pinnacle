"use client"

import type { CSSProperties, ReactNode } from "react"
import { motion, useReducedMotion } from "motion/react"

import {
  inViewOnce,
  landCards,
  slideFrom,
  useDesktop,
} from "@/lib/section-motion"

type Side = "left" | "right" | "up"

export function Land({
  children,
  className,
  style,
  side = "up",
  delay = 0,
  distance = 32,
  onView = true,
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
  side?: Side
  delay?: number
  distance?: number
  onView?: boolean
}) {
  const reduce = useReducedMotion() ?? false
  const { desktop, ready } = useDesktop()
  const forkKey = `${ready ? (desktop ? "d" : "m") : "s"}`

  return (
    <motion.div
      key={forkKey}
      className={className}
      style={style}
      initial={ready ? slideFrom(side, desktop, reduce, distance) : false}
      animate={onView ? undefined : { x: 0, y: 0 }}
      whileInView={onView ? { x: 0, y: 0 } : undefined}
      viewport={onView ? inViewOnce : undefined}
      transition={{ ...landCards, delay }}
    >
      {children}
    </motion.div>
  )
}

export function CropZoom({
  children,
  className,
  style,
  delay = 0,
  onView = true,
}: {
  children: ReactNode
  className?: string
  style?: CSSProperties
  delay?: number
  onView?: boolean
}) {
  const reduce = useReducedMotion() ?? false
  const { ready } = useDesktop()

  return (
    <motion.div
      className={className}
      style={style}
      initial={ready && !reduce ? { scale: 1.08 } : false}
      animate={onView ? undefined : { scale: 1 }}
      whileInView={onView ? { scale: 1 } : undefined}
      viewport={onView ? inViewOnce : undefined}
      transition={{ ...landCards, delay }}
    >
      {children}
    </motion.div>
  )
}
