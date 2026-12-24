# Coding Conventions & Engineering Standards

---

## 1. Naming Conventions

- **React Components**: `PascalCase.tsx` (e.g., `CourseCard.tsx`, `Header.tsx`).
- **Classes**: `PascalCase` (e.g., `CourseService`, `CourseApiRepository`, `ApiClient`).
- **Interfaces**: Prefixed with `I` for repository contracts (e.g., `ICourseRepository`); descriptive nouns for DTOs and models (e.g., `CourseDto`, `PaginationMeta`).
- **Functions & Methods**: `camelCase` (e.g., `getById`, `buildMetadata`, `formatDate`).
- **Constants & Enums**: `UPPER_SNAKE_CASE` (e.g., `DEFAULT_PAGE_SIZE`, `API_REVALIDATE_SECONDS`).
- **Directories**: `kebab-case` (e.g., `course-catalog`, `marketing`).

---

## 2. Object-Oriented Programming (OOP) Standards

1. **Classes for Business & Data Logic**: All API clients, data access repositories, domain services, and DI containers must be implemented as classes.
2. **Interface Contracts**: Repositories must always implement an explicit interface. Services must inject interfaces rather than concrete implementations.
3. **Encapsulation & Access Modifiers**: Always explicitly declare `public`, `private`, or `protected` member visibility.
4. **Single Responsibility Principle (SRP)**:
   - `ApiClient`: Network requests, authentication tokens, caching tags, and error status mapping.
   - `Repository`: Data access, DTO transformation, mock fallback.
   - `Service`: Business rules, validation, multi-source orchestration.
   - `React Components`: Presentation and accessibility only.

---

## 3. Import Order

Enforced automatically via ESLint (`eslint-plugin-simple-import-sort`):

1. Side-effect imports (`import "./globals.css"`)
2. Node.js built-ins (`import fs from "fs"`)
3. Third-party dependencies (`import React from "react"`, `import { z } from "zod"`)
4. Internal aliases (`import { env } from "@/config/env"`)
5. Relative imports (`import { CourseCard } from "./components/CourseCard"`)
6. Type imports (`import type { Metadata } from "next"`)

---

## 4. Conventional Commits

All commit messages are validated by `@commitlint/config-conventional` via Husky. Valid commit structure:

```text
<type>(<scope>): <subject>

[optional body]

[optional footer(s)]
```

Allowed types:

- `feat`: New feature or user-facing capability
- `fix`: Bug fix
- `chore`: Tooling, configuration, or dependency updates
- `docs`: Documentation changes
- `refactor`: Code refactoring without changing functionality
- `perf`: Performance improvements
- `test`: Adding or updating tests
