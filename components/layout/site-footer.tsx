import { profile } from "@/data/portfolio-data"

export function SiteFooter() {
  return (
    <footer className="border-t border-border dark:border-white/10 py-6 text-sm text-muted-foreground">
      <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 sm:px-5">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <a href="#top" className="font-semibold text-primary hover:underline">
          Back to top ↑
        </a>
      </div>
    </footer>
  )
}
