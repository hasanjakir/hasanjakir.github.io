"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { navigationItems, profile } from "@/data/portfolio-data"
import { ThemeToggle } from "@/components/theme-toggle"

export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState("")

  // Highlight the section currently in view (home page only)
  useEffect(() => {
    if (pathname !== "/") {
      setActive(pathname === "/publications" ? "publications" : "")
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { rootMargin: "-40% 0px -55% 0px" },
    )
    navigationItems.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-border dark:border-white/10 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center gap-6 px-4 sm:px-5">
        <Link href="/" className="flex items-center gap-2.5 font-display text-[0.95rem] font-bold uppercase tracking-[0.14em] text-foreground">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={profile.avatar} alt="" width={32} height={32} className="h-8 w-8 rounded-full ring-1 ring-border dark:ring-white/20" />
          {profile.name}
        </Link>

        <nav
          id="site-nav"
          aria-label="Primary"
          className={`${
            open ? "flex" : "hidden"
          } absolute inset-x-0 top-16 flex-col border-b border-border dark:border-white/10 bg-background px-4 pb-4 pt-2 md:static md:ml-auto md:flex md:flex-row md:gap-1 md:border-0 md:bg-transparent md:p-0`}
        >
          {navigationItems.map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              onClick={() => setOpen(false)}
              className={`rounded-lg px-3 py-3 text-base font-medium transition-colors md:py-1.5 md:text-sm ${
                active === item.id
                  ? "bg-muted dark:bg-white/10 text-foreground"
                  : "text-muted-foreground hover:bg-muted dark:hover:bg-white/10 hover:text-foreground"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex gap-2 md:ml-0">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border dark:border-white/10 bg-card dark:bg-white/5 text-foreground md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="site-nav"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>
    </header>
  )
}
