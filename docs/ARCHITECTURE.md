# System Architecture & Technical Design

This document details the software architecture, design patterns, and systemic principles governing this production-grade Next.js platform.

---

## 1. Architectural Overview & Tech Stack

- **Framework**: Next.js 16 (App Router with Turbopack)
- **UI Runtime**: React 19 (Server Components by default, minimal client boundaries)
- **Styling**: Tailwind CSS v4 (CSS-first, `@theme` token system in `src/styles/globals.css`)
- **Language**: TypeScript 5.9+ (Strict mode: `noUncheckedIndexedAccess`, `noImplicitOverride`, zero `any`)
- **Package Manager**: `pnpm` (deterministic lockfile, strict dependency resolution)
- **Internationalization**: `next-intl` (locale-prefixed routing `/[locale]`, English `en` default, Bangla `bn`)
- **Validation**: `zod` for fail-fast environment variables and DTO validation

---

## 2. Layered Architecture & Separation of Concerns

The codebase is structured into clear vertical features and horizontal infrastructure layers:

```
┌────────────────────────────────────────────────────────┐
│               App Router ([locale])                    │
│   Server Components, Layouts, Route Groups, Metadata   │
└──────────────────────────┬─────────────────────────────┘
                           │ uses
┌──────────────────────────▼─────────────────────────────┐
│                 Feature Services                       │
│    Class-based orchestration, business logic, DTOs     │
└──────────────────────────┬─────────────────────────────┘
                           │ depends on (interface only)
┌──────────────────────────▼─────────────────────────────┐
│              Repository Interface                      │
│            e.g., ICourseRepository                    │
└──────────────┬───────────────────────────┬─────────────┘
               │                           │
  implements   │                           │ implements
┌──────────────▼────────────┐ ┌────────────▼────────────┐
│      MockRepository       │ │       ApiRepository      │
│  Isolated static datasets │ │  HTTP ApiClient wrapper  │
└───────────────────────────┘ └─────────────────────────┘
```

### Key Principles

1. **Server Components by Default**: Pages and structural layouts render purely on the server. Client components (`"use client"`) are strictly isolated to leaf nodes requiring browser events or state.
2. **Object-Oriented Logic**: All business logic, caching orchestration, and data fetching resides in typed TypeScript classes (`Service`, `Repository`, `ApiClient`). React components remain functional views.
3. **Dependency Inversion**: Services depend strictly on repository interfaces, never on concrete mock or API classes. The Dependency Injection container (`src/lib/container.ts`) resolves the concrete instance at runtime.

---

## 3. Directory Structure Map

```text
src/
├─ app/
│  ├─ [locale]/                 # Locale segment (en, bn)
│  │  ├─ (marketing)/           # Route group for marketing views
│  │  ├─ layout.tsx             # Root HTML layout with lang attribute
│  │  ├─ not-found.tsx          # Accessible 404 page
│  │  ├─ error.tsx              # Error boundary
│  │  └─ loading.tsx            # Streaming loading skeleton
│  ├─ sitemap.ts                # Dynamic sitemap generator
│  ├─ robots.ts                 # Search crawler rules
│  └─ manifest.ts               # PWA web manifest
├─ components/
│  ├─ ui/                       # Atomic primitives (Button, Input, Card)
│  ├─ common/                   # Section blocks (composed from primitives)
│  ├─ layout/                   # Header, Footer, Navbar, MobileMenu
│  └─ seo/                      # JsonLd, BreadcrumbsJsonLd
├─ features/                    # Feature modules (services, repos, mocks)
├─ lib/
│  ├─ http/ApiClient.ts         # Typed fetch wrapper with cache & interceptors
│  ├─ container.ts              # Dependency injection container
│  ├─ seo/                      # Metadata & schema generators
│  └─ utils/                    # cn(), formatters, string helpers
├─ i18n/                        # Routing, request config, navigation
├─ messages/                    # en.json, bn.json
├─ config/                      # env.ts, site.ts, navigation.ts
├─ styles/                      # globals.css (tokens only)
├─ hooks/                       # Reusable React hooks
├─ types/                       # Shared domain types
└─ constants/                   # Application constants
```
