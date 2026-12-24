# Configuration (`src/config`)

Application-wide configuration singletons and schema validators:

- `env.ts`: Fail-fast Zod validator parsing and asserting environment variables.
- `site.ts`: Static metadata configuration (site names, canonical URLs, socials).
- `navigation.ts`: Navigation lists and route configurations.
- `dashboardFeatureFlags.ts`: Per-role dashboard page toggles. Set a page to `false` to show the shared Coming Soon screen (and a Soon nav badge) without commenting out `page.tsx` files. Set it back to `true` to ship the real page.
