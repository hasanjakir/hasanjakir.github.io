"use client"

import { useState } from "react"
import { work, projects } from "@/data/portfolio-data"

export function WorkSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section id="work" className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Professional Experience</h2>
          <p className="text-xl text-white/70">In addition to my academic endeavors, I have over 4 years of industry experience in motor and electronics design</p>
        </div>

        {/* Work Entries */}
        <div className="space-y-1">
          {work.map((work, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white mb-2">{work.designation}</h3>
                  <p className="text-white/70 mb-1">{work.industry}</p>
                  <p className="text-sm text-white/50 mb-2">{work.description}</p>
                </div>

                {/* Year & Logo */}
                <div className="flex flex-col items-end gap-2 text-right">
                  <span className="text-white/60 font-medium">{work.year}</span>
                  {work.logo && (
                    <img
                      src={work.logo}
                      alt={`${work.industry} logo`}
                      className="w-12 h-12 object-contain mt-2"
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* --- New: Projects Section --- */}
        <div className="text-center mt-20 mb-16">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">Major Projects</h3>
          <p className="text-lg text-white/70">A selection of my professional work</p>
        </div>

        {/* Projects Entries */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:bg-white/10 transition-all duration-300"
            >
              <h4 className="text-xl font-semibold text-white mb-2">{project.title}</h4>
              <p className="text-white/70 mb-4">{project.description}</p>
              
              {/* Display technologies */}
              {project.technologies && (
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="bg-white/10 text-white/80 text-xs px-2 py-1 rounded-full">
                      {tech}
                    </span>
                  ))}
                </div>
              )}
              

              
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
