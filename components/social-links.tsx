"use client"

import { Github, Linkedin, Facebook } from "lucide-react"
import { socialLinks } from "@/data/portfolio-data"

const iconMap = {
  rg: () => (
    <div className="w-5 h-5 bg-white rounded-sm flex items-center justify-center text-xs font-bold text-black">RG</div>
  ),
  scholar: () => (
    <div className="w-5 h-5 bg-white rounded-sm flex items-center justify-center text-xs font-bold text-black">GS</div>
  ),
  linkedin: () => <Linkedin className="w-5 h-5 text-white" />,
  facebook: () => <Facebook className="w-5 h-5 text-white" />,
  github: () => <Github className="w-5 h-5 text-white" />,
}

export function SocialLinks() {
  return (
    <div className="fixed right-8 top-1/2 transform -translate-y-1/2 flex flex-col space-y-4 z-50">
      {socialLinks.map((link) => {
        const IconComponent = iconMap[link.icon as keyof typeof iconMap]
        return (
          <a
            key={link.name}
            href={link.href}
            className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-all duration-300"
            aria-label={link.name}
          >
            <IconComponent />
          </a>
        )
      })}
    </div>
  )
}
