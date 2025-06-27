"use client"

import { ChevronDown } from "lucide-react"

interface HeroSectionProps {
  onScrollToSection: (sectionId: string) => void
}

export function HeroSection({ onScrollToSection }: HeroSectionProps) {
  return (
    <section id="overview" className="min-h-screen flex flex-col justify-center items-center relative px-4">
      <div className="text-center space-y-8 max-w-4xl mx-auto">
        <div className="space-y-6">
          <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight">HELLO!</h1>
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">I'M JAKIR HASAN</h2>
        </div>

        <p className="text-xl md:text-2xl text-white/80 font-light italic">
          A graduate of Electrical and Electronic Engineering
        </p>

        <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
          Specializing in renewable energy systems, fault ride through capability, and nonlinear controller design for
          wind farm applications.
        </p>
      </div>

      <button
        onClick={() => onScrollToSection("research")}
        className="absolute bottom-12 left-1/2 transform -translate-x-1/2 w-16 h-16 rounded-full border-2 border-white/30 flex items-center justify-center hover:border-white/60 transition-all duration-300 hover:scale-110"
      >
        <ChevronDown className="w-6 h-6 text-white/70" />
      </button>
    </section>
  )
}
