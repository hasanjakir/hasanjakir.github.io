"use client";

import { publications } from "../../data/portfolio-data"

import Link from "next/link"

export default function PublicationsPage() {
  const journals = publications.filter((p) => p.type === "journal")
  const conferences = publications.filter((p) => p.type === "conference")

  return (
<main className="min-h-screen text-white bg-[#0d1117]">
  {/* Hero Header with Background Image */}
  
  <section
    className="relative py-20 px-6 text-center bg-cover bg-center"
    style={{
      backgroundImage:
        "url('/publication.png')",
    }}
  >
    {/* Dark overlay */}
    <div className="absolute inset-0 bg-[#010409]/90"></div>

    {/* Text Content */}
    <div className="relative z-10">
      <h1 className="text-4xl md:text-5xl font-bold mb-4">My Research Publications</h1>
      <p className="text-white/60 text-lg max-w-2xl mx-auto">
        A curated list of my peer-reviewed journal and conference papers in the field of electrical power systems and control.
      </p>
    </div>
  </section>

      <div className="px-6 py-12 max-w-5xl mx-auto space-y-20">
        {/* Journal Articles */}
        <section>
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 border-b border-white/10 pb-2">📰 Journal Articles</h2>
          <div className="space-y-8">
            {journals.map((pub, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-6 border border-white/10 shadow-md">
                <h3 className="text-xl md:text-2xl font-bold mb-2">{pub.title}</h3>
                <p className="text-sm text-white/60 mt-1"dangerouslySetInnerHTML={{ __html: pub.authors }}></p>
                <p className="text-white/50 text-sm mb-3">{pub.journal} • {pub.year}</p>
                <p className="text-white/80 text-sm whitespace-pre-wrap">{pub.abstract || "No abstract available."}</p>
                {pub.link && (
                  <div className="mt-4">
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-sm px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-md transition"
                    >
                      Read Full Article →
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Conference Proceedings */}
        <section>
          <h2 className="text-2xl md:text-3xl font-semibold mb-6 border-b border-white/10 pb-2">🌫 Conference Proceedings</h2>
          <div className="space-y-8">
            {conferences.map((pub, index) => (
              <div key={index} className="bg-white/5 rounded-xl p-6 border border-white/10 shadow-md">
                <h3 className="text-xl md:text-2xl font-bold mb-2">{pub.title}</h3>
                <p className="text-sm text-white/60 mt-1"dangerouslySetInnerHTML={{ __html: pub.authors }}></p>
                <p className="text-white/50 text-sm mb-3">{pub.journal} • {pub.year}</p>
                <p className="text-white/80 text-sm whitespace-pre-wrap">{pub.abstract || "No abstract available."}</p>
                {pub.link && (
                  <div className="mt-4">
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block text-sm px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-md transition"
                    >
                      Read Full Article →
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Back Home */}
        <div className="text-center pt-10">
          <Link href="/" className="text-white/50 hover:text-white underline text-sm">
            ← Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
