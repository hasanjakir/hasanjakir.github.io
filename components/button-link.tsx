import Link from "next/link"

const styles = {
  primary: "bg-primary text-primary-foreground hover:bg-primary/90",
  secondary: "border border-border dark:border-white/10 bg-card dark:bg-white/5 text-foreground hover:border-muted-foreground",
}

interface ButtonLinkProps {
  href: string
  variant?: keyof typeof styles
  external?: boolean
  children: React.ReactNode
}

export function ButtonLink({ href, variant = "secondary", external, children }: ButtonLinkProps) {
  const className = `inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-[0.95rem] font-semibold transition-colors ${styles[variant]}`
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}
