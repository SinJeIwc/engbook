---
title: "Architecture"
order: 1
section: "Architecture"
---

# Architecture

## Overview

The application follows a layered architecture:

```
client/
  src/
    app/          # Next.js App Router pages
    components/   # UI components
    lib/          # Business logic & utilities
    types/        # TypeScript types
content/
  docs/           # Markdown documentation
```

## Data flow

1. Build-time: `lib/content/docs.ts` reads all `.md` files
2. Nav tree is generated from folder structure
3. Pages are statically generated via `generateStaticParams`
4. Search index is built and serialised at build time
