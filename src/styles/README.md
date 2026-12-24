# CSS-First Token System (`src/styles/globals.css`)

This project implements a CSS-first token architecture using Tailwind CSS v4 `@theme`.
**No visual identity is invented here.** All values are neutral grayscale placeholders marked with `/* TODO: sync from Figma */`.

---

## 1. Token Categories & Breakpoints

### Breakpoints

| Breakpoint Token       | Width    | Target Device                           |
| :--------------------- | :------- | :-------------------------------------- |
| `--breakpoint-mobile`  | `480px`  | Small handheld screens                  |
| `--breakpoint-tablet`  | `768px`  | Tablets and portrait devices            |
| `--breakpoint-laptop`  | `1024px` | Small laptops / desktop screens         |
| `--breakpoint-desktop` | `1280px` | Standard desktop displays               |
| `--breakpoint-wide`    | `1440px` | Wide desktop & high-resolution displays |

### Semantic Token Scales

- **Color Scales**: Primary (`50`–`950`), Secondary (`50`–`950`), Accent (`50`–`950`), Background, Surface, Muted, Border, Success, Warning, Danger.
- **Fluid Typography**: Calculated via `clamp()` across viewport widths:
  - Heading 1–6 (`--font-size-h1` to `--font-size-h6`)
  - Body text (`--font-size-body-lg`, `--font-size-body`, `--font-size-body-sm`, `--font-size-caption`)
- **Spacing Rhythm**:
  - `--spacing-section-y`: `clamp(2.5rem, 5vw + 1rem, 6.5rem)` (responsive vertical section padding)
  - `--spacing-section-gap`: `clamp(2rem, 3.5vw + 1rem, 4.5rem)` (inter-section rhythm)
  - `--container-max-width`: `1280px`
  - `--spacing-container-x`: `clamp(1rem, 3vw, 2rem)`

---

## 2. Utility Compositions (`@utility`)

- `section-spacing`: Applies responsive padding-top and padding-bottom (`--spacing-section-y`).
- `section-gap`: Applies responsive margin-bottom (`--spacing-section-gap`).
- `container-base`: Centers content, bounds by `--container-max-width`, and adds fluid horizontal padding.
- `heading-1` through `heading-6`: Semantic font size, line-height, and weight matching the fluid scale.
- `text-body`: Standard fluid body copy typography.

---

## 3. Proof of Single-Token Propagation (Demo)

Because all utility classes and components reference CSS custom properties defined in `:root`, changing a single token updates the entire application without touching JSX or component code:

### Example 1: Updating the Primary Brand Color

When real Figma tokens are received:

```css
/* Change this line in globals.css: */
--color-primary-500: #0ea5e9; /* Sky blue from Figma */
```

**Effect**: All elements using `bg-primary-500`, `text-primary-500`, `border-primary-500`, and related button variants throughout the entire site immediately reflect `#0ea5e9`.

### Example 2: Updating the Section Rhythm

```css
/* Change this line in globals.css: */
--spacing-section-y: clamp(3rem, 6vw + 1.5rem, 8rem);
```

**Effect**: Every `<Section>` wrapped in `section-spacing` across all marketing and feature pages adapts synchronously.

### Example 3: Changing the Primary Font Family

```css
/* In src/styles/fonts.ts and globals.css: */
--font-sans-en: var(--font-new-brand-font);
```

**Effect**: The entire English typography stack shifts instantly to the new typeface with zero layout shift.
