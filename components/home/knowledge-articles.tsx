"use client"

import Image from "next/image"
import Link from "next/link"
import { motion, useReducedMotion } from "motion/react"

import { type BlogPost } from "@/lib/blog"
import { cardLinkClass } from "@/lib/card-link"
import { fluid, fluidText } from "@/lib/fluid"
import { cn } from "@/lib/utils"
import {
  arrowHover,
  inViewOnce,
  landCards,
  useDesktop,
} from "@/lib/section-motion"

const MotionLink = motion.create(Link)

export function KnowledgeArticles({ posts }: { posts: readonly BlogPost[] }) {
  const reduce = useReducedMotion() ?? false
  const { desktop, ready } = useDesktop()
  const forkKey = `${ready ? (desktop ? "d" : "m") : "s"}`

  return (
    <ul
      className="flex w-full list-none flex-col lg:flex-row"
      style={{ gap: fluid(16, 20) }}
    >
      {posts.map((article, index) => (
        <li key={`${article.href}-${forkKey}`} className="min-w-0 lg:flex-1">
          <MotionLink
            href={article.href}
            data-cta=""
            className={cn(
              "group flex w-full flex-col overflow-hidden rounded-[20px] border border-solid border-[#e4e2dd] bg-white lg:rounded-[24px]",
              cardLinkClass
            )}
            style={{
              height: fluid(400, 520),
              padding: fluid(4, 8),
            }}
            initial={reduce ? false : "rest"}
            whileHover={reduce ? undefined : "hover"}
          >
            <div
              className="relative overflow-hidden rounded-[16px] border border-solid border-[#c7e2c0]"
              style={{ height: fluid(280, 364) }}
            >
              <motion.div
                className="absolute inset-0"
                initial={
                  ready && !reduce
                    ? { scale: 1.08 }
                    : false
                }
                whileInView={{ scale: 1 }}
                viewport={inViewOnce}
                transition={{ ...landCards, delay: index * 0.08 }}
              >
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 394px, 384px"
                  className="object-cover lg:transition-transform lg:duration-500 lg:ease-out lg:group-hover:scale-[1.04] motion-reduce:lg:group-hover:scale-100"
                />
              </motion.div>
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[rgba(67,109,5,0)] to-[rgba(3,20,1,0.8)]"
                aria-hidden
              />
            </div>
            <div
              className="flex flex-1 flex-col justify-end"
              style={{
                paddingInline: fluid(12, 12),
                paddingBottom: fluid(14, 16),
                gap: fluid(16, 24),
              }}
            >
              <p className="text-[#202020]" style={fluidText(18, 24, 22, 32)}>
                {article.title}
              </p>
              <span
                className="inline-flex w-fit items-center border-b border-[#202020] font-medium text-[#202020] lg:hidden"
                style={{
                  ...fluidText(16, 16, 20, 20),
                  gap: 6,
                }}
              >
                Read article
                <motion.span
                  variants={arrowHover}
                  className="inline-flex"
                  transition={{ type: "spring", stiffness: 420, damping: 24 }}
                >
                  <Image
                    src="/images/knowledge/arrow-read.svg"
                    alt=""
                    width={18}
                    height={18}
                    unoptimized
                    className="block size-[18px] max-w-none"
                  />
                </motion.span>
              </span>
            </div>
          </MotionLink>
        </li>
      ))}
    </ul>
  )
}
