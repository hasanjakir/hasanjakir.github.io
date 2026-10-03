import { Facebook, Github, GraduationCap, Linkedin } from "lucide-react"
import { socialLinks } from "@/data/portfolio-data"

const iconMap: Record<string, React.ReactNode> = {
  scholar: <GraduationCap className="h-5 w-5" />,
  rg: <span className="text-xs font-bold">RG</span>,
  linkedin: <Linkedin className="h-5 w-5" />,
  github: <Github className="h-5 w-5" />,
  facebook: <Facebook className="h-5 w-5" />,
}

export function SocialIcons() {
  return (
    <ul className="flex flex-wrap justify-center gap-3">
      {socialLinks.map((link) => (
        <li key={link.name}>
          <a
            href={link.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={link.name}
            title={link.name}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-border dark:border-white/10 bg-card dark:bg-white/5 text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            {iconMap[link.icon]}
          </a>
        </li>
      ))}
    </ul>
  )
}
