import Link from "next/link"
import { BookOpen } from "lucide-react"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { SearchInput } from "@/components/search/search-input"
import type { DocContent } from "@/types/docs"

interface HeaderProps {
    docs: DocContent[]
}

export function Header({ docs }: HeaderProps) {
    const searchDocs = docs.map((d, i) => ({
        id: i,
        title: d.meta.title,
        slug: d.slug,
        content: d.content,
        section: d.meta.section,
    }))

    return (
        <header className="sticky top-0 z-40 flex h-14 items-center gap-4 border-b border-border bg-background/95 px-6 backdrop-blur">
            <Link
                href="/"
                className="flex items-center gap-2 font-semibold text-foreground hover:opacity-80 transition-opacity"
            >
                <BookOpen size={20} />
                <span>Engineering Handbook</span>
            </Link>

            <div className="flex-1" />

            <SearchInput docs={searchDocs} />

            <ThemeSwitcher />
        </header>
    )
}
