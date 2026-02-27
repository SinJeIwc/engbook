"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import type { NavItem } from "@/types/nav"

interface TreeItemProps {
    item: NavItem
    depth?: number
}

function TreeItem({ item, depth = 0 }: TreeItemProps) {
    const pathname = usePathname()
    const isActive = item.href ? pathname === item.href : false
    const hasChildren = !!item.children?.length

    const isChildActive = (items: NavItem[]): boolean =>
        items.some(
            (child) =>
                (child.href && pathname === child.href) ||
                (child.children && isChildActive(child.children))
        )

    const [open, setOpen] = useState(
        !item.collapsed || (hasChildren && isChildActive(item.children ?? []))
    )

    if (!hasChildren) {
        return (
            <Link
                href={item.href ?? "#"}
                className={cn(
                    "flex items-center gap-2 rounded-md px-3 py-1.5 text-sm transition-colors",
                    "hover:bg-accent hover:text-accent-foreground",
                    isActive
                        ? "bg-accent font-medium text-accent-foreground"
                        : "text-muted-foreground",
                    depth > 0 && "ml-4"
                )}
            >
                {item.title}
            </Link>
        )
    }

    return (
        <div>
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className={cn(
                    "flex w-full items-center justify-between rounded-md px-3 py-1.5 text-sm font-medium",
                    "hover:bg-accent hover:text-accent-foreground transition-colors",
                    depth > 0 && "ml-4"
                )}
            >
                <span>{item.title}</span>
                <ChevronRight
                    size={14}
                    className={cn("transition-transform", open && "rotate-90")}
                />
            </button>
            {open && (
                <div className="mt-0.5 space-y-0.5">
                    {item.children?.map((child) => (
                        <TreeItem key={child.href ?? child.title} item={child} depth={depth + 1} />
                    ))}
                </div>
            )}
        </div>
    )
}

interface SidebarProps {
    items: NavItem[]
}

export function Sidebar({ items }: SidebarProps) {
    return (
        <nav className="space-y-0.5">
            {items.map((item) => (
                <TreeItem key={item.href ?? item.title} item={item} />
            ))}
        </nav>
    )
}
