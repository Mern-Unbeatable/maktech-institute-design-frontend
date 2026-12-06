# Internationalization (`src/i18n`)

Handles localization configuration, routing helpers, and request-scoped translations for English (`en`) and Bangla (`bn`).

## Structure

- `routing.ts`: Defines supported locales (`en`, `bn`), default locale (`en`), and locale-prefix routing rules.
- `request.ts`: Request-scoped `getRequestConfig` implementation for `next-intl`.
- `navigation.ts`: Typed navigation wrappers (`Link`, `useRouter`, `usePathname`, `redirect`) exported from `@/i18n/routing`.
