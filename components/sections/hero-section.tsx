import { ButtonLink } from "@/components/button-link"
import { profile } from "@/data/portfolio-data"

export function HeroSection() {
  return (
    <section id="top" className="pb-10 pt-12 sm:pb-16 sm:pt-20">
      <div className="mx-auto grid max-w-5xl items-center gap-8 px-4 sm:px-5 md:grid-cols-[1fr_auto] md:gap-8">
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
        {/* Cut-out portrait that sits directly on the page (see .hero-photo in globals.css) */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={profile.photo}
          alt={`Portrait of ${profile.name}`}
          width={640}
          height={846}
          className="hero-photo order-first mx-auto -mb-4 w-56 sm:w-64 md:order-none md:-my-8 md:w-80 lg:w-[22rem]"
        />
      </div>
    </section>
  )
}
