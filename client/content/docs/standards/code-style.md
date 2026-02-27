---
title: "Code Style"
order: 1
section: "Standards"
---

# Code Style

## TypeScript

- Prefer `interface` over `type` for object shapes
- Always type function return values explicitly
- Use `unknown` instead of `any`

## Naming

```typescript
const myVariable = "value"

function calculateTotal(items: Item[]): number {
  return items.reduce((sum, item) => sum + item.price, 0)
}

interface UserProfile {
  id: string
  email: string
  createdAt: Date
}
```

## Checklist

- [ ] No `any` types
- [ ] All functions have return types
- [ ] No unused imports
- [x] Biome configured
