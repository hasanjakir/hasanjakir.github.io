import { news } from "@/data/portfolio-data"

export function NewsSection() {
  return (
    <section aria-labelledby="news-title" className="pb-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-5">
        <h2 id="news-title" className="mb-3 text-xs font-semibold uppercase tracking-[0.08em] text-muted-foreground">
          News
        </h2>
        <ul className="border-t border-border dark:border-white/10">
          {news.map((item) => (
            <li
              key={item.text}
              className="grid gap-0.5 border-b border-border dark:border-white/10 py-3 text-[0.97rem] sm:grid-cols-[6rem_1fr] sm:gap-4"
            >
              <span className="font-semibold tabular-nums text-primary">{item.date}</span>
              <span>
                {item.text}
                {item.link && (
                  <>
                    {" "}
                    <a href={item.link} target="_blank" rel="noopener noreferrer" className="font-semibold text-primary hover:underline">
                      Read paper →
                    </a>
                  </>
                )}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
