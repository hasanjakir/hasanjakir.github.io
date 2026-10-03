import type { Metadata } from "next"
import Link from "next/link"
import { Section } from "@/components/section"
import { PublicationItem } from "@/components/publication-item"
import { publications } from "@/data/portfolio-data"

export const metadata: Metadata = {
  title: "Publications — Jakir Hasan",
  description: "Peer-reviewed journal and conference papers by Jakir Hasan.",
}

const byYear = (a: { year: string }, b: { year: string }) => Number(b.year) - Number(a.year)

export default function PublicationsPage() {
  const journals = publications.filter((p) => p.type === "journal").sort(byYear)
  const conferences = publications.filter((p) => p.type === "conference").sort(byYear)

  return (
    <>
      <section id="top" className="pb-2 pt-12 sm:pt-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-5">
          <Link href="/" className="text-sm font-semibold text-primary hover:underline">
            ← Home
          </Link>
          <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight sm:text-5xl">Publications</h1>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            {journals.length} journal articles and {conferences.length} conference papers on power systems, fault
            current limiters and renewable energy integration.
          </p>
        </div>
      </section>

      <Section id="journals" title="Journal articles">
        <ol className="grid gap-4">
          {journals.map((pub) => (
            <PublicationItem key={pub.title} pub={pub} showAbstract />
          ))}
        </ol>
      </Section>

      <Section id="conferences" title="Conference papers" alt>
        <ol className="grid gap-4">
          {conferences.map((pub) => (
            <PublicationItem key={pub.title} pub={pub} showAbstract />
          ))}
        </ol>
      </Section>
    </>
  )
}
