import { notFound } from "next/navigation"
import { getAllSlugs, getDocBySlug } from "@/lib/content/docs"
import { MarkdownRenderer } from "@/components/docs/markdown-renderer"
import { ContentLayout } from "@/components/docs/content-layout"

interface PageProps {
    params: Promise<{ slug?: string[] }>
}

export async function generateStaticParams() {
    const slugs = getAllSlugs()
    return [
        { slug: undefined },
        ...slugs.map((s) => ({ slug: s })),
    ]
}

export default async function DocPage({ params }: PageProps) {
    const { slug } = await params
    const resolvedSlug = slug ?? []

    const doc = getDocBySlug(resolvedSlug.length === 0 ? ["index"] : resolvedSlug)
        ?? (resolvedSlug.length === 0 ? getDocBySlug(["index"]) : null)

    if (!doc) notFound()

    return (
        <ContentLayout meta={doc.meta}>
            <MarkdownRenderer content={doc.content} />
        </ContentLayout>
    )
}

export async function generateMetadata({ params }: PageProps) {
    const { slug } = await params
    const resolvedSlug = slug ?? []
    const doc = getDocBySlug(resolvedSlug.length === 0 ? ["index"] : resolvedSlug)

    if (!doc) return {}

    return {
        title: `${doc.meta.title} — Engineering Handbook`,
        description: doc.meta.description,
    }
}
