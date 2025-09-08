"use client"

import { ChevronDown } from "lucide-react"

interface HeroSectionProps {
  onScrollToSection: (sectionId: string) => void
}

export function HeroSection({ onScrollToSection }: HeroSectionProps) {
  return (
    <section
      id="overview"
      className="relative h-screen w-full bg-cover bg-center bg-no-repeat flex items-start justify-center pt-24"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.6), rgba(0,0,0,0.8)), url('/my-photo.jpg')`, // Place your B/W photo in /public
      }}
    >
      <div className="text-center text-white px-6 max-w-3xl space-y-6">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight">
          I’m Jakir Hasan
        </h1>

        <p className="text-xl md:text-2xl text-white/80">
          Engineer | Researcher | Bookworm | Tech Enthusiast
        </p>

        <p className="text-lg md:text-xl italic text-white/70 leading-relaxed">
          A graduate in Electrical and Electronic Engineering, with a research
          focus on power systems, electric machine and power electronics.
        </p>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={() => onScrollToSection("research")}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full border border-white/40 flex items-center justify-center hover:border-white transition-all duration-300 hover:scale-110"
        aria-label="Scroll to Research Section"
      >
        <ChevronDown className="text-white w-6 h-6 animate-bounce" />
      </button>
    </section>
  )
}
