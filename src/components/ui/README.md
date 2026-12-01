# UI Primitives (`src/components/ui`)

This directory is strictly reserved for atomic UI primitives:

- `Button`, `Input`, `Badge`, `Card`, `Modal`, `Heading`, `Text`, `Icon`, etc.

## Ground Rules

1. **NO Invented Design**: Do not create or style components here until concrete Figma designs, styles, or node specifications are supplied.
2. **Tokens Only**: Use `@theme` semantic tokens from `globals.css`. Never hardcode hex colors or arbitrary dimensions unless flagged as `// FIGMA-DEVIATION`.
3. **CVA Variants**: Manage variants and states with `class-variance-authority` (`cva`).
4. **Registration**: Every primitive created must be registered with its LAYOUT SIGNATURE and props in `docs/COMPONENT_CATALOG.md`.
5. **No Direct Data Fetching**: UI primitives accept props and slots; they never fetch data or read services directly.
