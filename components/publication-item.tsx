"use client"

import { useState } from "react"
import { ExternalLink } from "lucide-react"

export interface Publication {
  type: string
  title: string
  authors: string
  journal: string
  year: string
  abstract?: string
  link?: string
}

const OWN_NAME = "Jakir Hasan"

function Authors({ authors }: { authors: string }) {
  const parts = authors.split(OWN_NAME)
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && <strong className="font-semibold text-foreground">{OWN_NAME}</strong>}
        </span>
      ))}
    </>
  )
}

export function PublicationItem({ pub, showAbstract = false }: { pub: Publication; showAbstract?: boolean }) {
  // On the full publications page the abstract is always shown; elsewhere it's behind a toggle
  const [open, setOpen] = useState(showAbstract)

  return (
    <li className="grid gap-1.5 rounded-xl border border-border dark:border-white/10 bg-card dark:bg-white/5 p-5 shadow-sm sm:grid-cols-[4rem_1fr] sm:gap-5 sm:p-6">
      <span className="font-bold tabular-nums text-primary">{pub.year}</span>
      <div>
        <h3 className="mb-2 font-semibold leading-snug">{pub.title}</h3>
        <p className="mb-1 text-sm text-muted-foreground">
          <Authors authors={pub.authors} />
        </p>
        <p className="text-sm italic">{pub.journal}</p>

        {(pub.abstract || pub.link) && (
          <div className="mt-3 flex flex-wrap gap-4 text-sm font-semibold">
            {pub.abstract && !showAbstract && (
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                className="text-primary hover:underline"
              >
                {open ? "Hide abstract" : "Abstract"}
              </button>
            )}
            {pub.link && (
              <a
                href={pub.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                DOI <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        )}
        {open && pub.abstract && (
          <p className="mt-3 border-t border-border dark:border-white/10 pt-3 text-sm leading-relaxed text-muted-foreground">
            {pub.abstract}
          </p>
        )}
      </div>
    </li>
  )
}
