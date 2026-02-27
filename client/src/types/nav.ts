export interface NavItem {
    title: string
    href?: string
    slug?: string
    children?: NavItem[]
    order?: number
    collapsed?: boolean
}

export interface NavTree {
    items: NavItem[]
}
