import type { ReactNode } from "react"
import { Sidebar } from "@/components/sidebar/sidebar"
import { Header } from "@/components/header"
import { getNavTree } from "@/lib/content/nav"
import { getAllDocs } from "@/lib/content/docs"

interface DocsLayoutProps {
    children: ReactNode
}

export default function DocsLayout({ children }: DocsLayoutProps) {
    const { items } = getNavTree()
    const docs = getAllDocs()

    return (
        <div className="flex min-h-screen flex-col">
            <Header docs={docs} />
            <div className="flex flex-1">
                <aside className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto border-r border-border bg-sidebar px-4 py-6 lg:block">
                    <Sidebar items={items} />
                </aside>
                <main className="flex-1 overflow-auto">{children}</main>
            </div>
        </div>
    )
}
