import { ButtonLink } from "@/components/button-link"
import { profile } from "@/data/portfolio-data"

export function HeroSection() {
  return (
    <section id="top" className="pb-10 pt-12 sm:pb-16 sm:pt-20">
      <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 sm:px-5 md:grid-cols-[1fr_auto] md:gap-14">
        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.08em] text-primary">{profile.role}</p>
          <h1 className="mb-4 font-serif text-5xl font-bold tracking-tight sm:text-6xl">{profile.name}</h1>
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
          {/* Light mode: photo with a page-coloured background in a rounded frame */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={profile.photoLight}
            alt={`Portrait of ${profile.name}`}
            width={640}
            height={800}
            className="aspect-[4/5] w-44 rounded-3xl object-cover shadow-xl ring-1 ring-border sm:w-52 md:w-72 lg:w-80 dark:hidden"
          />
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
