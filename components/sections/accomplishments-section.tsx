"use client"

import { BookOpen, QuoteIcon as Citation, GraduationCap } from "lucide-react"
import { accomplishments } from "@/data/portfolio-data"

export function AccomplishmentsSection() {
  const iconMap = {
    book: BookOpen,
    citation: Citation,
    graduation: GraduationCap,
  }

  return (
    <section id="accomplishments" className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Accomplishments</h2>
          <p className="text-xl text-white/70">Research impact and academic achievements</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {accomplishments.map((accomplishment, index) => {
            const IconComponent = iconMap[accomplishment.icon as keyof typeof iconMap]
            return (
              <div
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                  <IconComponent className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-4">{accomplishment.title}</h3>
                <p className="text-white/70 text-sm leading-relaxed">{accomplishment.description}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
