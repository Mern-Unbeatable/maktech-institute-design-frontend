<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# AGENTS.md — Master AI Agent Instructions

## A. STACK & MAP

- **Framework**: Next.js 16 (App Router with Turbopack)
- **UI Runtime**: React 19 (Server Components by default, isolate client leaves)
- **Styling**: Tailwind CSS v4 (CSS-first, `@theme` token system in `src/styles/globals.css`)
- **Language**: TypeScript 5.9+ (strict mode: `noUncheckedIndexedAccess`, `noImplicitOverride`, no `any`)
- **Package Manager**: `pnpm` (use `@/*` import alias)
- **Internationalization**: `next-intl` (`en` default, `bn`)
- **Data Architecture**: Repository pattern (Interface + MockRepository + ApiRepository) + Service classes + Dependency Injection container (`src/lib/container.ts`)

### Folder Map

- `src/app/[locale]/`: Localized App Router pages, layouts, error/loading/not-found boundaries.
- `src/components/ui/`: Atomic primitives (Button, Input, Badge, Card, Modal).
- `src/components/common/`: Reusable composite section blocks.
- `src/components/layout/`: Header, Footer, Navbar, MobileMenu.
- `src/components/seo/`: JsonLd, structured data helpers.
- `src/features/<feature>/`: Feature modules (components, services, repositories, mocks, types).
- `src/lib/`: ApiClient, container, utils (`cn()`), SEO helpers.
- `src/styles/globals.css`: The ONLY CSS file; contains token variables and `@theme` definitions.
- `docs/COMPONENT_CATALOG.md`: The central matching index for all UI components.

---

## B. FIGMA SOURCE OF TRUTH

Figma is the single source of truth. Your job is to **TRANSLATE** the design, not to **DESIGN**.

1. Use Figma MCP tools to fetch exact node data (auto-layout direction/gap/padding, sizing mode, variables, text styles, effects) **AND** the screenshot. Never work from the screenshot alone.
2. If only raw Figma-generated code is provided, treat it as a visual/structural reference **ONLY**; never paste its markup, absolute positioning, fixed pixel widths, or hex colors.
3. If no Figma input is provided, do **NOT** design anything; ask for it.

---

## C. COMPONENT MATCHING PROTOCOL (MANDATORY, RUN BEFORE WRITING ANY CODE)

- **Step 1 — Inventory**: Read `docs/COMPONENT_CATALOG.md`, then scan `src/components/{ui,common,layout}` and `src/features/*/components` to confirm what really exists in code (the catalog may be stale).
- **Step 2 — Decompose**: Deconstruct the Figma page into: `Page` -> `Sections` -> `Blocks` (cards, headers, lists, forms) -> `Primitives` (button, input, badge, icon, text).
- **Step 3 — Compare**: For **EVERY** block, compare against existing components by:
  - Layout structure (columns, direction, alignment, order, grid count)
  - Content anatomy (eyebrow? title? description? media? CTA count?)
  - Variants/states needed
    _Match on STRUCTURE, not on name. A differently-named component with the same layout is a match._
- **Step 4 — Decide, per block**:
  - **EXACT MATCH** -> **REUSE** as is. Only pass props/content.
  - **CLOSE MATCH** (same layout, small difference such as order, an extra element, a size, a color) -> **EXTEND** the existing component with a new prop/variant (`cva`). Existing usages must not break. Do **NOT** fork or copy it.
  - **NO MATCH** -> **CREATE** a new component in the correct folder (`ui` / `common` / `layout` / feature-specific), built from existing primitives, with **ALL** its Figma variants/states, then register it in the catalog with a **LAYOUT SIGNATURE**.
- **Step 5 — Output Plan**: Output the COMPONENT PLAN table **BEFORE** coding:

| Figma block | Matched component (path) | Decision: REUSE / EXTEND / CREATE | Reason |
| :---------- | :----------------------- | :-------------------------------- | :----- |

- **Step 6 — Implement**: Implement strictly according to the plan.

---

## D. FIGMA FIDELITY RULES (STRICT)

