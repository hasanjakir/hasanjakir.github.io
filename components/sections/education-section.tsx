"use client"

import { useState } from "react"
import { education } from "@/data/portfolio-data"

export function EducationSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section id="education" className="min-h-screen py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Education</h2>
          <p className="text-xl text-white/70">Academic journey in Electrical and Electronic Engineering</p>
        </div>

        {/* Education Entries */}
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
                  <p className="text-sm text-white/50 mb-2">{edu.description}</p>

                  {/* Thesis Button */}
                  {edu.thesis && (
                    <button
                      onClick={() => setIsModalOpen(true)}
                      className="mt-2 text-sm text-white/80 underline hover:text-white"
                    >
                      View Thesis
                    </button>
                  )}
                </div>

                {/* Year & Logo */}
                <div className="flex flex-col items-end gap-2 text-right">
                  <span className="text-white/60 font-medium">{edu.year}</span>
                  {edu.logo && (
                    <img
                      src={edu.logo}
                      alt={`${edu.institution} logo`}
                      className="w-10 h-10 object-contain mt-2"
                    />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {isModalOpen && (
          <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center px-4">
            <div className="relative w-full max-w-4xl h-[80vh] bg-white rounded-lg shadow-lg overflow-hidden">
              <button
                className="absolute top-4 right-4 text-black hover:text-red-600 text-2xl font-bold"
                onClick={() => setIsModalOpen(false)}
              >
                ×
              </button>
              <iframe
                src="/thesis.pdf"
                title="Thesis Preview"
                className="w-full h-full border-0"
              ></iframe>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
