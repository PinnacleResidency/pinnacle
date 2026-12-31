"use client"

import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { BookStrategyButton } from "@/components/cta/book-strategy-button"
import { StrategyCard } from "@/components/layout/mega-menu"
import { fluid, fluidText } from "@/lib/fluid"
import { navClose, navMobile, navOpen, useIsClient } from "@/lib/section-motion"
import {
  activeMegaItemHref,
  megaMenus,
  type MegaMenuId,
} from "@/lib/site-nav"
import { cn } from "@/lib/utils"

const menus = [megaMenus.about, megaMenus.pathways, megaMenus.resources] as const

function mobileMenuLabel(id: MegaMenuId, label: string) {
  return id === "about" ? "About Us" : label
}

function MenuToggleIcon({ open }: { open: boolean }) {
  const reduce = useReducedMotion() ?? false
  const t = reduce ? { duration: 0 } : navOpen

  return (
    <span className="relative block h-[17.5px] w-5" aria-hidden>
      <motion.span
        className="absolute left-0 h-[2.5px] w-5 rounded-full bg-current"
        initial={false}
        animate={open ? { top: 7.5, rotate: 45 } : { top: 0, rotate: 0 }}
        transition={t}
        style={{ originX: 0.5, originY: 0.5 }}
      />
      <motion.span
        className="absolute top-[7.5px] left-0 h-[2.5px] w-5 rounded-full bg-current"
        initial={false}
        animate={{ opacity: open ? 0 : 1 }}
        transition={t}
      />
      <motion.span
        className="absolute left-0 h-[2.5px] w-5 rounded-full bg-current"
        initial={false}
        animate={open ? { top: 7.5, rotate: -45 } : { top: 15, rotate: 0 }}
        transition={t}
        style={{ originX: 0.5, originY: 0.5 }}
      />
    </span>
  )
}

