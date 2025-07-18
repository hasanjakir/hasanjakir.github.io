"use client"

import { Button } from "@/components/ui/button"
import { Mail, GraduationCap, Github, Linkedin, Facebook } from "lucide-react"
import { socialLinks } from "@/data/portfolio-data"

export function ContactSection() {
  const iconMap = {
    rg: () => (
      <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center text-xs font-bold text-black">RG</div>),
    scholar: () => (
    <div className="w-5 h-5 bg-white rounded-sm flex items-center justify-center text-xs font-bold text-black">GS</div>
  ),
    linkedin: () => <Linkedin className="w-6 h-6 text-white" />,
    facebook: () => <Facebook className="w-6 h-6 text-white" />,
    github: () => <Github className="w-6 h-6 text-white" />,
  }

  return (
    <section id="contact" className="min-h-screen py-20 px-4 flex items-center">
      <div className="max-w-4xl mx-auto text-center w-full">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Get In Touch</h2>
        <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
          Interested in collaboration or have questions about my research? I'd love to connect and discuss
          opportunities.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
          <Button
            size="lg"
            className="bg-white text-black hover:bg-white/90 transition-all duration-300 px-8 py-4 text-lg"
          >
            <Mail className="w-5 h-5 mr-3" />
            Send Email
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/30 text-white hover:bg-white/10 transition-all duration-300 px-8 py-4 text-lg bg-transparent"
            asChild
          >
            <a
              href="https://scholar.google.com/citations?user=5R9jesAAAAAJ&hl=en"
              target="_blank"
              rel="noopener noreferrer"
            >
              <GraduationCap className="w-5 h-5 mr-3" />
              Google Scholar
            </a>
          </Button>
        </div>

        <div className="flex justify-center space-x-6">
          {socialLinks.map((link) => {
            const IconComponent = iconMap[link.icon as keyof typeof iconMap]
            return (
              <a
                key={link.name}
                href={link.href}
                className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center hover:bg-white/20 transition-all duration-300"
                aria-label={link.name}
              >
                <IconComponent />
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
