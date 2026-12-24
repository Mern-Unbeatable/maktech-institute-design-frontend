# Feature-Based Architecture (`src/features`)

Every domain capability lives in its own self-contained module under `src/features/<feature>/`.

## Directory Structure Per Feature

```text
src/features/<feature>/
├─ components/            # Feature-specific UI (composed from ui + common)
├─ services/              # Class <Feature>Service (business logic, orchestration)
├─ repositories/          # Interface + MockRepository + ApiRepository
├─ mocks/                 # ALL demo data for this feature lives ONLY here
├─ types/                 # DTOs, domain models, query parameters
└─ index.ts               # Public API exported to the rest of the application
```

## Non-Negotiable Rules

1. **Repository Pattern**: Features must declare an interface (e.g. `ICourseRepository`) implemented by both `CourseMockRepository` and `CourseApiRepository`.
2. **Mock Isolation**: Pages and UI components NEVER import files from `mocks/` directly. They interact only with `<Feature>Service` resolved through the Dependency Injection container (`lib/container.ts`).
3. **No Inline JSX Data**: Hardcoded arrays or data objects inside JSX are strictly forbidden. All data must originate from the repository layer.
4. **Zero-UI-Change Switch**: Flipping `USE_MOCK_DATA` or `NEXT_PUBLIC_USE_MOCK_<FEATURE>` in `.env` must seamlessly switch from mock data to real API without modifying a single line of React code.
