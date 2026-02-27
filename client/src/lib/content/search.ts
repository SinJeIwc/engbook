import type { SearchDoc, SearchResult } from "@/types/search"

let index: SearchDoc[] = []

export function buildSearchIndex(docs: SearchDoc[]) {
    index = docs
}

export function searchDocs(query: string): SearchResult[] {
    if (!query.trim()) return []

    const q = query.toLowerCase()
    const results: SearchResult[] = []

    for (const doc of index) {
        const titleMatch = doc.title.toLowerCase().includes(q)
        const contentMatch = doc.content.toLowerCase().includes(q)

        if (!titleMatch && !contentMatch) continue

        let excerpt = ""
        if (contentMatch) {
            const pos = doc.content.toLowerCase().indexOf(q)
            const start = Math.max(0, pos - 60)
            const end = Math.min(doc.content.length, pos + 120)
            excerpt = (start > 0 ? "…" : "") + doc.content.slice(start, end).replace(/\n+/g, " ") + (end < doc.content.length ? "…" : "")
        } else {
            excerpt = doc.content.slice(0, 160).replace(/\n+/g, " ") + "…"
        }

        results.push({
            title: doc.title,
            slug: doc.slug,
            excerpt,
            section: doc.section,
        })
    }

    return results.slice(0, 10)
}