1. **Do NOT add anything not in Figma**: No extra text, icons, animations, shadows, hover effects, or sections. If you think something is missing (e.g. hover state), list it under "Suggestions"; do not implement it silently.
2. **Do NOT change Figma values**. Map in this order:
   - a. Figma variable/style name -> matching token in `globals.css` (exact).
   - b. No variable -> EXACT numeric match in existing tokens.
   - c. No exact match -> add a new token to `globals.css` if the value is likely reusable; otherwise use an arbitrary value (e.g. `p-[23px]`) with a `// FIGMA-DEVIATION` comment. Never silently round to the nearest token.
3. **Convert Figma auto-layout to flex/grid exactly** (direction, gap, padding, alignment, hug/fill/fixed). No absolute positioning unless the Figma node itself is absolute.
4. **Sections MUST use `<Section>` + `<Container>`** so the global spacing tokens apply on mobile/tablet/laptop/desktop. Never hand-write section padding/margins.
5. **Responsive**: If Figma provides only desktop (or only mobile), build that exactly, then derive other breakpoints using global tokens and mark them as "derived".
6. **All text -> `messages/en.json` + `messages/bn.json`**. All data -> feature service/repository (mock-first). No inline arrays or hard-coded strings in JSX.
7. **SEO & Metadata**: Each page must provide `generateMetadata` via `buildMetadata()`, JSON-LD where relevant, semantic HTML (one h1, correct heading order), `next/image` with width/height or fill+sizes, and `priority` only for the LCP image.
8. **Server Components by Default**: Isolate interactivity into small client components.
9. **First Figma Job** (if tokens are still TODO): Sync Figma Variables/Styles into `globals.css` and write `docs/FIGMA_TOKEN_MAP.md` BEFORE building any component or page.

---

## E. FIDELITY REPORT (MANDATORY after coding)

Always produce this report at the end of each Figma translation task:

- **Reused components (path)**
- **Extended components (what prop/variant was added)**
- **New components created (path + catalog entry added)**
- **New tokens added to globals.css**
- **Figma deviations (value, reason with `// FIGMA-DEVIATION`)**
- **Derived parts (not from Figma)**
- **Suggestions (not implemented)**

---

## F. CATALOG MAINTENANCE

Whenever a component is created or extended, update `docs/COMPONENT_CATALOG.md` (including LAYOUT SIGNATURE and "Used in") in the **SAME** change. A task is not done until the catalog is updated.

---

## G. DEFINITION OF DONE

- `pnpm typecheck`, `pnpm lint`, `pnpm build` pass with 0 errors.
- No duplicated component; no raw hex / hard-coded strings / inline data.
- Catalog updated with layout signature.
- Both locales (`en`, `bn`) render and function correctly.
- Checked at mobile, tablet, laptop, and desktop viewport widths.
- Visual comparison against Figma screenshot verified section by section.

---

## H. DO / DON'T + Worked Examples

### DO

- **DO** match existing components before writing code.
- **DO** use the Repository Pattern and `src/lib/container.ts` for all data.
- **DO** wrap sections with `<Section>` and `<Container>`.
- **DO** use CSS-first tokens in `globals.css` (`@theme`).

### DON'T

- **DON'T** invent colors, spacing, borders, or page designs on your own.
- **DON'T** inline raw JSON data arrays or hardcoded English strings into JSX.
- **DON'T** copy/paste an existing component to make a slightly different version; extend it via `cva` or slots.
- **DON'T** write component-level `.css` or `.module.css` files.

### Illustrative Example 1 (Hypothetical): Hero Section

- **Figma Frame**: Hero section with left-aligned eyebrow, title, paragraph, 2 CTA buttons, and an image on the right.
- **Inventory Check**: Found `src/components/common/TwoColumnSplit.tsx` with layout signature: `2-column: content left, media right; stacks on mobile`.
- **Decision**: **REUSE** `TwoColumnSplit` passing the hero title, eyebrow, and CTAs as props. Zero new CSS written.

### Illustrative Example 2 (Hypothetical): Pricing Card with Badge

- **Figma Frame**: 3-tier pricing cards where the "Pro" card has a top-right floating badge.
- **Inventory Check**: Found `src/components/ui/Card.tsx` with layout signature: `Container with header, body, footer slots`.
- **Decision**: **EXTEND** `Card.tsx` by adding an optional `badge?: ReactNode` slot rendered in the top-right header corner. All existing uses of `Card` remain untouched and functional.
