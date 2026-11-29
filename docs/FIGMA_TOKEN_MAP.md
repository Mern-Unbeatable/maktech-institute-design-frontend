# Figma Token Mapping (`docs/FIGMA_TOKEN_MAP.md`)

This document maps raw Figma values, variables, and styles directly into CSS custom properties and Tailwind v4 `@theme` tokens in `src/styles/globals.css`.

---

## 1. Color Mappings

| Figma Raw Hex / Style     | Token Name in `globals.css`   | Tailwind Utility                                 | Semantic Usage                                                                    |
| :------------------------ | :---------------------------- | :----------------------------------------------- | :-------------------------------------------------------------------------------- |
| `#F2C9B7`                 | `--color-brand-header`        | `bg-brand-header`                                | Top header bar background (exact sampled from design screenshot)                  |
| `#F2C7B4`                 | `--color-brand-hero-start`    | `from-brand-hero-start`                          | Hero section gradient start (exact Figma: #F2C7B4)                                |
| `#FAF8F5`                 | `--color-brand-hero-end`      | `to-brand-hero-end`                              | Hero section gradient end (exact Figma: #FAF8F5)                                  |
| `#121212`                 | `--color-brand-hero-dark`     | `text-brand-hero-dark`, `bg-brand-hero-dark`     | Primary dark headline text & "Find Your Course" pill button                       |
| `#484848`                 | `--color-brand-hero-text`     | `text-brand-hero-text`                           | Hero description subtitle paragraph                                               |
| `rgba(249, 87, 33, 0.25)` | `--shadow-hero-cta`           | `shadow-hero-cta`                                | Warm orange drop shadow under "Find Your Course" pill CTA (`0px 20px 40px -15px`) |
| `#F4D2C3`                 | `--color-brand-surface`       | `bg-brand-surface`                               | Search bar inside fill & language pill background                                 |
| `#FAB799`                 | `--color-brand-border`        | `border-brand-border`, `outline-brand-border`    | 1px border/outline for search pill & language switcher                            |
| `#F4D5C7`                 | `--color-brand-border-header` | `border-brand-border-header`                     | 1px bottom border of the top header bar                                           |
| `#1C1C1C`                 | `--color-brand-footer`        | `bg-brand-footer`                                | Global dark footer background (MakTech group palette)                             |
| `#2A2A2A`                 | `--color-brand-footer-card`   | `bg-brand-footer-card`                           | Footer brand/social card surface                                                  |
| `#3A3A3A`                 | `--color-brand-footer-icon`   | `bg-brand-footer-icon`                           | Footer social icon tile                                                           |
| `#FF6533`                 | `--color-brand-footer-glow`   | `bg-brand-footer-glow`                           | Footer bottom orange radial glow                                                  |
| `#651F00`                 | `--color-brand-primary`       | `text-brand-primary`, `bg-brand-primary`         | Deep warm brown for header text ("Log In", "English"), icons, search placeholder  |
| `#FD640F` (`orange-500`)  | `--color-brand-action`        | `bg-brand-action`, `hover:bg-brand-action-hover` | Primary CTA background ("Sign Up Free")                                           |
| `#FFFFFF`                 | `--color-brand-white`         | `text-brand-white`                               | CTA button text ("Sign Up Free")                                                  |
| `rgba(0, 0, 0, 0.25)`     | `--shadow-cta`                | `shadow-cta`                                     | `0px 4px 4px 0px rgba(0,0,0,0.25)` CTA button elevation                           |

---

## 2. Typography Mappings

| Figma Font Family   | Token in `globals.css`     | Tailwind Utility         | Usage in Design                                                     |
| :------------------ | :------------------------- | :----------------------- | :------------------------------------------------------------------ |
| `Manrope`           | `--font-manrope`           | `font-manrope`           | Nav items ("All Courses", "Store"), Auth ("Log In", "Sign Up Free") |
| `Plus Jakarta Sans` | `--font-plus-jakarta-sans` | `font-plus-jakarta-sans` | Search input placeholder & value                                    |
| `Inter`             | `--font-sans-en` / `Inter` | `font-sans`              | Language switcher indicator ("English")                             |

---

## 3. Radii & Sizing Mappings

| Figma Value               | Token Name       | Tailwind Utility | Usage                                             |
| :------------------------ | :--------------- | :--------------- | :------------------------------------------------ |
| `10px`                    | `--radius-cta`   | `rounded-cta`    | "Sign Up Free" CTA button corners                 |
| `9999px` / `rounded-full` | `--radius-full`  | `rounded-full`   | Search bar pill                                   |
| `2px` / `rounded-sm`      | `--radius-sm`    | `rounded-sm`     | Language switcher pill container                  |
| Tailwind Container Scale  | `--breakpoint-*` | `container`      | Global website container (`sm:640 .. 2xl:1536px`) |
