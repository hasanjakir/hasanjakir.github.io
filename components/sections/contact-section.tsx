import { ButtonLink } from "@/components/button-link"
import { Section } from "@/components/section"
import { SocialIcons } from "@/components/social-icons"
import { profile } from "@/data/portfolio-data"

export function ContactSection() {
  return (
    <Section id="contact" alt className="text-center">
      <div className="mx-auto max-w-xl">
        <h2 className="mb-3 font-serif text-3xl font-bold tracking-tight sm:text-4xl">Get in touch</h2>
        <p className="text-muted-foreground">
          Interested in collaboration or have a question about my research? I&apos;d be glad to hear from you.
        </p>
        <div className="my-6 flex flex-wrap justify-center gap-3">
          {profile.email && (
            <ButtonLink href={`mailto:${profile.email}`} variant="primary">
              Send email
            </ButtonLink>
          )}
          <ButtonLink href="https://www.linkedin.com/in/hasanjakir" variant={profile.email ? "secondary" : "primary"} external>
            Message on LinkedIn
          </ButtonLink>
        </div>
        <SocialIcons />
      </div>
    </Section>
  )
}
