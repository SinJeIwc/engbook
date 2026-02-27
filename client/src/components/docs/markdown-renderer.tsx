import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"
import rehypeSlug from "rehype-slug"
import rehypeAutolinkHeadings from "rehype-autolink-headings"
import { codeToHtml } from "shiki"
import { cn } from "@/lib/utils"

interface MarkdownRendererProps {
    content: string
}

async function CodeBlock({
    className,
    children,
}: {
    className?: string
    children?: React.ReactNode
}) {
    const lang = (className ?? "").replace("language-", "") || "text"
    const code = String(children ?? "").trimEnd()

    const html = await codeToHtml(code, {
        lang,
        themes: { light: "github-light", dark: "github-dark" },
        defaultColor: false,
    })

    return (
        <div
            className="code-block my-4 overflow-x-auto rounded-lg border border-border text-sm"
            dangerouslySetInnerHTML={{ __html: html }}
        />
    )
}

export async function MarkdownRenderer({ content }: MarkdownRendererProps) {
    return (
        <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeSlug, [rehypeAutolinkHeadings, { behavior: "wrap" }]]}
            components={{
                code({ className, children, ...props }) {
                    const isBlock = className?.startsWith("language-")
                    if (isBlock) {
                        return <CodeBlock className={className}>{children}</CodeBlock>
                    }
                    return (
                        <code
                            className="rounded bg-muted px-1.5 py-0.5 font-mono text-sm"
                            {...props}
                        >
                            {children}
                        </code>
                    )
                },
                h1: ({ children, ...props }) => (
                    <h1
                        className="mt-8 mb-4 scroll-mt-20 text-3xl font-bold tracking-tight"
                        {...props}
                    >
                        {children}
                    </h1>
                ),
                h2: ({ children, ...props }) => (
                    <h2
                        className="mt-8 mb-3 scroll-mt-20 text-2xl font-semibold"
                        {...props}
                    >
                        {children}
                    </h2>
                ),
                h3: ({ children, ...props }) => (
                    <h3
                        className="mt-6 mb-2 scroll-mt-20 text-xl font-semibold"
                        {...props}
                    >
                        {children}
                    </h3>
                ),
                p: ({ children }) => (
                    <p className="mb-4 leading-7">{children}</p>
                ),
                ul: ({ children }) => (
                    <ul className="mb-4 ml-6 list-disc space-y-1">{children}</ul>
                ),
                ol: ({ children }) => (
                    <ol className="mb-4 ml-6 list-decimal space-y-1">{children}</ol>
                ),
                li: ({ children }) => <li className="leading-7">{children}</li>,
                blockquote: ({ children }) => (
                    <blockquote className="mb-4 border-l-4 border-primary pl-4 italic text-muted-foreground">
                        {children}
                    </blockquote>
                ),
                table: ({ children }) => (
                    <div className="mb-4 overflow-x-auto rounded-lg border border-border">
                        <table className="w-full text-sm">{children}</table>
                    </div>
                ),
                thead: ({ children }) => (
                    <thead className="bg-muted">{children}</thead>
                ),
                th: ({ children }) => (
                    <th className="px-4 py-2 text-left font-semibold">{children}</th>
                ),
                td: ({ children }) => (
                    <td className="border-t border-border px-4 py-2">{children}</td>
                ),
                a: ({ href, children }) => (
                    <a
                        href={href}
                        className={cn(
                            "font-medium text-primary underline underline-offset-4",
                            "hover:opacity-80 transition-opacity"
                        )}
                    >
                        {children}
                    </a>
                ),
                hr: () => <hr className="my-8 border-border" />,
            }}
        >
            {content}
        </ReactMarkdown>
    )
}
