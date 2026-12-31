import { Land } from "@/components/motion/land"
import { fluid, fluidText } from "@/lib/fluid"

const mobileGradient =
  "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 440 243' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect width='100%' height='100%' fill='url(%23g)'/><defs><radialGradient id='g' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(36.201 21.133 -38.265 47.398 60.529 21.157)'><stop stop-color='rgb(255,255,255)' offset='0'/><stop stop-color='rgb(255,250,239)' offset='0.45673'/><stop stop-color='rgb(239,253,237)' offset='1'/></radialGradient></defs></svg>\")"

const desktopGradient =
  "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 1512 442' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect width='100%' height='100%' fill='url(%23g)'/><defs><radialGradient id='g' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(124.4 38.439 -131.49 86.213 208 38.484)'><stop stop-color='rgb(255,255,255)' offset='0'/><stop stop-color='rgb(255,250,239)' offset='0.45673'/><stop stop-color='rgb(239,253,237)' offset='1'/></radialGradient></defs></svg>\")"

export function LegalHero({
  title,
  updatedOn,
}: {
  title: string
  updatedOn: string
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
        className="relative mx-auto w-full max-w-[1512px]"
        style={{
          paddingInline: fluid(24, 120),
          paddingTop: fluid(120, 176),
          paddingBottom: fluid(59, 80),
        }}
      >
        <Land
          side="left"
          distance={40}
          onView={false}
          className="flex w-full flex-col"
          style={{ gap: fluid(12, 24) }}
        >
          <h1
            className="w-full font-medium text-[#1c2f00]"
            style={{
              ...fluidText(56, 72, 52, 70),
              maxWidth: fluid(392, 1013),
            }}
          >
            {title}
          </h1>
          <p className="text-[#707070]" style={fluidText(18, 24, 22, 28)}>
            {updatedOn}
          </p>
        </Land>
      </div>
    </section>
  )
}
