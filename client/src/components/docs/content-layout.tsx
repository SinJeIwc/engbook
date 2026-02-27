import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import type { DocMeta } from "@/types/docs"

interface ContentLayoutProps {
    meta: DocMeta
    children: ReactNode
}

export function ContentLayout({ meta, children }: ContentLayoutProps) {
    return (
        <article className="mx-auto w-full max-w-3xl px-6 py-10">
            <header className="mb-8 border-b border-border pb-6">
                <h1 className="text-4xl font-bold tracking-tight">{meta.title}</h1>
                {meta.description && (
                    <p className="mt-2 text-lg text-muted-foreground">{meta.description}</p>
                )}
                {meta.section && (
                    <span className="mt-3 inline-block rounded-full bg-accent px-3 py-0.5 text-xs font-medium text-accent-foreground">
                        {meta.section}
                    </span>
                )}
            </header>
            <div
                className={cn(
                    "prose-neutral max-w-none",
                    "[&>*:first-child]:mt-0"
                )}
            >
                {children}
            </div>
        </article>
    )
}
