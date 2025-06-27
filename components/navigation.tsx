"use client"

import { navigationItems } from "@/data/portfolio-data"

interface NavigationProps {
  activeSection: string
  onSectionClick: (sectionId: string) => void
}

export function Navigation({ activeSection, onSectionClick }: NavigationProps) {
  return (
    <nav className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-black/20 backdrop-blur-md rounded-full px-6 py-3 border border-white/10 z-50">
      <div className="flex items-center space-x-8">
        {navigationItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSectionClick(item.id)}
            className={`text-sm font-medium transition-colors duration-200 ${
              activeSection === item.id ? "text-white" : "text-white/60 hover:text-white/80"
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
    </nav>
  )
}
