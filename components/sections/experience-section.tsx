import { Card, Section, Tags } from "@/components/section"
import { work } from "@/data/portfolio-data"

export function ExperienceSection() {
  return (
    <Section id="experience" title="Experience">
      <ol className="grid gap-6">
        {work.map((job) => (
          <li key={job.designation} className="grid gap-2 md:grid-cols-[180px_1fr] md:gap-6">
            <span className="whitespace-nowrap text-sm font-medium tabular-nums text-muted-foreground md:pt-7">
              {job.year}
            </span>
            <Card>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="mb-1 text-lg font-semibold leading-snug">{job.designation}</h3>
                  <p className="mb-3 font-medium text-muted-foreground">{job.organization}</p>
                </div>
                {job.logo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={job.logo} alt="" className="h-10 w-10 shrink-0 object-contain" />
                )}
              </div>
              <ul className="grid list-disc gap-2 pl-5 text-muted-foreground marker:text-primary">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {job.skills && (
                <div className="mt-4">
                  <Tags items={job.skills} size="sm" />
                </div>
              )}
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  )
}
