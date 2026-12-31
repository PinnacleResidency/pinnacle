"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useLenis } from "lenis/react"
import { useRef, useState, type ReactNode } from "react"
import { AnimatePresence, motion, useReducedMotion } from "motion/react"

import { BlogPostCard } from "@/components/blog/post-card"
import { fluid, fluidText } from "@/lib/fluid"
import {
  BLOG_PAGE_SIZE_DESKTOP,
  BLOG_PAGE_SIZE_MOBILE,
  blogPageCount,
  blogPageHref,
  blogPaginationItems,
} from "@/lib/blog-pagination"
import { cn } from "@/lib/utils"

type ListingPost = {
  slug: string
  href: string
  image: string
  imageAlt: string
  imageWidth: number
  imageHeight: number
  title: string
}

const pagerEase = [0.22, 1, 0.36, 1] as const

const pagerTransition = {
  duration: 0.5,
  ease: pagerEase,
}

const pagerVariants = {
  enter: (direction: number) => ({
    x: direction >= 0 ? "100%" : "-100%",
  }),
  center: { x: 0 },
  exit: (direction: number) => ({
    x: direction >= 0 ? "-100%" : "100%",
  }),
}

function slicePage(
  posts: readonly ListingPost[],
  page: number,
  pageSize: number
) {
  const totalPages = blogPageCount(posts.length, pageSize)
  const current = Math.min(page, totalPages)
  const start = (current - 1) * pageSize
  return {
    current,
    totalPages,
    posts: posts.slice(start, start + pageSize),
  }
}

function PostsGrid({
  posts,
  land,
  className,
}: {
  posts: readonly ListingPost[]
  land: boolean
  className: string
}) {
  return (
    <ul
      className={cn("w-full list-none", className)}
      style={{
        columnGap: fluid(16, 20),
        rowGap: fluid(16, 24),
      }}
    >
      {posts.map((post, index) => (
        <li key={post.slug} className="min-w-0">
          <BlogPostCard post={post} index={index} land={land} />
        </li>
      ))}
    </ul>
  )
}

function Pagination({
  page,
  totalPages,
  onPage,
  className,
}: {
  page: number
  totalPages: number
  onPage: (page: number) => void
  className: string
}) {
  const items = blogPaginationItems(page, totalPages)

  return (
    <nav
      aria-label="Blog pages"
      className={cn("items-center justify-center self-center", className)}
      style={{
        marginTop: fluid(60, 112),
        gap: 12,
      }}
    >
      {items.map((item, index) => {
        if (item === "ellipsis") {
          return (
            <span
              key={`ellipsis-${index}`}
              className="inline-flex items-center justify-center rounded-[32px] border border-solid border-[#47a62d] bg-white text-[#489832]"
              style={{
                ...fluidText(16, 20, 24, 24),
                width: fluid(42, 50),
                height: fluid(42, 50),
              }}
              aria-hidden
            >
              ...
            </span>
          )
        }

        const current = item === page

        return (
          <Link
            key={item}
            href={blogPageHref(item)}
            scroll={false}
            aria-current={current ? "page" : undefined}
            onClick={(event) => {
              if (
                event.button !== 0 ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey ||
                event.altKey
              ) {
                return
              }
              event.preventDefault()
              onPage(item)
            }}
            className={cn(
              "inline-flex cursor-pointer items-center justify-center rounded-[32px] border border-solid border-[#47a62d]",
              current ? "bg-[#489832] text-white" : "bg-white text-[#489832]"
            )}
            style={{
              ...fluidText(16, 20, 24, 24),
              width: fluid(42, 50),
              height: fluid(42, 50),
            }}
          >
            {item}
          </Link>
        )
      })}
    </nav>
  )
}

function SlidingPage({
  page,
  direction,
  reduce,
  children,
}: {
  page: number
  direction: number
  reduce: boolean
  children: ReactNode
}) {
  return (
    <div className="relative overflow-hidden">
      <AnimatePresence initial={false} custom={direction} mode="popLayout">
        <motion.div
          key={page}
          custom={direction}
          variants={reduce ? undefined : pagerVariants}
          initial={reduce ? false : "enter"}
          animate="center"
          exit={reduce ? undefined : "exit"}
          transition={reduce ? { duration: 0 } : pagerTransition}
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}

export function BlogPagedPosts({
  posts,
  page: initialPage,
}: {
  posts: readonly ListingPost[]
  page: number
}) {
  const router = useRouter()
  const lenis = useLenis()
  const reduce = useReducedMotion() ?? false
  const [page, setPage] = useState(initialPage)
  const [direction, setDirection] = useState(0)
  const [hasPaged, setHasPaged] = useState(false)
  const [pageFromUrl, setPageFromUrl] = useState(initialPage)
  const cardsRef = useRef<HTMLDivElement>(null)
  if (pageFromUrl !== initialPage) {
    setPageFromUrl(initialPage)
    setDirection(initialPage > pageFromUrl ? 1 : -1)
    setPage(initialPage)
  }

  function scrollToFirstCard() {
    const target = cardsRef.current
    if (!target) return

    const header = document.querySelector("header")
    const offset = -((header?.getBoundingClientRect().height ?? 64) + 12)

    if (lenis) {
      lenis.scrollTo(target, {
        offset,
        immediate: reduce,
        duration: reduce ? 0 : 0.7,
      })
      return
    }

    const top = window.scrollY + target.getBoundingClientRect().top + offset
    window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" })
  }

  function goTo(next: number) {
    if (next === page) return
    setHasPaged(true)
    setDirection(next > page ? 1 : -1)
    setPage(next)
    router.push(blogPageHref(next), { scroll: false })
    scrollToFirstCard()
  }

  const mobile = slicePage(posts, page, BLOG_PAGE_SIZE_MOBILE)
  const desktop = slicePage(posts, page, BLOG_PAGE_SIZE_DESKTOP)
  const land = !hasPaged

  return (
    <>
      <div ref={cardsRef} style={{ marginTop: fluid(40, 60) }}>
        <div className="lg:hidden">
          <SlidingPage page={mobile.current} direction={direction} reduce={reduce}>
            <PostsGrid
              posts={mobile.posts}
              land={land}
              className="grid grid-cols-1"
            />
          </SlidingPage>
        </div>
        <div className="hidden lg:block">
          <SlidingPage
            page={desktop.current}
            direction={direction}
            reduce={reduce}
          >
            <PostsGrid
              posts={desktop.posts}
              land={land}
              className="grid grid-cols-3"
            />
          </SlidingPage>
        </div>
      </div>

      <Pagination
        page={mobile.current}
        totalPages={mobile.totalPages}
        onPage={goTo}
        className="flex lg:hidden"
      />
      <Pagination
        page={desktop.current}
        totalPages={desktop.totalPages}
        onPage={goTo}
        className="hidden lg:flex"
      />
    </>
  )
}
