# Shared Library (`src/lib`)

Shared infrastructure, utility helpers, and foundational singletons:

- `http/ApiClient.ts`: Class-based typed fetch wrapper with interceptors, error normalization, and Next.js revalidate/cache tag support.
- `container.ts`: Dependency injection container resolving feature repositories (mock vs. API).
- `seo/`: Helpers for building Next.js metadata objects (`buildMetadata`) and JSON-LD schemas.
- `utils/`: Common utilities including `cn()` (`clsx` + `tailwind-merge`), formatters, and helpers.
