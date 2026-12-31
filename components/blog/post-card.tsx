"use client"

import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"

import { CropZoom, Land } from "@/components/motion/land"
import { cardLinkClass } from "@/lib/card-link"
import { fluid, fluidText } from "@/lib/fluid"
import { cn } from "@/lib/utils"

function CoverImage({
  post,
}: {
  post: {
    image: string
    imageAlt: string
    imageWidth: number
    imageHeight: number
  }
}) {
  return (
    <Image
      src={post.image}
      alt={post.imageAlt}
      width={post.imageWidth}
      height={post.imageHeight}
      sizes="(min-width: 1024px) 394px, 384px"
      className="absolute inset-0 size-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
    />
  )
}

function Card({
  post,
  cover,
}: {
  post: {
    href: string
    image: string
    imageAlt: string
    imageWidth: number
    imageHeight: number
    title: string
  }
  cover: ReactNode
}) {
  return (
    <Link
      href={post.href}
      data-cta=""
      className={cn(
        "group flex w-full flex-col overflow-hidden rounded-[20px] border border-solid border-[#e4e2dd] bg-white lg:rounded-[24px]",
        cardLinkClass
      )}
      style={{
        height: fluid(400, 520),
        padding: fluid(4, 8),
      }}
    >
      <div
        className="relative overflow-hidden rounded-[16px] border border-solid border-[#c7e2c0]"
        style={{ height: fluid(280, 364) }}
      >
        {cover}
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
        <p className="text-[#202020]" style={fluidText(18, 20, 22, 28)}>
          {post.title}
        </p>
        <span
          className="inline-flex w-fit items-center border-b border-[#202020] font-medium text-[#202020]"
          style={{
            ...fluidText(16, 18, 20, 24),
            gap: fluid(6, 10),
          }}
        >
          Read article
          <Image
            src="/images/knowledge/arrow-read.svg"
            alt=""
            width={18}
            height={18}
            unoptimized
            className="block max-w-none"
            style={{
              width: fluid(18, 20),
              height: fluid(18, 20),
            }}
          />
        </span>
      </div>
    </Link>
  )
}

export function BlogPostCard({
  post,
  index,
  land = true,
}: {
  post: {
    href: string
    image: string
    imageAlt: string
    imageWidth: number
    imageHeight: number
    title: string
  }
  index: number
  land?: boolean
}) {
  if (!land) {
    return (
      <Card
        post={post}
        cover={<CoverImage post={post} />}
      />
    )
  }

  return (
    <Land delay={index * 0.08}>
      <Card
        post={post}
        cover={
          <CropZoom className="absolute inset-0" delay={index * 0.08}>
            <CoverImage post={post} />
          </CropZoom>
        }
      />
    </Land>
  )
}
