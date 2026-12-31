"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useState } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { cardLinkClass } from "@/lib/card-link"
import { fluid, fluidText } from "@/lib/fluid"
import { navOpen, navSwap } from "@/lib/section-motion"
import {
  activeMegaItemHref,
  megaMenus,
  type MegaItem,
  type MegaMenuId,
} from "@/lib/site-nav"
import { cn } from "@/lib/utils"

function closeAfterClick(onNavigate?: () => void) {
  window.setTimeout(() => onNavigate?.(), 0)
}

export function StrategyCard({
  variant = "desktop",
  onNavigate,
  cropZoom = false,
  zoomDelay = 0,
}: {
  variant?: "desktop" | "mobile"
  onNavigate?: () => void
  cropZoom?: boolean
  zoomDelay?: number
}) {
  const reduce = useReducedMotion() ?? false
  const mobile = variant === "mobile"

  return (
    <Link
      href="/book"
      data-cta=""
      onClick={() => closeAfterClick(onNavigate)}
      className={cn(
        "relative block overflow-hidden rounded-[20px]",
        mobile && "shrink-0",
        cardLinkClass
      )}
      style={
        mobile
          ? {
              width: "100%",
              height: "clamp(220px, 32svh, 280px)",
            }
          : {
              width: fluid(220, 520),
              aspectRatio: "600 / 380",
            }
      }
    >
      <motion.div
        className="absolute inset-0"
        initial={cropZoom && !reduce ? { scale: 1.08 } : false}
        animate={{ scale: 1 }}
        transition={{ ...navOpen, delay: zoomDelay }}
      >
        <Image
          src="/images/nav/strategy-session.jpg"
          alt=""
          width={1044}
          height={1863}
          className={cn(
            "absolute max-w-none",
            mobile
              ? "inset-0 h-full w-full object-cover"
              : "top-[-151.39%] left-[0.01%] h-[278.85%] w-full"
          )}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-[rgba(15,15,15,0.75)] to-[#0d1a0b]" />

      <div
        className="absolute inset-x-0 bottom-0 flex flex-col items-start"
        style={{
          padding: mobile ? "20px 20px 24px" : fluid(20, 32),
          gap: mobile ? 16 : fluid(16, 24),
        }}
      >
        <div className="flex w-full flex-col gap-2.5">
          <p
            className="font-medium text-[#aaa]"
            style={mobile ? fluidText(24, 28, 28, 34) : fluidText(20, 28, 24, 32)}
          >
            Book a <span className="text-white">Strategy Session</span>
          </p>
          <p
            className="text-[#ddd]"
            style={mobile ? fluidText(16, 18, 20, 22) : fluidText(14, 18, 18, 22)}
          >
            A focused conversation about your background and options.
          </p>
        </div>

        <span
          className="inline-flex items-center gap-2.5 border-b border-solid border-white font-medium text-white"
          style={mobile ? fluidText(16, 18, 20, 22) : fluidText(16, 18, 20, 24)}
        >
          Get Started
          <Image
            src="/images/nav/arrow-up-right-white.svg"
            alt=""
            width={20}
            height={20}
            unoptimized
            className="block size-5 max-w-none"
          />
        </span>
      </div>
    </Link>
  )
}

function MenuLinks({
  items,
  onNavigate,
}: {
  items: readonly MegaItem[]
  onNavigate?: () => void
}) {
  const pathname = usePathname()
  const reduce = useReducedMotion() ?? false
  const currentHref = activeMegaItemHref(pathname, items)
  const hoverScope = `${pathname}:${items.map((item) => item.href).join("|")}`
  const [hoveredHref, setHoveredHref] = useState<string | undefined>()
  const [hoverScopeSeen, setHoverScopeSeen] = useState(hoverScope)
  if (hoverScopeSeen !== hoverScope) {
    setHoverScopeSeen(hoverScope)
    setHoveredHref(undefined)
  }
  const activeHref = hoveredHref ?? currentHref ?? items[0]?.href
  const active = items.find((item) => item.href === activeHref) ?? items[0]

  return (
    <ul className="flex flex-col" style={{ gap: fluid(14, 20) }}>
      {items.map((item) => {
        const isActive = item.href === active?.href

        return (
          <li key={item.href + item.label}>
            <Link
              href={item.href}
              onClick={() => closeAfterClick(onNavigate)}
              onFocus={() => setHoveredHref(item.href)}
              onMouseEnter={() => setHoveredHref(item.href)}
              aria-current={item.href === currentHref ? "page" : undefined}
              className={cn(
                "inline-flex items-center underline-offset-4 transition-colors",
                isActive
                  ? "text-[#489832] underline"
                  : "text-[#202020] hover:text-[#489832] hover:underline"
              )}
              style={{
                ...fluidText(18, 22, 24, 28),
                gap: fluid(8, 12),
              }}
            >
              {item.label}
              <motion.span
                className="inline-flex shrink-0"
                animate={
                  reduce ? undefined : { x: isActive ? 3 : 0, y: isActive ? -3 : 0 }
                }
                transition={{ type: "spring", stiffness: 420, damping: 24 }}
              >
                <Image
                  src="/images/nav/arrow-up-right.svg"
                  alt=""
                  width={50}
                  height={50}
                  unoptimized
                  className={cn(
                    "block max-w-none",
                    isActive && "opacity-80"
                  )}
                  style={{
                    width: fluid(16, 20),
                    height: fluid(16, 20),
                  }}
                />
              </motion.span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}

export function MegaMenu({
  menuId,
  direction = 0,
  onNavigate,
}: {
  menuId: MegaMenuId
  direction?: number
  onNavigate?: () => void
}) {
  const reduce = useReducedMotion() ?? false
  const menu = megaMenus[menuId]
  const slide = direction === 0 || reduce ? 0 : 16 * direction

  return (
    <div
      className="flex w-full items-stretch overflow-hidden rounded-[24px] border border-[#e8e8e8] bg-white"
      style={{ gap: 0 }}
    >
      <div
        className="relative flex min-w-0 flex-1 flex-col overflow-hidden bg-white"
        style={{
          gap: fluid(20, 32),
          padding: fluid(20, 40),
        }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={menuId}
            className="flex flex-col"
            style={{ gap: fluid(20, 32) }}
            initial={slide ? { x: slide, opacity: 0 } : false}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: slide ? -slide : 0, opacity: reduce ? 1 : 0 }}
            transition={reduce ? { duration: 0 } : navSwap}
          >
            <p
              className="font-medium text-[#1c2f00]"
              style={fluidText(22, 28, 26, 32)}
            >
              {menu.label}
            </p>
            <MenuLinks items={menu.items} onNavigate={onNavigate} />
          </motion.div>
        </AnimatePresence>
      </div>

      {menu.showCard ? (
        <div
          className="flex shrink-0 items-center justify-center bg-[#fff9ed]"
          style={{ padding: fluid(20, 40) }}
        >
          <StrategyCard cropZoom onNavigate={onNavigate} />
        </div>
      ) : null}
    </div>
  )
}
