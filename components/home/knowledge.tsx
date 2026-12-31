import { BookStrategyButton } from "@/components/cta/book-strategy-button"
import { KnowledgeArticles } from "@/components/home/knowledge-articles"
import { getFeaturedBlogPosts } from "@/lib/blog"
import { fluid, fluidText } from "@/lib/fluid"

export async function Knowledge() {
  const featuredBlogPosts = await getFeaturedBlogPosts()

  return (
    <section id="knowledge" className="overflow-x-clip bg-[#fffaef]">
      <div
        className="mx-auto flex w-full max-w-[1512px] flex-col items-center"
        style={{
          paddingInline: fluid(24, 121),
          paddingTop: fluid(60, 100),
          paddingBottom: fluid(73, 100),
          gap: fluid(40, 40),
        }}
      >
        <h2
          className="w-full text-center font-medium text-[#707070] lg:whitespace-nowrap"
          style={{
            ...fluidText(44, 60, 45, 68),
            maxWidth: fluid(392, 697),
          }}
        >
          Pinnacle Knowledge Base
        </h2>

        <KnowledgeArticles posts={featuredBlogPosts} />

        <div
          className="flex w-full flex-col items-center"
          style={{
            marginTop: fluid(20, 20),
            maxWidth: fluid(392, 790),
            gap: fluid(24, 24),
          }}
        >
          <p
            className="w-full text-center text-[#606060] lg:whitespace-nowrap"
            style={{
              ...fluidText(22, 24, 28, 28),
              maxWidth: fluid(392, 790),
            }}
          >
            There&apos;s more where these came from, click on the button below
            to read more
          </p>
          <BookStrategyButton href="/blog">See more content</BookStrategyButton>
        </div>
      </div>
    </section>
  )
}
