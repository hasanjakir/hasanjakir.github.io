from scholarly import scholarly
import json

# Search by name instead of ID
author = next(scholarly.search_author("Jakir Hasan"))
author = scholarly.fill(author, sections=["indices"])

metrics = {
    "citations": {
        "key": "citations",
        "label": "Total Citations",
        "value": author.get("citedby", 0)
    },
    "recent": {
        "key": "recent",
        "label": "Since 2020",
        "value": sum([v for k, v in author.get("cites_per_year", {}).items() if int(k) >= 2020])
    },
    "hindex": {
        "key": "hindex",
        "label": "h-index",
        "value": author.get("hindex", 0)
    },
    "i10index": {
        "key": "i10index",
        "label": "i10-index",
        "value": author.get("i10index", 0)
    }
}

# Write to public/metrics.json
with open("public/metrics.json", "w") as f:
    json.dump(list(metrics.values()), f, indent=2)

print("✅ Metrics fetched and saved to public/metrics.json")
