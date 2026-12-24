# SEO Components (`src/components/seo`)

Non-visual components for search engine optimization and structured data:

- `JsonLd`: Injects valid Schema.org JSON-LD script blocks into Server Component trees.
- `BreadcrumbsJsonLd`: Emits `BreadcrumbList` schema for indexing.

## Rules

1. Non-visual only: These components output `<script type="application/ld+json">` tags or invisible metadata tags.
2. Must validate against official schema.org specifications.
