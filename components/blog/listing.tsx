import { BlogPagedPosts } from "@/components/blog/paged-posts"
import { fluid, fluidText } from "@/lib/fluid"
import type { BlogPost } from "@/lib/blog"

const mobileGradient =
  "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 440 1930' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect width='100%' height='100%' fill='url(%23g)'/><defs><radialGradient id='g' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(36.201 167.84 -38.265 376.45 60.529 168.04)'><stop stop-color='rgb(255,255,255)' offset='0'/><stop stop-color='rgb(255,250,239)' offset='0.45673'/><stop stop-color='rgb(239,253,237)' offset='1'/></radialGradient></defs></svg>\")"

const desktopGradient =
  "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1512 2400' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect width='100%' height='100%' fill='url(%23g)'/><defs><radialGradient id='g' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(124.4 208.72 -131.49 468.12 208 208.96)'><stop stop-color='rgb(255,255,255)' offset='0'/><stop stop-color='rgb(255,250,239)' offset='0.45673'/><stop stop-color='rgb(239,253,237)' offset='1'/></radialGradient></defs></svg>\")"

export function BlogListing({
  posts,
  page,
}: {
  posts: readonly BlogPost[]
  page: number
}) {
  return (
    <section
      className="relative overflow-x-hidden bg-white"
      style={{ marginTop: `calc(${fluid(48, 64)} * -1)` }}
    >
      <div
        className="pointer-events-none absolute inset-0 bg-no-repeat lg:hidden"
        style={{ backgroundImage: mobileGradient, backgroundSize: "100% 100%" }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 hidden bg-no-repeat lg:block"
        style={{ backgroundImage: desktopGradient, backgroundSize: "100% 100%" }}
        aria-hidden
      />

      <div
        className="relative mx-auto flex w-full max-w-[1512px] flex-col"
        style={{
          paddingInline: fluid(24, 121),
          paddingTop: fluid(100, 140),
          paddingBottom: fluid(72, 120),
        }}
      >
        <h1
          className="w-full font-medium"
          style={{
            ...fluidText(49, 72, 52, 70),
            maxWidth: fluid(392, 1013),
          }}
        >
          <span className="text-[#1c2f00]">Clear, practical answers </span>
          <span className="text-[#707070]">
            to the questions that come up most in EB-1A and EB-2 NIW petitions
          </span>
        </h1>

        <BlogPagedPosts posts={posts} page={page} />
      </div>
    </section>
  )
}
