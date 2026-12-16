from pathlib import Path

import utils.transport
import utils.session
p = Path(r"e:\maktech-institute-design\docs\COMPONENT_CATALOG.md")
text = p.read_text(encoding="utf-8")
start = text.find("### ScrollToTopButton")
end = text.find("### TermsView", start)
if start < 0 or end < 0:
    raise SystemExit(f"markers not found start={start} end={end}")

new = """### MarketingFloatingActions

- Path: `src/components/common/MarketingFloatingActions.tsx`
- Type: common
- Purpose: Public marketing floating stack — WhatsApp always visible; scroll-to-top appears only when `#site-footer` is in view.
- LAYOUT SIGNATURE: Fixed column-reverse stack (`bottom-6 right-6 z-40 gap-3`) so WhatsApp stays in the bottom slot and scroll-to-top stacks above it near the footer.
- Props / variants:
  | Prop        | Type     | Default     | Description           |
  | :---------- | :------- | :---------- | :-------------------- |
  | `className` | `string` | `undefined` | Outer stack overrides |
- Slots / composition: `WhatsAppFloatingButton`, `ScrollToTopButton` (`visibilityMode="footer"`).
- Used in: `src/app/[locale]/(marketing)/layout.tsx`

### WhatsAppFloatingButton

- Path: `src/components/common/WhatsAppFloatingButton.tsx`
- Type: common
- Purpose: Fixed WhatsApp chat FAB linking to `siteConfig.links.whatsapp` (`wa.me`).
- LAYOUT SIGNATURE: Circular green `#25D366` button (`size-11 sm:size-12`), WhatsApp glyph SVG, opens new tab.
- Props / variants:
  | Prop        | Type     | Default                     | Description     |
  | :---------- | :------- | :-------------------------- | :-------------- |
  | `href`      | `string` | `siteConfig.links.whatsapp` | Chat URL        |
  | `className` | `string` | `undefined`                 | Style overrides |
- Used in: `MarketingFloatingActions`

### ScrollToTopButton

- Path: `src/components/common/ScrollToTopButton.tsx`
- Type: common
- Purpose: Floating scroll-to-top FAB; appears after scroll threshold or only when the site footer is intersecting.
- LAYOUT SIGNATURE: Circular dark FAB (`size-11 sm:size-12`); Lucide `ArrowUp`; visibility via scrollY or IntersectionObserver on `#site-footer`.
- Props / variants:
  | Prop             | Type                   | Default          | Description                                 |
  | :--------------- | :--------------------- | :--------------- | :------------------------------------------ |
  | `visibilityMode` | `"scroll" | "footer"` | `"scroll"`       | When the button becomes visible             |
  | `threshold`      | `number`               | `300`            | Scroll offset for scroll mode               |
  | `footerSelector` | `string`               | `"#site-footer"` | Footer selector for footer mode             |
  | `className`      | `string`               | `undefined`      | Custom outer styling overrides              |
- Slots / composition: Floating circular trigger, ArrowUp icon.
- Used in: `MarketingFloatingActions` (footer mode).

"""

p.write_text(text[:start] + new + text[end:], encoding="utf-8")
print("OK")
