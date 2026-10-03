import { LogoTile } from "@/components/logo-tile"
import { Card, Section } from "@/components/section"
import { education } from "@/data/portfolio-data"

export function EducationSection() {
  return (
    <Section id="education" title="Education">
      <div className="grid gap-4">
        {education.map((edu) => (
          <Card key={edu.degree} className="flex gap-4">
            {edu.logo && <LogoTile src={edu.logo} alt={`${edu.institution} logo`} />}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold">{edu.degree}</h3>
                <span className="text-sm font-medium tabular-nums text-muted-foreground">{edu.year}</span>
              </div>
              <p className="mb-1 font-medium text-muted-foreground">{edu.institution}</p>
              <p className="text-muted-foreground">{edu.description}</p>
              {edu.thesisLink && (
                <a
                  href={edu.thesisLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-block text-[0.95rem] font-semibold text-primary hover:underline"
                >
                  View thesis (PDF) →
                </a>
              )}
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
