export interface DocMeta {
    title: string
    description?: string
    order?: number
    section?: string
    tags?: string[]
    sidebar?: string
}

export interface DocContent {
    meta: DocMeta
    content: string
    slug: string
    path: string
}
