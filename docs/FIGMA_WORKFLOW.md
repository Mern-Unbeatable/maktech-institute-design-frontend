# Figma-to-Code Workflow Guide

This document defines the strict engineering process for translating Figma designs into production Next.js code.

---

## 1. Golden Rules

1. **Figma is the Single Source of Truth**: Never invent colors, padding, typography, hover effects, or layouts not explicitly authored in Figma.
2. **Match Before Create**: Always match incoming designs against existing components in `docs/COMPONENT_CATALOG.md` before writing a new component.
3. **Plain Semantic HTML Until Figma Arrives**: Unstyled semantic HTML is used for plumbing. Real visuals are applied exclusively from Figma tokens and components.

---

## 2. Standard Execution Sequence

```text
Step 1: Sync Design Tokens (Figma Variables -> globals.css @theme)
   │
Step 2: Build Primitives & Components (from Figma Design System / Component page)
   │
Step 3: Register in Component Catalog (docs/COMPONENT_CATALOG.md)
   │
Step 4: Build Pages by Composition Only (assembling existing components)
```

---

## 3. Component Matching Protocol

Before authoring code for any section or block:

1. **Inventory**: Check `docs/COMPONENT_CATALOG.md` and scan `src/components/` and `src/features/*/components/`.
2. **Decompose**: Deconstruct the Figma frame into: Page -> Sections -> Blocks -> Primitives.
3. **Compare**: Compare layout anatomy, column counts, directional stacking, and slots. Match on **structure**, not name.
4. **Decide**:
   - **REUSE**: Layout matches -> use existing component and pass props.
   - **EXTEND**: Layout is a close match -> add a new variant (via CVA) or optional slot without breaking existing consumers.
   - **CREATE**: No match exists -> build a new component from existing primitives and register it in the catalog.
5. **Output Component Plan**: Formulate the plan table before writing code:

| Figma Block  | Matched Component (Path)         | Decision (REUSE / EXTEND / CREATE) | Rationale                  |
| :----------- | :------------------------------- | :--------------------------------- | :------------------------- |
| Hero Section | `src/components/common/Hero.tsx` | REUSE                              | Matches 2-col stack layout |
| Pricing Card | `src/components/ui/Card.tsx`     | EXTEND                             | Add `badge` slot prop      |

---

## 4. Page Prompt Template

Use this prompt template when invoking an AI agent to build a page:

> "Implement this Figma page: `<figma-link or pasted code>`.  
> Follow AGENTS.md. First run the COMPONENT MATCHING PROTOCOL and show the Component Plan table. Reuse existing components wherever the layout matches; extend if close; create new only if nothing matches. Do not add anything not in Figma. Finish with the Fidelity Report and update the component catalog."

---

## 5. Fidelity Report Template

After completing any Figma implementation, produce this mandatory report:

```markdown
### Figma Fidelity Report

- **Reused Components**: `<component paths>`
- **Extended Components**: `<what prop or variant was added>`
- **New Components Created**: `<path and catalog entry created>`
- **New Tokens Added to globals.css**: `<token names and values>`
- **Figma Deviations**: `<value, reason with // FIGMA-DEVIATION tag>`
- **Derived Parts**: `<responsive behaviors or states derived beyond Figma>`
- **Suggestions (Not Implemented)**: `<recommendations for designer>`
```
