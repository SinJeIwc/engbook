import fs from "fs"
import path from "path"
import matter from "gray-matter"
import type { NavItem, NavTree } from "@/types/nav"

const CONTENT_DIR = path.join(process.cwd(), "content/docs")
const NAV_CONFIG_PATH = path.join(process.cwd(), "src/content/nav.ts")

function scanDir(dir: string, urlBase: string): NavItem[] {
    if (!fs.existsSync(dir)) return []

    const entries = fs.readdirSync(dir, { withFileTypes: true })
    const items: NavItem[] = []

    const indexFile = entries.find(
        (e) => e.isFile() && (e.name === "index.md" || e.name === "index.mdx")
    )

    for (const entry of entries) {
        if (entry.name.startsWith(".")) continue

        if (entry.isDirectory()) {
            const children = scanDir(
                path.join(dir, entry.name),
                `${urlBase}/${entry.name}`
            )
            if (children.length === 0) continue

            const subIndex = fs.existsSync(path.join(dir, entry.name, "index.md"))
                || fs.existsSync(path.join(dir, entry.name, "index.mdx"))

            let order = 999
            let title = entry.name.replace(/-/g, " ")
                .replace(/^\d+[-_]/, "")
                .replace(/\b\w/g, (c) => c.toUpperCase())

            if (subIndex) {
                const raw = fs.readFileSync(
                    fs.existsSync(path.join(dir, entry.name, "index.md"))
                        ? path.join(dir, entry.name, "index.md")
                        : path.join(dir, entry.name, "index.mdx"),
                    "utf-8"
                )
                const { data } = matter(raw)
                if (data.title) title = data.title
                if (data.order !== undefined) order = data.order
            }

            items.push({
                title,
                href: subIndex ? `${urlBase}/${entry.name}` : undefined,
                order,
                children,
            })
        } else if (
            (entry.name.endsWith(".md") || entry.name.endsWith(".mdx")) &&
            entry.name !== "index.md" &&
            entry.name !== "index.mdx"
        ) {
            const base = entry.name.replace(/\.mdx?$/, "")
            const raw = fs.readFileSync(path.join(dir, entry.name), "utf-8")
            const { data } = matter(raw)

            const title =
                data.title ||
                base
                    .replace(/-/g, " ")
                    .replace(/^\d+[-_]/, "")
                    .replace(/\b\w/g, (c) => c.toUpperCase())

            items.push({
                title: data.sidebar || title,
                href: `${urlBase}/${base}`,
                order: data.order ?? 999,
            })
        }
    }

    if (indexFile && urlBase !== "/docs") {
        const raw = fs.readFileSync(path.join(dir, indexFile.name), "utf-8")
        const { data } = matter(raw)
        if (data.order !== undefined) {
            return items.sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
        }
    }

    return items.sort((a, b) => (a.order ?? 999) - (b.order ?? 999))
}

export function getNavTree(): NavTree {
    return {
        items: scanDir(CONTENT_DIR, "/docs"),
    }
}
