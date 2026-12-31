"use client"

import { usePathname } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  LayoutGroup,
  motion,
  useReducedMotion,
} from "motion/react"

import { Logo } from "@/components/branding/logo"
import { GetStartedButton } from "@/components/cta/get-started-button"
import { MegaMenu } from "@/components/layout/mega-menu"
import { MobileNav } from "@/components/layout/mobile-nav"
import { fluid, fluidText } from "@/lib/fluid"
import { navClose, navOpen } from "@/lib/section-motion"
import {
  activeMegaId,
  megaMenus,
  type MegaMenuId,
} from "@/lib/site-nav"
import { cn } from "@/lib/utils"

const menus = [megaMenus.about, megaMenus.pathways, megaMenus.resources] as const
const menuOrder: MegaMenuId[] = ["about", "pathways", "resources"]

function AngleDown() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 18 18"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className="block size-[18px]"
    >
      <path
        d="M4.5 6.75 9 11.25 13.5 6.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export function SiteHeader() {
  const pathname = usePathname()
  const reduce = useReducedMotion() ?? false
  const [openMenu, setOpenMenu] = useState<MegaMenuId | null>(null)
  const [direction, setDirection] = useState(0)
  const [menuPath, setMenuPath] = useState(pathname)
  const closeTimer = useRef<number | null>(null)
  const enter = reduce ? { duration: 0 } : navOpen
  const leave = reduce ? { duration: 0 } : navClose

  if (menuPath !== pathname) {
    setMenuPath(pathname)
    setOpenMenu(null)
  }

  function clearCloseTimer() {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current)
      closeTimer.current = null
    }
  }

  function open(menu: MegaMenuId) {
    clearCloseTimer()
    setDirection(
      openMenu
        ? menuOrder.indexOf(menu) >= menuOrder.indexOf(openMenu)
          ? 1
          : -1
        : 0
    )
    setOpenMenu(menu)
  }

  function scheduleClose() {
    clearCloseTimer()
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140)
  }

  useEffect(() => {
    return () => clearCloseTimer()
  }, [])

  useEffect(() => {
    if (!openMenu) return

    function onPointerDown(event: PointerEvent) {
      const target = event.target as HTMLElement | null
      if (target?.closest("[data-mega-trigger]") || target?.closest("[data-mega-panel]")) {
        return
      }
      setOpenMenu(null)
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenMenu(null)
    }

    document.addEventListener("pointerdown", onPointerDown)
    document.addEventListener("keydown", onKeyDown)
    return () => {
      document.removeEventListener("pointerdown", onPointerDown)
      document.removeEventListener("keydown", onKeyDown)
    }
  }, [openMenu])

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-[15px]">
      <div
        className="relative mx-auto w-full max-w-[1512px]"
        onMouseLeave={scheduleClose}
      >
        <div
          className="relative flex w-full items-center justify-between"
          style={{
            height: fluid(48, 72),
            paddingInline: fluid(20, 100),
          }}
        >
          <Logo />

          <LayoutGroup id="primary-nav">
            <nav
              aria-label="Primary"
              className="absolute left-1/2 hidden -translate-x-1/2 items-center lg:flex"
              style={{ gap: fluid(24, 60) }}
            >
              {menus.map((menu) => {
                const isOpen = openMenu === menu.id

                return (
                  <button
                    key={menu.id}
                    type="button"
                    data-mega-trigger=""
                    aria-expanded={isOpen}
                    aria-haspopup="true"
                    aria-current={
                      activeMegaId(pathname) === menu.id ? "page" : undefined
                    }
                    onMouseEnter={() => open(menu.id)}
                    onFocus={() => open(menu.id)}
                    onClick={() => open(menu.id)}
                    className={cn(
                      "relative inline-flex cursor-pointer items-center gap-2 bg-transparent font-normal outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#489832]",
                      isOpen ? "text-[#1c2f00]" : "text-[#202020]"
                    )}
                    style={fluidText(18, 18, 24, 24)}
                  >
                    {menu.label}
                    <motion.span
                      className="inline-flex"
                      initial={false}
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={reduce ? { duration: 0 } : navOpen}
                    >
                      <AngleDown />
                    </motion.span>
                    {isOpen ? (
                      reduce ? (
                        <span className="absolute inset-x-0 -bottom-1 h-px bg-[#489832]" />
                      ) : (
                        <motion.span
                          layoutId="nav-mega-underline"
                          className="absolute inset-x-0 -bottom-1 h-px bg-[#489832]"
                          transition={navOpen}
                        />
                      )
                    ) : null}
                  </button>
                )
              })}
            </nav>
          </LayoutGroup>

          <div className="flex items-center">
            <div className="hidden lg:block">
              <GetStartedButton />
            </div>
            <MobileNav />
          </div>
        </div>

        <AnimatePresence>
          {openMenu ? (
            <motion.div
              key="mega-panel"
              data-mega-panel=""
              className="absolute inset-x-0 top-full z-50 hidden overflow-hidden lg:block"
              style={{ paddingInline: fluid(20, 100) }}
              initial={reduce ? false : { height: 0 }}
              animate={{ height: "auto" }}
              exit={{ height: 0, transition: leave }}
              transition={enter}
              onMouseEnter={clearCloseTimer}
            >
              <motion.div
                initial={reduce ? false : { y: -12 }}
                animate={{ y: 0 }}
                exit={{ y: -8, transition: leave }}
                transition={enter}
                style={{ paddingTop: 8, paddingBottom: 16 }}
              >
                <MegaMenu
                  menuId={openMenu}
                  direction={direction}
                  onNavigate={() => setOpenMenu(null)}
                />
              </motion.div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  )
}
