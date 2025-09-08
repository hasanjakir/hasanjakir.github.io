"use client"

import { useEffect, useState } from "react"
import { Navigation } from "@/components/navigation"
import { SocialLinks } from "@/components/social-links"
import { HeroSection } from "@/components/sections/hero-section"
import { ResearchSection } from "@/components/sections/research-section"
import { EducationSection } from "@/components/sections/education-section"
import { WorkSection } from "@/components/sections/work-section"
import { AccomplishmentsSection } from "@/components/sections/accomplishments-section"
import { ContactSection } from "@/components/sections/contact-section"

export default function Portfolio() {
  const [expandedPubs, setExpandedPubs] = useState<Set<number>>(new Set())
  const [activeSection, setActiveSection] = useState("overview")

  // 👇 Prevent hydration error by delaying render until mounted
  const [isMounted, setIsMounted] = useState(false)
  useEffect(() => {
    setIsMounted(true)
  }, [])
  if (!isMounted) return null

  const togglePublication = (index: number) => {
    const newExpanded = new Set(expandedPubs)
    if (newExpanded.has(index)) {
      newExpanded.delete(index)
    } else {
      newExpanded.add(index)
    }
    setExpandedPubs(newExpanded)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
      setActiveSection(sectionId)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-amber-900">
      <HeroSection onScrollToSection={scrollToSection} />

      <ResearchSection
        expandedPubs={expandedPubs}
        onTogglePublication={togglePublication}
      />

      <EducationSection />
      <WorkSection />
      <AccomplishmentsSection />
      <ContactSection />

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-white/10">
        <div className="max-w-6xl mx-auto text-center text-white/50">
          <p>© 2025 Jakir Hasan. All rights reserved.</p>
        </div>
      </footer>

      <Navigation
        activeSection={activeSection}
        onSectionClick={scrollToSection}
      />
      <SocialLinks />
    </div>
  )
}
