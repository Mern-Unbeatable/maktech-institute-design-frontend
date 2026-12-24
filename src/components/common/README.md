# Common Components (`src/components/common`)

This directory contains reusable composite components and section blocks composed from `src/components/ui` primitives.

## Rules

1. **Section Architecture**: Every section block must wrap its content with `<Section>` and `<Container>` to maintain global responsive spacing rhythm.
2. **Component Matching**: Before creating a new component here, consult `docs/COMPONENT_CATALOG.md` and follow the COMPONENT MATCHING PROTOCOL.
3. **No Visual Inventions**: Build strictly according to Figma auto-layout, typography, and variable mappings.
4. **Registration**: Update `docs/COMPONENT_CATALOG.md` upon creating or extending any common component.
