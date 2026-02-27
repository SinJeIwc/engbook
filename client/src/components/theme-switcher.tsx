"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { Sun, Moon, Monitor, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

const themes = [
    { id: "light", label: "Light", Icon: Sun },
    { id: "dark", label: "Dark", Icon: Moon },
    { id: "custom-purple", label: "Purple", Icon: Sparkles },
    { id: "system", label: "System", Icon: Monitor },
] as const

export function ThemeSwitcher() {
    const { theme, setTheme } = useTheme()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        setMounted(true)
    }, [])

    if (!mounted) {
        return <div className="h-9 w-9 rounded-md bg-muted" />
    }

    const current = themes.find((t) => t.id === theme) ?? themes[0]
    const { Icon } = current

    function cycle() {
        const idx = themes.findIndex((t) => t.id === theme)
        const next = themes[(idx + 1) % themes.length]
        setTheme(next.id)
    }

    return (
        <button
            type="button"
            onClick={cycle}
            title={`Theme: ${current.label}`}
            className={cn(
                "inline-flex h-9 w-9 items-center justify-center rounded-md",
                "text-foreground hover:bg-accent hover:text-accent-foreground",
                "transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            )}
        >
            <Icon size={18} />
            <span className="sr-only">Toggle theme ({current.label})</span>
        </button>
    )
}
