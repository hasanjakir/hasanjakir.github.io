interface SectionProps {
  id?: string
  title?: string
  alt?: boolean
  action?: React.ReactNode
  className?: string
  children: React.ReactNode
}

export function Section({ id, title, alt, action, className = "", children }: SectionProps) {
  return (
    <section id={id} className={`py-14 sm:py-[4.5rem] ${alt ? "bg-muted dark:bg-black/10" : ""} ${className}`}>
      <div className="mx-auto max-w-5xl px-4 sm:px-5">
        {title && (
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-4">
            <h2 className="font-serif text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
            {action}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}

export function Card({ className = "", children }: { className?: string; children: React.ReactNode }) {
  return (
    <div className={`rounded-xl border border-border dark:border-white/10 bg-card dark:bg-white/5 p-5 shadow-sm sm:p-6 ${className}`}>{children}</div>
  )
}

export function Tags({ items, size = "md" }: { items: string[]; size?: "sm" | "md" }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className={
            size === "md"
              ? "rounded-lg bg-primary/10 px-3 py-1 text-sm font-semibold text-primary"
              : "rounded-md bg-muted dark:bg-white/10 px-2.5 py-1 text-xs font-medium text-muted-foreground"
          }
        >
          {item}
        </li>
      ))}
    </ul>
  )
}
