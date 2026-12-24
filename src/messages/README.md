# Translation Messages (`src/messages`)

Stores namespaced translation dictionaries for supported locales:

- `en.json`: English (default)
- `bn.json`: Bangla

## Rules

1. **Namespace Structure**: Organize keys hierarchically by domain (`common`, `navigation`, `home`, `features.<feature>`).
2. **No Hardcoded Strings**: Every user-visible string in page templates and components must use translation keys.
3. **Parity**: Both `en.json` and `bn.json` must have identical key structures.