export function MobileNav() {
  const pathname = usePathname()
  const reduce = useReducedMotion() ?? false
  const mounted = useIsClient()
  const [open, setOpen] = useState(false)
  const [pane, setPane] = useState<"root" | "sub">("root")
  const [submenu, setSubmenu] = useState<MegaMenuId>("about")
  const [navPath, setNavPath] = useState(pathname)
  if (navPath !== pathname) {
    setNavPath(pathname)
    setOpen(false)
    setPane("root")
  }
  const drilldown = megaMenus[submenu]
  const currentSubHref = activeMegaItemHref(pathname, drilldown.items)
  const headerH = fluid(48, 72)

  function close() {
    setOpen(false)
    window.setTimeout(() => setPane("root"), reduce ? 0 : 280)
  }

  function openSub(id: MegaMenuId) {
    setSubmenu(id)
    setPane("sub")
  }

  function closeAfterNavigate() {
    window.setTimeout(() => close(), 0)
  }

  useEffect(() => {
    if (!open) return

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false)
        window.setTimeout(() => setPane("root"), reduce ? 0 : 280)
      }
    }

    const html = document.documentElement
    const previous = html.style.overflow
    html.style.overflow = "hidden"
    document.addEventListener("keydown", onKeyDown)

    return () => {
      html.style.overflow = previous
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [open, reduce])

  const itemType = {
    ...fluidText(32, 32, 32, 32),
    letterSpacing: "-0.02em",
  }

  const panelVariants = {
    hidden: {
      opacity: 0,
      transition: reduce ? { duration: 0 } : { ...navClose, delay: 0.16 },
    },
    visible: {
      opacity: 1,
      transition: reduce ? { duration: 0 } : navMobile,
    },
  }

  const listVariants = {
    hidden: {
      transition: reduce
        ? { duration: 0 }
        : { staggerChildren: 0.05, staggerDirection: -1 as const },
    },
    visible: {
      transition: reduce
        ? { duration: 0 }
        : { staggerChildren: 0.07, delayChildren: 0.04 },
    },
  }

  const itemVariants = {
    hidden: {
      y: reduce ? 0 : 24,
      opacity: 0,
      transition: reduce ? { duration: 0 } : navClose,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: reduce ? { duration: 0 } : navMobile,
    },
  }

  return (
    <>
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        className="inline-flex size-11 cursor-pointer items-center justify-center bg-transparent text-[#202020] lg:hidden"
        onClick={() => {
          if (open) close()
          else {
            setPane("root")
            setOpen(true)
          }
        }}
      >
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
        <MenuToggleIcon open={open} />
      </button>

      {mounted
        ? createPortal(
            <AnimatePresence>
              {open ? (
                <motion.div
                  key="mobile-nav-panel"
                  id="mobile-nav-panel"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Menu"
                  className="fixed inset-x-0 bottom-0 z-40 flex flex-col overflow-hidden border-t border-[#d0d0d0] bg-white lg:hidden"
                  style={{ top: headerH }}
                  initial={reduce ? false : "hidden"}
                  animate="visible"
                  exit="hidden"
                  variants={panelVariants}
                >
            <div className="relative min-h-0 flex-1 overflow-hidden">
              <div
                className="absolute inset-0 flex flex-col overflow-y-auto"
                aria-hidden={pane !== "root"}
                style={{
                  transform: pane === "root" ? "translateX(0%)" : "translateX(-100%)",
                  transition: reduce
                    ? "none"
                    : "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                  pointerEvents: pane === "root" ? "auto" : "none",
                }}
              >
                <motion.nav
                  className="flex min-h-full flex-1 flex-col px-6 pt-10"
                  style={{ gap: 40 }}
                  variants={listVariants}
                >
                  {menus.map((menu) => (
                    <motion.button
                      key={menu.id}
                      type="button"
                      onClick={() => openSub(menu.id)}
                      className="flex w-full cursor-pointer items-center justify-between bg-transparent text-left text-black"
                      style={itemType}
                      variants={itemVariants}
                    >
                      {mobileMenuLabel(menu.id, menu.label)}
                      <Image
                        src="/images/nav/angle-right.svg"
                        alt=""
                        width={24}
                        height={24}
                        unoptimized
                        className="block size-6 max-w-none shrink-0"
                      />
                    </motion.button>
                  ))}
                  <motion.div
                    className="mt-auto flex justify-center"
                    style={{ paddingBottom: 48, paddingTop: 40 }}
                    onClick={closeAfterNavigate}
                    variants={itemVariants}
                  >
                    <BookStrategyButton />
                  </motion.div>
                </motion.nav>
              </div>

              <div
                className="absolute inset-0 flex flex-col overflow-y-auto"
                aria-hidden={pane === "root"}
                style={{
                  transform: pane === "root" ? "translateX(100%)" : "translateX(0%)",
                  transition: reduce
                    ? "none"
                    : "transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)",
                  pointerEvents: pane === "sub" ? "auto" : "none",
                }}
              >
                <button
                  type="button"
                  onClick={() => setPane("root")}
                  className="inline-flex w-fit cursor-pointer items-start self-start bg-transparent px-6 text-[#404040]"
                  style={{
                    ...fluidText(18, 18, 20, 20),
                    paddingTop: 32,
                    gap: 4,
                  }}
                >
                  <Image
                    src="/images/nav/angle-left.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="mt-px block size-[18px] max-w-none shrink-0"
                  />
                  Back
                </button>
                <motion.nav
                  className="flex flex-col items-start px-6 pt-10"
                  style={{ gap: 40 }}
                  variants={listVariants}
                >
                  {drilldown.items.map((item) => (
                    <motion.div key={item.label} variants={itemVariants}>
                      <Link
                        href={item.href}
                        onClick={closeAfterNavigate}
                        aria-current={
                          item.href === currentSubHref ? "page" : undefined
                        }
                        className={cn(
                          "inline-flex items-center",
                          item.href === currentSubHref
                            ? "text-[#489832]"
                            : "text-black"
                        )}
                        style={{ ...itemType, gap: 12 }}
                      >
                        {item.label}
                        <Image
                          src="/images/nav/arrow-up-right-32.svg"
                          alt=""
                          width={32}
                          height={32}
                          unoptimized
                          className="block size-8 max-w-none shrink-0"
                        />
                      </Link>
                    </motion.div>
                  ))}
                </motion.nav>
                <div className="mt-6 flex flex-1 flex-col bg-[#fff9ed] px-2.5 pb-5 pt-2">
                  <StrategyCard
                    key={pane === "sub" ? submenu : "parked"}
                    variant="mobile"
                    cropZoom={pane === "sub"}
                    zoomDelay={0.16}
                    onNavigate={closeAfterNavigate}
                  />
                </div>
              </div>
            </div>
                </motion.div>
              ) : null}
            </AnimatePresence>,
            document.body
          )
        : null}
    </>
  )
}
