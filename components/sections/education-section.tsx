"use client"

import { education } from "@/data/portfolio-data"

export function EducationSection() {
  return (
    <section id="education" className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Education</h2>
          <p className="text-xl text-white/70">Academic journey in Electrical and Electronic Engineering</p>
        </div>

        <div className="space-y-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">{edu.degree}</h3>
                  <p className="text-white/70 mb-1">{edu.institution}</p>
                  <p className="text-sm text-white/50">{edu.description}</p>
                </div>
                <div className="text-white/60 font-medium">{edu.year}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
