# Performance Engineering & Core Web Vitals Strategy

Target: **Lighthouse 95+ across Performance, Accessibility, Best Practices, and SEO.**

---

## 1. Core Architecture Strategy

1. **Server Components by Default**:
   Zero JavaScript shipped to the client for purely presentational pages. Hydration cost is incurred only for isolated interactive leaves marked with `"use client"`.
2. **Incremental Static Regeneration (ISR) & Cache Tags**:
   All data queries through `ApiClient` specify cache tags (`tags: [...]`) and cache revalidation windows (`revalidate: <seconds>`). Dynamic cache revalidation is triggered via Next.js `revalidateTag` without full-site rebuilds.
3. **Streaming & Suspense Boundaries**:
   Pages utilize Next.js `loading.tsx` and React `<Suspense>` wrappers around asynchronous data slots, ensuring fast Time-to-First-Byte (TTFB) and progressive content rendering.

---

## 2. Asset & Media Optimization

- **Images**: Mandatory usage of `next/image` with explicit `width`, `height`, and responsive `sizes` attribute. Only the Largest Contentful Paint (LCP) above-the-fold image may specify `priority={true}`.
- **Image Formats**: Automatic negotiation of modern AVIF and WebP formats configured in `next.config.ts`.
- **Fonts**: Zero layout shift font loading via `next/font/google` with `display: swap`, local subsetting, and preload enabled.

---

## 3. Bundle Optimization

- **Turbopack**: Accelerated incremental builds and development server compilation.
- **Dynamic Imports**: Large client-only widgets (e.g., interactive maps, heavy charts, modal dialogs) must be loaded using `next/dynamic` with `ssr: false` where appropriate.
- **Package Import Optimization**: Configured via Next.js `optimizePackageImports` for tree-shaking barrel files.
- **Analysis**: Analyze bundle budgets by running:
  ```bash
  pnpm analyze
  ```

---

## 4. Production Security & HTTP Headers

- `poweredByHeader: false` prevents server fingerprinting.
- Compression enabled by default.
- Modern Security Headers:
  - `X-Frame-Options: DENY`
  - `X-Content-Type-Options: nosniff`
  - `Referrer-Policy: strict-origin-when-cross-origin`
  - `Permissions-Policy: camera=(), microphone=(), geolocation=()`

---

## 5. Web Vitals Monitoring

Real User Monitoring (RUM) is tracked via `useReportWebVitals` observing:

- **LCP** (Largest Contentful Paint) < 2.5s
- **INP** (Interaction to Next Paint) < 200ms
- **CLS** (Cumulative Layout Shift) < 0.1
- **FCP** (First Contentful Paint) < 1.8s
- **TTFB** (Time to First Byte) < 0.8s
