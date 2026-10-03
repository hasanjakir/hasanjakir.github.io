"use client"

import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border dark:border-white/10 bg-card dark:bg-white/5 text-foreground transition-colors hover:border-muted-foreground"
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
    >
      {/* Both icons render; CSS shows the right one so there's no hydration flash */}
      <Moon className="h-5 w-5 dark:hidden" />
      <Sun className="hidden h-5 w-5 dark:block" />
    </button>
  )
}
