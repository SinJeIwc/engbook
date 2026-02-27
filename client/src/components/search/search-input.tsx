"use client"

import { useState, useEffect, useRef } from "react"
import { Search, X } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"
import type { SearchResult } from "@/types/search"

interface SearchInputProps {
    docs: Array<{ title: string; slug: string; content: string; section?: string }>
}

export function SearchInput({ docs }: SearchInputProps) {
    const [query, setQuery] = useState("")
    const [results, setResults] = useState<SearchResult[]>([])
    const [open, setOpen] = useState(false)
    const ref = useRef<HTMLDivElement>(null)

    useEffect(() => {
        function handleClickOutside(e: MouseEvent) {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false)
            }
        }
        document.addEventListener("mousedown", handleClickOutside)
        return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    useEffect(() => {
        if (!query.trim()) {
            setResults([])
            return
        }
        const q = query.toLowerCase()
        const found: SearchResult[] = []

        for (const doc of docs) {
            const titleMatch = doc.title.toLowerCase().includes(q)
            const contentMatch = doc.content.toLowerCase().includes(q)
            if (!titleMatch && !contentMatch) continue

            let excerpt = ""
            if (contentMatch) {
                const pos = doc.content.toLowerCase().indexOf(q)
                const start = Math.max(0, pos - 60)
                const end = Math.min(doc.content.length, pos + 120)
                excerpt =
                    (start > 0 ? "…" : "") +
                    doc.content.slice(start, end).replace(/\n+/g, " ") +
                    (end < doc.content.length ? "…" : "")
            } else {
                excerpt = doc.content.slice(0, 160).replace(/\n+/g, " ") + "…"
            }

            found.push({ title: doc.title, slug: doc.slug, excerpt, section: doc.section })
            if (found.length >= 8) break
        }

        setResults(found)
        setOpen(true)
    }, [query, docs])

    return (
        <div ref={ref} className="relative w-full max-w-sm">
            <div className="relative">
                <Search
                    size={15}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onFocus={() => results.length > 0 && setOpen(true)}
                    placeholder="Search docs…"
                    className={cn(
                        "h-9 w-full rounded-md border border-input bg-background pl-9 pr-8 text-sm",
                        "placeholder:text-muted-foreground",
                        "focus:outline-none focus:ring-2 focus:ring-ring"
                    )}
                />
                {query && (
                    <button
                        type="button"
                        onClick={() => {
                            setQuery("")
                            setResults([])
                            setOpen(false)
                        }}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    >
                        <X size={14} />
                    </button>
                )}
            </div>

            {open && results.length > 0 && (
                <div className="absolute left-0 top-10 z-50 w-full rounded-md border border-border bg-popover shadow-lg">
                    {results.map((r) => (
                        <Link
                            key={r.slug}
                            href={`/docs/${r.slug}`}
                            onClick={() => {
                                setOpen(false)
                                setQuery("")
                            }}
                            className="block px-4 py-3 hover:bg-accent transition-colors"
                        >
                            <p className="text-sm font-medium text-foreground">{r.title}</p>
                            {r.section && (
                                <p className="text-xs text-muted-foreground">{r.section}</p>
                            )}
                            <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
                                {r.excerpt}
                            </p>
                        </Link>
                    ))}
                </div>
            )}

            {open && query && results.length === 0 && (
                <div className="absolute left-0 top-10 z-50 w-full rounded-md border border-border bg-popover px-4 py-3 shadow-lg">
                    <p className="text-sm text-muted-foreground">No results for "{query}"</p>
                </div>
            )}
        </div>
    )
}
