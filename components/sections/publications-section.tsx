import Link from "next/link"
import { Section } from "@/components/section"
import { PublicationItem } from "@/components/publication-item"
import { publications } from "@/data/portfolio-data"

export function PublicationsSection() {
  // The first three entries in the data file are the featured papers
  const selected = publications.slice(0, 3).sort((a, b) => Number(b.year) - Number(a.year))

  return (
    <Section
      id="publications"
      title="Selected publications"
      alt
      action={
        <Link href="/publications" className="text-[0.95rem] font-semibold text-primary hover:underline">
          All {publications.length} publications →
        </Link>
      }
    >
      <ol className="grid gap-4">
        {selected.map((pub) => (
          <PublicationItem key={pub.title} pub={pub} />
        ))}
      </ol>
    </Section>
  )
}
