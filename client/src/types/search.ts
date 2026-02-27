export interface SearchDoc {
    id: number
    title: string
    slug: string
    content: string
    section: string
}

export interface SearchResult {
    title: string
    slug: string
    excerpt: string
    section?: string
}
