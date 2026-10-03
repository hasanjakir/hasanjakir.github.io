import { ButtonLink } from "@/components/button-link"
import { profile } from "@/data/portfolio-data"

export function HeroSection() {
  return (
    <section id="top" className="pb-10 pt-12 sm:pb-16 sm:pt-20">
      <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 sm:px-5 md:grid-cols-[1fr_auto] md:gap-14">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.08em] text-primary">{profile.role}</p>
          <h1 className="mb-4 font-display text-[clamp(1.75rem,8.4vw,3.4rem)] font-bold uppercase leading-tight tracking-[0.14em]">{profile.name}</h1>
          <p className="text-lg font-medium">{profile.lab}</p>
          <p className="mb-4 text-muted-foreground">
            {profile.address} · Advisor: {profile.advisor}
          </p>
          <p className="max-w-[58ch] text-muted-foreground">{profile.summary}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <ButtonLink href="/#research" variant="primary">
              View research
            </ButtonLink>
            <ButtonLink href={profile.scholar} external>
              Google Scholar
            </ButtonLink>
            {profile.cv && (
              <ButtonLink href={profile.cv} external>
                Download CV
              </ButtonLink>
            )}
            {profile.email && <ButtonLink href={`mailto:${profile.email}`}>Email me</ButtonLink>}
          </div>
        </div>
        <div className="order-first md:order-none">
          {/* Light mode: cut-out portrait in front of a soft tinted circle; the head rises above it.
              The bottom corners are rounded to the circle's radius so the jacket ends along its curve. */}
          <div className="relative aspect-[4/5] w-48 sm:w-56 md:w-72 lg:w-80 dark:hidden">
            <div className="absolute inset-x-0 bottom-0 aspect-square rounded-full bg-gradient-to-br from-primary/20 via-primary/10 to-muted" />
            <div className="absolute inset-0 overflow-hidden [border-radius:0_0_50%_50%/0_0_40%_40%]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={profile.photoCutout}
                alt={`Portrait of ${profile.name}`}
                width={640}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
          {/* Dark mode: navy-toned copy that fades into the page (see .hero-photo in globals.css) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.photoDark}
            alt={`Portrait of ${profile.name}`}
            width={640}
            height={800}
            loading="lazy"
            className="hero-photo hidden aspect-[4/5] w-44 object-cover sm:w-52 md:w-72 lg:w-80 dark:block"
          />
        </div>
      </div>
    </section>
  )
}
