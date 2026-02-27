import fs from "fs"
import path from "path"
import matter from "gray-matter"
import type { DocContent, DocMeta } from "@/types/docs"

const CONTENT_DIR = path.join(process.cwd(), "content/docs")

export function getAllSlugs(): string[][] {
    const slugs: string[][] = []

    function walk(dir: string, parts: string[]) {
        if (!fs.existsSync(dir)) return
        const entries = fs.readdirSync(dir, { withFileTypes: true })
        for (const entry of entries) {
            if (entry.isDirectory()) {
                walk(path.join(dir, entry.name), [...parts, entry.name])
            } else if (entry.name.endsWith(".md") || entry.name.endsWith(".mdx")) {
                const base = entry.name.replace(/\.mdx?$/, "")
                const slug = base === "index" ? parts : [...parts, base]
                if (slug.length > 0) slugs.push(slug)
            }
        }
    }

    walk(CONTENT_DIR, [])
    return slugs
}

export function getDocBySlug(slug: string[]): DocContent | null {
    const tryPaths = [
        path.join(CONTENT_DIR, ...slug) + ".md",
        path.join(CONTENT_DIR, ...slug) + ".mdx",
        path.join(CONTENT_DIR, ...slug, "index.md"),
        path.join(CONTENT_DIR, ...slug, "index.mdx"),
    ]

    let filePath: string | null = null
    for (const p of tryPaths) {
        if (fs.existsSync(p)) {
            filePath = p
            break
        }
    }

    if (!filePath) return null

    const raw = fs.readFileSync(filePath, "utf-8")
    const { data, content } = matter(raw)

    return {
        meta: data as DocMeta,
        content,
        slug: slug.join("/"),
        path: filePath,
    }
}

export function getAllDocs(): DocContent[] {
    const slugs = getAllSlugs()
    return slugs
        .map((slug) => getDocBySlug(slug))
        .filter((doc): doc is DocContent => doc !== null)
}
