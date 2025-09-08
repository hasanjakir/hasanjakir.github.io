"use client"

import { Badge } from "@/components/ui/badge"
import { BookOpen, QuoteIcon as Citation } from "lucide-react"
import { publications, researchAreas, metrics } from "@/data/portfolio-data"
import Link from "next/link"
import { CountUpText } from "@/components/ui/count-up-text"


interface ResearchSectionProps {
  expandedPubs: Set<number>
  onTogglePublication: (index: number) => void
}

export function ResearchSection({ expandedPubs, onTogglePublication }: ResearchSectionProps) {
  const iconMap = {
    citations: Citation,
    recent: Citation,
    hindex: BookOpen,
    i10index: BookOpen,
  }

  return (
    <section id="research" className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Research</h2>
          <p className="text-lg text-white/70 max-w-3xl mx-auto italic">
            “Advancing Power Grid Resilience through Intelligent and Hardware-Based Control.”
          </p>
        </div>

        {/* Summary */}
        <div className="text-white/80 text-center max-w-3xl mx-auto mb-12 text-md md:text-lg leading-relaxed">
          My research focuses on designing and implementing hardware-based and intelligent controller-based solutions to enhance the stability of electrical power systems. Using MATLAB/Simulink, advanced fault current limiters (FCLs) were developed and coordinated with nonlinear, adaptive, and hybrid control schemes. The research successfully demonstrated improved transient response, fault ride-through (FRT) capability, and reduced harmonic distortion, outperforming traditional methods. The findings have been documented in over 16 peer-reviewed publications and presented at international conferences.
          {/* Later: replace with dynamic fetch from Scholar */}
        </div>

        {/* Metrics */}
        <div className="grid md:grid-cols-4 gap-6 mb-16">
          {metrics.map((metric, index) => {
            const IconComponent = iconMap[metric.key as keyof typeof iconMap]
            return (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center hover:bg-white/10 transition-all duration-300"
              >
                <IconComponent className="w-6 h-6 text-white/60 mx-auto mb-3" />
                <CountUpText targetNumber={metric.value} className="text-3xl font-bold text-white mb-2" />
                <div className="text-sm text-white/60">{metric.label}</div>
              </div>
            )
          })}
        </div>


        {/* Research Areas */}
        <div className="mb-16">
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Research Interests</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {researchAreas.map((area) => (
              <Badge
                key={area}
                variant="secondary"
                className="bg-white/10 text-white border-white/20 hover:bg-white/20 transition-colors duration-200 px-4 py-2"
              >
                {area}
              </Badge>
            ))}
          </div>
        </div>

        {/* Selected Publications */}
        <div>
          <h3 className="text-2xl font-bold text-white mb-8 text-center">Selected Publications</h3>
          <div className="space-y-6">
            {publications.slice(0, 3).map((pub, index) => (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10 hover:bg-white/10 transition-all duration-300 overflow-hidden"
              >
                <div className="cursor-pointer p-6" onClick={() => onTogglePublication(index)}>
                  <div className="flex justify-between items-start gap-4">
                    <div className="flex-1">
                      <h4 className="text-lg font-semibold text-white mb-2 leading-tight hover:text-white/80 transition-colors">
                        {pub.title}
                      </h4>
                      <p className="text-sm text-white/60 mb-1">{pub.authors}</p>
                      <p className="text-sm text-white/50">
                        {pub.journal} • {pub.year}
                      </p>
                    </div>
                    <div className="text-right flex flex-col items-end gap-2">
                      <div>
                        <div className="flex flex-col items-end gap-2 text-right">
                          {pub.logo && (
                            <img
                            src={pub.logo}
                            alt={`${pub.logo} logo`}
                            className="w-12.5 h-10 object-contain mt-1"
                            />
                          )}
                </div>
                      </div>
                      <div className="text-s text-white/50">
                        {expandedPubs.has(index) ? "▼ Hide" : "▶ Details"}
                      </div>
                    </div>
                  </div>
                </div>
                {expandedPubs.has(index) && (
                  <div className="px-6 pb-6 border-t border-white/10">
                    <p className="text-sm text-white/70 leading-relaxed mt-4">{pub.abstract}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* See All Button */}
          <div className="text-center mt-10">
            <Link
              href="/publications"
              className="inline-block px-6 py-3 border border-white/20 text-white/80 hover:bg-white/10 transition rounded-lg"
            >
              See All Publications →
            </Link>

          </div>
        </div>
      </div>
    </section>
  )
}
