# Layout Components (`src/components/layout`)

This directory contains shell and layout compositions:

- `Header`, `Footer`, `Navbar`, `MobileMenu`, `Sidebar`.

## Rules

1. **Server-First Composition**: Keep top-level layouts as Server Components. Extract interactive behaviors (such as open/close toggles on mobile menus) into isolated client components.
2. **Tokens**: Rely on global spacing, container boundaries, and semantic color tokens.
3. **i18n Aware**: All navigation labels must be resolved through namespaced translation keys from `messages/`.
