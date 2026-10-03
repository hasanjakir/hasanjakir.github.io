import { Card, Section, Tags } from "@/components/section"
import { research, researchAreas } from "@/data/portfolio-data"

export function ResearchSection() {
  return (
    <Section id="research" title="Research">
      <div className="grid items-start gap-10 md:grid-cols-[1fr_300px]">
        <div className="space-y-7">
          <div>
            <h3 className="mb-2 text-lg font-semibold">Current work</h3>
            <p className="text-muted-foreground">{research.current}</p>
          </div>
          <div>
            <h3 className="mb-2 text-lg font-semibold">Previous work</h3>
            <p className="text-muted-foreground">{research.previous}</p>
          </div>
        </div>
        <Card>
          <h3 className="mb-4 text-lg font-semibold">Research interests</h3>
          <Tags items={researchAreas} />
        </Card>
      </div>
    </Section>
  )
}
