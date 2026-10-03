import { Card, Section, Tags } from "@/components/section"
import { projects } from "@/data/portfolio-data"

export function ProjectsSection() {
  return (
    <Section id="projects" title="Projects" alt>
      <div className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <Card key={project.title} className="flex flex-col">
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.06em] text-primary">{project.kicker}</p>
            <h3 className="mb-2.5 text-lg font-semibold">{project.title}</h3>
            <p className="mb-4 text-muted-foreground">{project.description}</p>
            <div className="mt-auto">
              <Tags items={project.technologies} size="sm" />
            </div>
          </Card>
        ))}
      </div>
    </Section>
  )
}
