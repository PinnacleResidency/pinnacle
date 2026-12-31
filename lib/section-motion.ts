"use client"

import { useSyncExternalStore } from "react"

const subscribeNone = () => () => {}

function subscribeDesktop(onChange: () => void) {
  const media = window.matchMedia("(min-width: 1024px)")
  media.addEventListener("change", onChange)
  return () => media.removeEventListener("change", onChange)
}

function getDesktop() {
  return window.matchMedia("(min-width: 1024px)").matches
}

export function useIsClient() {
  return useSyncExternalStore(subscribeNone, () => true, () => false)
}

export const landCards = {
  duration: 1.2,
  ease: [0.22, 1, 0.36, 1] as const,
}

export const inViewOnce = {
  once: true,
  amount: 0.35,
  margin: "0px 0px -8% 0px",
} as const

export const arrowHover = {
  rest: { x: 0 },
  hover: { x: 3 },
}

export const navEase = [0.22, 1, 0.36, 1] as const

export const navOpen = {
  duration: 0.32,
  ease: navEase,
}

export const navClose = {
  duration: 0.22,
  ease: navEase,
}

export const navSwap = {
  duration: 0.28,
  ease: navEase,
}

export const navMobile = {
  duration: 0.4,
  ease: navEase,
}

export function useDesktop() {
  const ready = useIsClient()
  const desktop = useSyncExternalStore(subscribeDesktop, getDesktop, () => false)
  return { desktop: ready && desktop, ready }
}

export function slideFrom(
  side: "left" | "right" | "up",
  desktop: boolean,
  reduce: boolean,
  distance = 32
) {
  if (reduce) return false
  if (!desktop) return { x: 0, y: 8 }
  if (side === "left") return { x: -distance, y: 0 }
  if (side === "right") return { x: distance, y: 0 }
  return { x: 0, y: 12 }
}
