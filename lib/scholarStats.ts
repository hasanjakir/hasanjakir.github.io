// lib/scholarStats.ts
export async function fetchScholarStats() {
  const response = await fetch(
    `https://serpapi.com/search.json?engine=google_scholar_author&author_id=5R9jesAAAAAJ&api_key=YOUR_SERPAPI_KEY`
  )
  const data = await response.json()

  return {
    totalCitations: data.cited_by?.table[0]?.citations?.all || 0,
    since2020: data.cited_by?.table[0]?.citations?.since_2019 || 0,
    hIndex: data.cited_by?.table[1]?.h_index?.all || 0,
    i10Index: data.cited_by?.table[1]?.i10_index?.all || 0,
  }
}
