import { ContactForm } from "@/components/contact/form"
import { BlogCta } from "@/components/blog/cta"
import { Land } from "@/components/motion/land"
import { fluid, fluidText } from "@/lib/fluid"

export function ContactPage() {
  return (
    <>
      <section
        className="relative overflow-x-hidden bg-[#fffaef]"
        style={{ marginTop: `calc(${fluid(48, 64)} * -1)` }}
      >
        <div
          className="relative mx-auto flex w-full max-w-[1512px] flex-col"
          style={{
            paddingInline: fluid(20, 120),
            paddingTop: fluid(120, 156),
            paddingBottom: fluid(62, 80),
            gap: fluid(24, 32),
          }}
        >
          <h1
            className="font-medium text-[#707070]"
            style={{
              ...fluidText(56, 72, 52, 70),
              maxWidth: fluid(245, 585),
            }}
          >
            Let’s get in touch
          </h1>
          <Land onView={false}>
            <ContactForm />
          </Land>
        </div>
      </section>
      <BlogCta />
    </>
  )
}
