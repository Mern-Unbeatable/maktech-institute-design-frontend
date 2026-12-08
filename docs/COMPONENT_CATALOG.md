# Component Catalog

This is the central matching index used by AI agents and developers during the Figma-to-code workflow.
Before creating any component, agents must consult this catalog to match existing components by their **LAYOUT SIGNATURE**.

---

## Catalog Entry Template

```markdown
### <ComponentName>

- Path: `src/components/...`
- Type: ui | common | layout | feature
- Purpose: one line
- LAYOUT SIGNATURE: plain-language anatomy, e.g. "2-column: text block (eyebrow + h1 + paragraph + 2 buttons) left, image right; stacks on mobile; image order reversible via `reverse` prop"
- Props / variants: table
- Slots / composition: what it accepts as children
- Example usage: short snippet
- Used in: list of pages (kept updated)
```

---

## Active Catalog Entries

### Footer

- Path: `src/components/layout/Footer.tsx`
- Type: layout
- Purpose: Primary application site footer with brand info, multi-column navigation links, social icons, and GSAP brand wordmark reveal.
- LAYOUT SIGNATURE: Full-width dark surface (`bg-brand-footer` / `#1C1C1C`), brand card (`bg-brand-footer-card` / `#2A2A2A`, `border-white/10`, rounded-2xl) with logo + social tiles (`bg-brand-footer-icon` / `#3A3A3A`, hover `bg-brand-action`) + tagline + copyright; white column headings and `text-neutral-400` links with `hover:text-brand-action`; 5-column desktop nav (Courses x2, Company, Support, Legal) / 2-column mobile; bottom GSAP `maktech institute` wordmark over orange radial glow (`#FF6533`).
- Props / variants:
  | Prop        | Type     | Default     | Description                    |
  | :---------- | :------- | :---------- | :----------------------------- |
  | `className` | `string` | `undefined` | Custom outer styling overrides |
- Slots / composition: BrandLogo, social links, categorized navigation links, FooterBrandReveal. Company column includes `/sae-admission` (SAE Admission landing page, added in the same change).
- Example usage:
  ```tsx
  <Footer />
  ```
- Used in: `src/app/[locale]/(marketing)/layout.tsx`

### FooterBrandReveal

- Path: `src/components/layout/FooterBrandReveal.tsx`
- Type: layout
- Purpose: Client-only GSAP scroll animation that reveals the oversized `maktech institute` footer wordmark when the user reaches near the page bottom.
- LAYOUT SIGNATURE: Relative overflow-hidden band (`h-56 md:h-[25rem]`) with bottom orange radial glow (`rgba(255,101,51,…)`); absolute centered Manrope extrabold wordmark (`maktech institute`, `whitespace-nowrap`, fluid `clamp` type sizes so it fits one line on mobile/desktop; `text-brand-action/45` desktop, `/40` mobile) starts at `y: 600` opacity 0 and animates to `y: 0` over 2s `power4.out` when `scrollY + innerHeight >= scrollHeight - 120`; reverses quickly on scroll up.
- Props / variants:
  | Prop        | Type     | Default     | Description                    |
  | :---------- | :------- | :---------- | :----------------------------- |
  | `className` | `string` | `undefined` | Custom outer styling overrides |
- Example usage:
  ```tsx
  <FooterBrandReveal />
  ```
- Used in: `src/components/layout/Footer.tsx`

### MetaPixel

- Path: `src/components/seo/MetaPixel.tsx`
- Type: seo
- Purpose: Meta (Facebook) Pixel base snippet — `fbq('init')` + `PageView`, with noscript 1×1 fallback.
- LAYOUT SIGNATURE: Head-only; `next/script` `beforeInteractive` inline bootstrap + hidden noscript `<img>` tracking pixel. Pixel ID from `siteConfig.metaPixelId`.
- Used in: `src/app/[locale]/layout.tsx` (`<head>`).

### Header

- Path: `src/components/layout/Header.tsx`
- Type: layout
- Purpose: Primary application top navigation and utility bar.
- LAYOUT SIGNATURE: 3-column horizontal bar across all screen sizes: Left (Logo + Navbar links hidden on <1024px), Center (pill SearchBar between logo and action controls on mobile, tablet, and desktop), Right (LanguageSwitcher pill + ShoppingCart + auth slot on desktop — guest shows "Log In"/"Sign Up Free", signed-in shows avatar name chip → dashboard + logout; ShoppingCart + MobileMenu hamburger toggle on mobile/tablet).
- Props / variants:
  | Prop        | Type     | Default     | Description                      |
  | :---------- | :------- | :---------- | :------------------------------- |
  | `className` | `string` | `undefined` | Custom outer styling overrides   |
  | `logoSrc`   | `string` | `undefined` | Optional brand logo asset source |
- Slots / composition: Self-contained composite containing `Navbar`, `SearchBar`, `LanguageSwitcher`, `HeaderAuthActions`, and `MobileMenu`.
- Example usage:
  ```tsx
  <Header logoSrc="/logo.png" />
  ```
- Used in: `src/app/[locale]/(marketing)/layout.tsx`

### HeaderAuthActions

- Path: `src/components/layout/HeaderAuthActions.tsx`
- Type: layout
- Purpose: Auth-aware header controls for guest vs signed-in visitors.
- LAYOUT SIGNATURE: Desktop/mobile signed-in state is a single primary CTA (`CircleUserRound` profile icon + "Dashboard" text) linking to the role dashboard. Guest shows "Log In" text + "Sign Up Free" CTA.
- Props / variants:
  | Prop         | Type                   | Default     | Description                         |
  | :----------- | :--------------------- | :---------- | :---------------------------------- |
  | `variant`    | `"desktop" \| "mobile"`| `"desktop"` | Layout density for header vs drawer |
  | `onNavigate` | `() => void`           | `undefined` | Optional close callback for drawer  |
  | `className`  | `string`               | `undefined` | Outer styling overrides             |
- Used in: `src/components/layout/Header.tsx`, `src/components/layout/MobileMenu.tsx`

### Navbar

- Path: `src/components/layout/Navbar.tsx`
- Type: layout
- Purpose: Desktop navigational links with interactive mega menu dropdown.
- LAYOUT SIGNATURE: Horizontal flex row (`gap-6`): "All Courses" (interactive hover trigger with rotating ChevronDown indicator that flips 180 degrees upwards and opens the `CoursesMegaMenu` dropdown on >= 1024px screens) and "Store" link (`font-manrope`, `text-base`, `font-medium`).
- Props / variants:
  | Prop           | Type                  | Default     | Description                  |
  | :------------- | :-------------------- | :---------- | :--------------------------- |
  | `className`    | `string`              | `undefined` | Layout styling overrides     |
  | `megaMenuData` | `CoursesMegaMenuData` | `undefined` | Optional custom courses data |
- Slots / composition: Navigation items and `CoursesMegaMenu`.
- Example usage:
  ```tsx
  <Navbar />
  ```
- Used in: `src/components/layout/Header.tsx`

### CoursesMegaMenu

- Path: `src/features/courses/components/CoursesMegaMenu.tsx`
- Type: feature
- Purpose: Full-featured interactive desktop courses mega-menu dropdown.
- LAYOUT SIGNATURE: Full-width edge-to-edge panel (`w-full bg-[#FAF8F5] border-b border-neutral-200/80 shadow-[0px_20px_50px_rgba(0,0,0,0.12)]`) with inner Container (`py-6 lg:py-8`): Left column (Courses Categories heading + 2-column grid of 10 category buttons with click-driven course list switching, bold typography, count badge + full-width "All Courses ->" button turning orange on hover); Right column (Courses heading + "See All ->" button + smooth scrollable vertical stack of course cards with wide thumbnail, live/online badges, clear title, schedule and seat availability metadata + bottom-right "Free Courses ->" button turning orange on hover).
- Props / variants:
  | Prop          | Type                  | Default     | Description                       |
  | :------------ | :-------------------- | :---------- | :-------------------------------- |
  | `data`        | `CoursesMegaMenuData` | required    | Categories and courses data map   |
  | `className`   | `string`              | `undefined` | Outer styling overrides           |
  | `onItemClick` | `() => void`          | `undefined` | Callback when any link is clicked |
- Slots / composition: Category buttons, Course cards with thumbnails, action buttons.
- Example usage:
  ```tsx
  <CoursesMegaMenu data={megaMenuData} />
  ```
- Used in: `src/components/layout/Navbar.tsx`

### SearchBar

- Path: `src/components/layout/SearchBar.tsx`
- Type: layout
- Purpose: Global course/resource search input.
- LAYOUT SIGNATURE: Full pill container (`max-w-[726px]`, `rounded-full`, `px-4 py-2.5`, `bg-brand-surface`, `border border-brand-border`), with Search icon left and Plus Jakarta Sans text input.
- Props / variants:
  | Prop        | Type                  | Default     | Description                        |
  | :---------- | :-------------------- | :---------- | :--------------------------------- |
  | `className` | `string`              | `undefined` | Container width/alignment override |
  | `onSearch`  | `(q: string) => void` | `undefined` | Search submit callback             |
- Slots / composition: Search icon and text input.
- Example usage:
  ```tsx
  <SearchBar onSearch={(q) => console.log(q)} />
  ```
- Used in: `src/components/layout/Header.tsx`, `src/components/layout/MobileMenu.tsx`

### MobileMenu

- Path: `src/components/layout/MobileMenu.tsx`
- Type: layout
- Purpose: Accessible responsive navigation drawer for mobile and tablet viewports (<1024px).
- LAYOUT SIGNATURE: Toggle button opening a sleek slide-over drawer panel from the right with dimmed backdrop blur, top logo/close bar, touch-friendly navigation tiles with chevron indicators, language preferences, and full-width auth buttons.
- Props / variants:
  | Prop        | Type     | Default     | Description              |
  | :---------- | :------- | :---------- | :----------------------- |
  | `className` | `string` | `undefined` | Custom styling overrides |
- Slots / composition: Self-contained interactive client component.
- Example usage:
  ```tsx
  <MobileMenu />
  ```
- Used in: `src/components/layout/Header.tsx`

### Button

- Path: `src/components/ui/Button.tsx`
- Type: ui
- Purpose: Atomic interactive action primitive.
- LAYOUT SIGNATURE: Inline flex center button with rounded corners, transition effects, and keyboard focus states.
- Props / variants:
  | Variant / Prop | Type                                                          | Default     | Description                                                                                                                                                 |
  | :------------- | :------------------------------------------------------------ | :---------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------- |
  | `variant`      | `"primary" \| "ghost" \| "outline" \| "dark" \| "actionPill"` | `"primary"` | `"primary"` (orange CTA), `"ghost"` (text only), `"outline"` (peach border), `"dark"` (hero black pill with warm shadow), `"actionPill"` (hero orange pill) |
  | `size`         | `"default" \| "sm" \| "lg" \| "icon" \| "hero" \| "heroSm"`   | `"default"` | Sizing scales (`default: px-5 py-2.5 text-base`, `hero: px-7 py-3.5 text-base`, `heroSm: px-7 py-3.5 text-sm`)                                              |
- Slots / composition: Accepts `children: ReactNode`.
- Example usage:
  ```tsx
  <Button variant="dark" size="hero">Find Your Course</Button>
  <Button variant="actionPill" size="heroSm">Explore Free Courses</Button>
  ```
  - Added variants `darkOutline` (`bg-brand-footer-card` + `border-white/20`, orange border on hover — secondary button on dark surfaces) and `lightOutline` (white fill, `brand-border-subtle` border, orange border on hover — secondary button on light surfaces). Both use `rounded-cta`, Manrope semibold.
- Used in: `src/components/layout/Header.tsx`, `src/components/layout/MobileMenu.tsx`, `src/features/home/components/HeroSection.tsx`, `src/features/sae-landing/components/*` (`darkOutline`, `lightOutline`)

### Input

- Path: `src/components/ui/Input.tsx`
- Type: ui
- Purpose: Atomic form text input primitive.
- LAYOUT SIGNATURE: Full-width text input with focus ring and placeholder formatting.
- Props / variants:
  | Variant / Prop | Type                  | Default     | Description                                                                                  |
  | :------------- | :-------------------- | :---------- | :------------------------------------------------------------------------------------------- |
  | `variant`      | `"default" \| "pill"` | `"default"` | `"pill"` (`rounded-full bg-brand-surface border border-brand-border font-plus-jakarta-sans`) |
- Slots / composition: HTML input wrapper.
- Example usage:
  ```tsx
  <Input variant="pill" placeholder="Search..." />
  ```
- Used in: `src/components/layout/SearchBar.tsx`

### RichTextEditor

- Path: `src/components/ui/RichTextEditor.tsx`
- Type: ui
- Purpose: Full TipTap rich text editor — headings, marks, font size ±/select, color, highlight, lists/nesting, align, links, undo/redo, clear formatting.
- LAYOUT SIGNATURE: Bordered `rounded-[4px]` container (`.rich-text-editor`) — wrapping toolbar (`bg-[#F7F7F5] border-b`, 28px buttons + size select + color swatches) + TipTap `.ProseMirror` body. List/heading/link/mark styles in `globals.css`.
- Props / variants:
  | Prop                 | Type                      | Default           | Description                |
  | :------------------- | :------------------------ | :---------------- | :------------------------- |
  | `value`              | `string`                  | `""`              | HTML content               |
  | `onChange`           | `(html: string) => void`  | `undefined`       | Content change callback    |
  | `placeholder`        | `string`                  | `undefined`       | Empty-state placeholder    |
  | `minHeightClassName` | `string`                  | `"min-h-[100px]"` | Editor body min-height     |
  | `className`          | `string`                  | `undefined`       | Outer styling              |
  | `aria-label`         | `string`                  | `undefined`       | Accessibility label        |
- Slots / composition: `StarterKit` (H1–H3) + `Underline` + `TextStyle`/`Color`/`FontSize` + `Highlight` + `Link` + `TextAlign` + `Placeholder` + nest shortcuts. External value sync skipped while focused.
- `toolbar` (optional, `"full"` | `"basic"`, default `"full"`): `basic` keeps only Bold/Italic/Underline/Strike, font size, text colour label, and bullet/ordered lists (hides undo/redo, headings, highlight, indent, alignment, link, clear formatting, and the swatch palette). Course and e-book create forms both use the default `full` toolbar.
- Used in: `src/features/admin/components/AdminCourseFormView.tsx`, `src/features/admin/components/AdminEbookFormView.tsx` (both default `toolbar="full"`)

### StarRating

- Path: `src/components/ui/StarRating.tsx`
- Type: ui
- Purpose: Interactive 1–5 star rating control.
- LAYOUT SIGNATURE: Horizontal star buttons; filled `#FD640F`, empty `#CBD5E1` outline.
- Props / variants:
  | Prop       | Type                      | Default | Description     |
  | :--------- | :------------------------ | :------ | :-------------- |
  | `value`    | `number`                  | `0`     | Selected stars  |
  | `onChange` | `(value: number) => void` | —       | Change callback |
  | `max`      | `number`                  | `5`     | Max stars       |
- Used in: `src/features/admin/components/AdminCourseExtrasStep.tsx`

### DatePicker

- Path: `src/components/ui/DatePicker.tsx`
- Type: ui
- Purpose: Styled native date input with calendar icon.
- LAYOUT SIGNATURE: Full-width `h-10 rounded-[4px] border-black/20` field; Lucide `Calendar` at left; `type="date"` value as `YYYY-MM-DD`.
- Props / variants:
  | Prop          | Type                      | Default     | Description        |
  | :------------ | :------------------------ | :---------- | :----------------- |
  | `value`       | `string`                  | `""`        | ISO date           |
  | `onChange`    | `(value: string) => void` | `undefined` | Change callback    |
  | `placeholder` | `string`                  | `undefined` | Native placeholder |
  | `min` / `max` | `string`                  | `undefined` | Date bounds        |
- Used in: `src/features/admin/components/AdminCourseFormView.tsx`

### TimePicker

- Path: `src/components/ui/TimePicker.tsx`
- Type: ui
- Purpose: Styled native single time input with clock icon; full field opens picker.
- LAYOUT SIGNATURE: Full-width `h-10 rounded-[4px] border-black/20`; Lucide `Clock` left; `type="time"` value as `HH:mm`.
- Props / variants:
  | Prop       | Type                      | Default     | Description     |
  | :--------- | :------------------------ | :---------- | :-------------- |
  | `value`    | `string`                  | `""`        | `HH:mm`         |
  | `onChange` | `(value: string) => void` | `undefined` | Change callback |
- Used in: `src/features/admin/components/AdminCourseModulesStep.tsx`

### TimeRangePicker

- Path: `src/components/ui/TimeRangePicker.tsx`
- Type: ui
- Purpose: Class-time start/end picker (`type="time"` × 2).
- LAYOUT SIGNATURE: Single `h-10` bordered row — clock icon + start time + en-dash + end time; value stored as `HH:mm-HH:mm`.
- Props / variants:
  | Prop         | Type                      | Default     | Description     |
  | :----------- | :------------------------ | :---------- | :-------------- |
  | `value`      | `string`                  | `""`        | `HH:mm-HH:mm`   |
  | `onChange`   | `(value: string) => void` | `undefined` | Change callback |
  | `startLabel` | `string`                  | `"Start"`   | SR-only label   |
  | `endLabel`   | `string`                  | `"End"`     | SR-only label   |
- Used in: `src/features/admin/components/AdminCourseFormView.tsx`

### DayMultiSelect

- Path: `src/components/ui/DayMultiSelect.tsx`
- Type: ui
- Purpose: Multi-select weekday chips (Sat–Fri).
- LAYOUT SIGNATURE: Wrap row of `h-7` toggle chips inside bordered field; selected = `#FD640F` fill; unselected = `#F3F4F6`.
- Props / variants:
  | Prop        | Type                            | Default     | Description          |
  | :---------- | :------------------------------ | :---------- | :------------------- |
  | `value`     | `WeekdayId[]`                   | `[]`        | Selected day ids     |
  | `onChange`  | `(value: WeekdayId[]) => void`  | `undefined` | Change callback      |
  | `options`   | `DayOption[]`                   | —           | Labels from i18n     |
- Used in: `src/features/admin/components/AdminCourseFormView.tsx`

### FileDropzone

- Path: `src/components/ui/FileDropzone.tsx`
- Type: ui
- Purpose: Upload dropzone for video, image, or generic files (click or drag-and-drop); media variants show intrinsic-size preview.
- LAYOUT SIGNATURE: Empty = centered column in `min-h-[220px] rounded-[12px] bg-[#F7F7F5]` with outline: icon tile → label → hint → format meta. Filled video/image = `w-fit max-w-full` preview box; filled `file` = filename row with Change/Remove.
- Props / variants:
  | Prop           | Type                              | Default     | Description              |
  | :------------- | :-------------------------------- | :---------- | :----------------------- |
  | `accept`       | `string`                          | —           | Input accept MIME list   |
  | `label`        | `string`                          | —           | Primary drop hint        |
  | `hint`         | `string`                          | —           | Secondary browse hint    |
  | `formatsLabel` | `string`                          | —           | Format chip text         |
  | `sizeLabel`    | `string`                          | —           | Size recommendation text |
  | `variant`      | `"video" \| "image" \| "file"`    | `"image"`   | Icon / preview type      |
  | `fileName`     | `string \| null`                  | `undefined` | Selected file display    |
  | `changeLabel`  | `string`                          | `"Change"`  | Replace-file CTA         |
  | `removeLabel`  | `string`                          | `"Remove"`  | Clear-file CTA           |
  | `onFileSelect` | `(file: File \| null) => void`    | `undefined` | Selection callback       |
  | `className`    | `string`                          | `undefined` | Outer styling            |
- Slots / composition: Lucide `Video`/`ImageIcon`/`FileText`/`CloudUpload`/`Trash2`; blob URL preview for media.
- Used in: `src/features/admin/components/AdminCourseFormView.tsx`, `AdminCourseModulesStep.tsx`, `AdminCourseExtrasStep.tsx`, `src/features/admin/components/AdminEbookFormView.tsx` (variant `file` for book upload, variant `image` for cover photos)

### Badge

- Path: `src/components/ui/Badge.tsx`
- Type: ui
- Purpose: Atomic pill badge primitive for tags and statuses.
- LAYOUT SIGNATURE: Inline flex pill badge with rounded-full border.
- Props / variants:
  | Variant / Prop | Type                                                                                                      | Default     | Description                                                                                                                                    |
  | :------------- | :-------------------------------------------------------------------------------------------------------- | :---------- | :--------------------------------------------------------------------------------------------------------------------------------------------- |
  | `variant`      | `"default" \| "brand" \| "action" \| "hero" \| "live" \| "offline" \| "pending" \| "success" \| "danger" \| "info" \| "neutral"` | `"default"` | Color theme styling (`"live"`: green `#E5FFE4`/`#058600`, `"offline"`: peach `#FFECE2`/`#FD640F`, `"pending"`: `#FFE6D8`/`#FD640F`, `"success"`: mint `#EAF8F1`/`#16845B`, `"danger"`: rose `#FFF0F1`/`#C93F47`, `"info"`: blue `#F0F5FF`/`#003EB9`, `"neutral"`: grey `#EEF0F3`/`#6B7280` (added for the Settings "Disabled" status)) |
  - Added variants `soft` (`bg-brand-table-header text-brand-action`, `px-3.5 py-1 text-xs sm:text-sm font-bold` — section eyebrow on light surfaces) and `inverse` (`bg-brand-footer text-brand-action`, `font-semibold` — eyebrow on light surfaces needing a dark chip).
- Slots / composition: Accepts `children: ReactNode`.
- Example usage:
  ```tsx
  <Badge variant="hero">YOUR NEXT SKILL STARTS HERE</Badge>
  ```
- Used in: `src/features/sae-landing/components/*` (`soft`, `action`, `default`), `src/features/home/components/HeroSection.tsx`, `src/features/instructor/components/InstructorStudentsView.tsx`, `src/features/instructor/components/InstructorExamsView.tsx`

### HeroSection

- Path: `src/features/home/components/HeroSection.tsx`
- Type: feature
- Purpose: Homepage primary above-the-fold Hero banner section.
- LAYOUT SIGNATURE: Responsive hero section over `linear-gradient(180deg, #F2C7B4 0%, #FAF8F5 100%)` with Figma `/hero_bg_shapes.png` flourish overlay:
  - **Desktop & Laptop (`lg:` 1024px+, `xl:` 1280px+)**: 2-column side-by-side layout with left text (`col-span-5`: Hero badge eyebrow, strictly 3-line Manrope dual-accent headline, description paragraph, 2 rounded pill CTAs) and right illustration column (`col-span-7`: cutout student illustration with flush grounded desk and 3 floating micro-card badges).
  - **Tablet (`md:` 768px - 1023px)**: 2-column side-by-side layout (`md:grid-cols-12`, text left `md:col-span-5`, image right `md:col-span-7`), perfectly matching `lg` and `xl` side-by-side composition.
  - **Mobile (`< md`: < 768px)**: Hero illustration is hidden (`hidden md:flex`), presenting a focused, compact headline & CTA above-the-fold layout with bottom breathing room.
- Props / variants:
  | Prop        | Type     | Default     | Description              |
  | :---------- | :------- | :---------- | :----------------------- |
  | `className` | `string` | `undefined` | Custom styling overrides |
- Slots / composition: Composed of `HeroTypewriterHeading`, `HeroBackground`, `HeroBadge`, `Badge`, `Button`, `Section`, and `Container`.
- Example usage:
  ```tsx
  <HeroSection />
  ```
- Used in: `src/app/[locale]/(marketing)/page.tsx`

### HeroBadge

- Path: `src/features/home/components/HeroBadge.tsx`
- Type: feature
- Purpose: Micro-card metric and value proposition badge primitive.
- LAYOUT SIGNATURE: Rounded-20px card (`bg-white`), custom orange SVG icon (Users, 3-bar chart, or Graduation cap), bold value counter, and 2-line title. On hover: transitions smoothly to solid brand orange background (`#FD640F` / `bg-brand-action`), with icon and all text turning pure white without any scale transformation (`kono scale hobe na`).
- Props / variants:
  | Prop        | Type                                   | Default     | Description                    |
  | :---------- | :------------------------------------- | :---------- | :----------------------------- |
  | `variant`   | `"students" \| "projects" \| "future"` | required    | Visual preset and icon styling |
  | `count`     | `string`                               | `undefined` | Metric number (e.g. "100+")    |
  | `line1`     | `string`                               | required    | First line label text          |
  | `line2`     | `string`                               | required    | Second line label text         |
  | `className` | `string`                               | `undefined` | Positioning/styling overrides  |
- Example usage:
  ```tsx
  <HeroBadge variant="students" count="100+" line1="Students" line2="Learning" />
  ```
- Used in: `src/features/home/components/HeroSection.tsx`

### HeroBackground

- Path: `src/features/home/components/HeroBackground.tsx`
- Type: feature
- Purpose: Vector watermark flourish background decoration replicating Figma's `#F2C9B7` floral clusters.
- LAYOUT SIGNATURE: Absolute inset-0 pointer-events-none SVG canvas with 8-petal radial petal clusters positioned across left and right backgrounds.
- Props / variants:
  | Prop        | Type     | Default     | Description              |
  | :---------- | :------- | :---------- | :----------------------- |
  | `className` | `string` | `undefined` | Custom styling overrides |
- Example usage:
  ```tsx
  <HeroBackground />
  ```
- Used in: `src/features/home/components/HeroSection.tsx`

### HeroTypewriterHeading

- Path: `src/features/home/components/HeroTypewriterHeading.tsx`
- Type: feature
- Purpose: Interactive client typewriter animation for the 3-line Hero headline with dual-accent colors without cursor line.
- LAYOUT SIGNATURE: Isolated client leaf component (`"use client"`) rendering an `h1` element (`font-manrope`, exact responsive font sizes, leading `1.14`/`1.15`). Sequentially types Line 1 (part 1 plain + part 2 `text-brand-action`), Line 2 (plain), and Line 3 (`text-brand-action`) cleanly without any cursor line bar. Features a 3.2s reading pause, smooth backspacing deletion, and seamless loop. Includes `sr-only` full headline text for SEO/accessibility, `min-h-[1.14em]` on each line to prevent CLS, and respects `prefers-reduced-motion`.
- Props / variants:
  | Prop           | Type     | Default     | Description                                           |
  | :------------- | :------- | :---------- | :---------------------------------------------------- |
  | `titlePart1`   | `string` | required    | Line 1 initial segment (e.g. "Stop")                  |
  | `titleAccent1` | `string` | required    | Line 1 accent segment (e.g. "Scrolling.")             |
  | `titlePart2`   | `string` | required    | Line 2 text (e.g. "Start Building")                   |
  | `titleAccent2` | `string` | required    | Line 3 accent text (e.g. "Your Future.")              |
  | `className`    | `string` | `undefined` | Custom outer styling overrides                        |
- Example usage:
  ```tsx
  <HeroTypewriterHeading
    titlePart1={t("titlePart1")}
    titleAccent1={t("titleAccent1")}
    titlePart2={t("titlePart2")}
    titleAccent2={t("titleAccent2")}
  />
  ```
- Used in: `src/features/home/components/HeroSection.tsx`

### CatalogHero

- Path: `src/components/common/CatalogHero.tsx`
- Type: common
- Purpose: Universal dark ambient hero banner for catalog, archive, store, and listing pages.
- LAYOUT SIGNATURE: Full-width dark surface (`bg-[#121212] py-14 sm:py-20 lg:py-24 relative overflow-hidden`) with 2 ambient warm radial glows (`bg-orange-500/35 blur-[150px]`): Centered content stack containing uppercase eyebrow (11px font-semibold tracking-[2.2px]), 64px Manrope heading (with orange accent highlight support `#FD640F`), 15px Plus Jakarta Sans subtitle, centered 730px white rounded-[14px] search input card with `#FD640F` search button, optional highlights/metrics row, and optional action slots/children.
- Props / variants:
  | Prop                 | Type                      | Default              | Description                                         |
  | :------------------- | :------------------------ | :------------------- | :-------------------------------------------------- |
  | `eyebrow`            | `ReactNode`               | `undefined`          | Optional uppercase eyebrow text/badge               |
  | `title`              | `ReactNode`               | `undefined`          | Full custom heading title element                   |
  | `titlePart1`         | `string`                  | `undefined`          | Heading first part (white)                          |
  | `titlePart2`         | `string`                  | `undefined`          | Heading second part (highlighted orange `#FD640F`)  |
  | `subtitle`           | `ReactNode`               | `undefined`          | Subtitle / description below heading                |
  | `showSearch`         | `boolean`                 | `true`               | Whether search card is rendered                     |
  | `initialQuery`       | `string`                  | `""`                 | Initial query in search input                       |
  | `searchPlaceholder`  | `string`                  | `"Search..."`        | Input placeholder text                              |
  | `searchButtonText`   | `string`                  | `"Search"`           | Search submit button label                          |
  | `searchParamKey`     | `string`                  | `"q"`                | URL query parameter name                            |
  | `onSearch`           | `(query: string) => void` | `undefined`          | Custom search callback (overrides URL query update) |
  | `stats`              | `CatalogHeroStat[]`       | `undefined`          | Array of `{ value, label }` metrics                 |
  | `children`           | `ReactNode`               | `undefined`          | Custom action buttons or content slot               |
  | `className`          | `string`                  | `undefined`          | Custom outer styling overrides                      |
  | `glowColorClassName` | `string`                  | `"bg-orange-500/35"` | Ambient radial glow color override                  |
- Slots / composition: Search card, stats row, action slot.
- Example usage:
  ```tsx
  <CatalogHero
    eyebrow="BROWSE CATALOG"
    titlePart1="Find your next"
    titlePart2="dream skill."
    subtitle="Choose from our top-rated industry masterclasses."
    searchPlaceholder="Search courses..."
    stats={[{ value: "50+", label: "Courses" }]}
  />
  ```
- Used in: `src/app/[locale]/(marketing)/store/page.tsx`, `src/app/[locale]/(marketing)/contact/page.tsx`, `src/features/help/components/HelpCenterView.tsx`, `src/features/terms/components/TermsView.tsx`, `src/features/privacy/components/PrivacyView.tsx`, `src/features/sub-processors/components/SubProcessorsView.tsx`

### ContactForm

- Path: `src/components/common/ContactForm.tsx`
- Type: common
- Purpose: Universal interactive inquiry submission desk card matching Figma design.
- LAYOUT SIGNATURE: Rounded-[24px] white card with subtle shadow and border: Top header row (`ONLINE INQUIRY DESK` uppercase badge left, `🔒 Secure 256-bit SSL` green security badge right), 32px Manrope heading ("Send Us a Message"), subtitle, 2-column input fields (Full Name with User icon, Phone Number with Phone icon, Email Address with Mail icon, Inquiry Subject custom select with Layers icon), full-width inquiry message textarea, SMS/WhatsApp consent checkbox, bottom action row with orange CTA submit button (`Send Message`, hover, active, loading spinner state) and spam-free privacy note.
- Props / variants:
  | Prop        | Type                                           | Default     | Description                          |
  | :---------- | :--------------------------------------------- | :---------- | :----------------------------------- |
  | `badge`     | `string`                                       | `undefined` | Optional custom top eyebrow badge    |
  | `title`     | `string`                                       | `undefined` | Optional custom form heading title   |
  | `subtitle`  | `string`                                       | `undefined` | Optional custom subtitle paragraph   |
  | `subjects`  | `Array<{ label: string; value: string }>`     | `undefined` | Optional custom dropdown subject list|
  | `onSubmit`  | `(values: ContactFormValues) => Promise<void>` | `undefined` | Custom async form submission handler |
  | `className` | `string`                                       | `undefined` | Custom outer styling overrides       |
- Slots / composition: Form fields, select dropdown, consent checkbox, submit button with loader.
- Example usage:
  ```tsx
  <ContactForm />
  ```
- Used in: `src/app/[locale]/(marketing)/contact/page.tsx`, `src/features/help/components/HelpCenterView.tsx`, `src/features/help/components/HelpCenterView.tsx`, common library

### ContactDirectCard

- Path: `src/components/common/ContactDirectCard.tsx`
- Type: common
- Purpose: Direct campus contact and advisory details dark card.
- LAYOUT SIGNATURE: Rounded-[24px] dark surface (`#141414`) with ambient orange radial glow: Heading ("Get in Touch Directly"), description, 4 glassmorphic contact item cards with orange icons (Official Phone Number with direct `tel:` link, Official Email Address with `mailto:` link, Official Office Address with Google Maps transit directions link, and Office Hours & Visits), on-campus walk-in counseling notice banner, and bottom social hubs bar with circular icon buttons (Facebook, LinkedIn, YouTube, Website).
- Props / variants:
  | Prop        | Type     | Default     | Description                    |
  | :---------- | :------- | :---------- | :----------------------------- |
  | `className` | `string` | `undefined` | Custom outer styling overrides |
- Slots / composition: Contact details stack, info callout, social buttons.
- Example usage:
  ```tsx
  <ContactDirectCard />
  ```
- Used in: `src/app/[locale]/(marketing)/contact/page.tsx`, `src/features/help/components/HelpCenterView.tsx`

### LocationMapSection

- Path: `src/components/common/LocationMapSection.tsx`
- Type: common
- Purpose: Universal split office information and interactive Google Map section ("Find Us Near You").
- LAYOUT SIGNATURE: Centered header (eyebrow badge with pin `📍 OUR LOCATION`, 40px Manrope heading "Find Us Near You", description) + split card container (`rounded-[24px] overflow-hidden border border-neutral-200/90 shadow-sm`): Left column (`lg:col-span-5 bg-[#141414] p-8 lg:p-10 text-white`) with campus badges, office title, physical address, direct desk phone, campus email, walk-in counseling hours, and action buttons ("Call Now" orange CTA and "Open in Google Maps" border button); Right column (`lg:col-span-7`) with full-bleed interactive Google Maps embed, center-floating dark marker pill with glowing orange beacon dot ("MakTech Jamuna Future Park HQ"), and bottom floating glass route pill with direct navigation link ("Get Live Route ↗").
- Props / variants:
  | Prop             | Type     | Default     | Description                       |
  | :--------------- | :------- | :---------- | :-------------------------------- |
  | `eyebrow`        | `string` | `undefined` | Optional custom section eyebrow   |
  | `title`          | `string` | `undefined` | Optional custom section heading   |
  | `subtitle`       | `string` | `undefined` | Optional custom section subtitle  |
  | `officeTitle`    | `string` | `undefined` | Office card heading title         |
  | `officeSubtitle` | `string` | `undefined` | Office card description           |
  | `address`        | `string` | `undefined` | Custom physical address override  |
  | `phone`          | `string` | `undefined` | Custom direct phone override      |
  | `email`          | `string` | `undefined` | Custom email override             |
  | `hours`          | `string` | `undefined` | Custom counseling hours override  |
  | `className`      | `string` | `undefined` | Custom outer styling overrides    |
- Slots / composition: Split layout with Google Map iframe and office info card.
- Example usage:
  ```tsx
  <LocationMapSection />
  ```
- Used in: `src/app/[locale]/(marketing)/contact/page.tsx`, `src/features/help/components/HelpCenterView.tsx`, `src/features/help/components/HelpCenterView.tsx`, common library

### LanguageSwitcher

- Path: `src/components/common/LanguageSwitcher.tsx`
- Type: common
- Purpose: Path-preserving locale switcher for English and Bangla (`en`, `bn`).
- LAYOUT SIGNATURE: `"default"` (minimal inline text links) or `"pill"` (`h-11 px-3.5 rounded-sm border border-brand-border bg-brand-surface` trigger with Globe icon, active locale text, and ChevronDown opening an accessible dropdown listbox with checkmark indicator).
- Props / variants:
  | Prop        | Type                  | Default     | Description              |
  | :---------- | :-------------------- | :---------- | :----------------------- |
  | `variant`   | `"default" \| "pill"` | `"default"` | Visual style mode        |
  | `className` | `string`              | `undefined` | Custom styling overrides |
- Slots / composition: Globe icon and active locale indicator.
- Example usage:
  ```tsx
  <LanguageSwitcher variant="pill" />
  ```
- Used in: `src/components/layout/Header.tsx`, `src/components/layout/MobileMenu.tsx`

### BrandLogo

- Path: `src/components/common/BrandLogo.tsx`
- Type: common
- Purpose: Official brand mark for MAKTECH Institute (Graduation cap, 3D folded book, and dual-tier wordmark).
- LAYOUT SIGNATURE: High-resolution official brand logo asset (`/logo.png`, 90x94) with top graduation cap & 3D orange book icon, "MAKTECH" bold wordmark, and "INSTITUTE" accented by horizontal rules.
- Props / variants:
  | Prop        | Type      | Default     | Description                   |
  | :---------- | :-------- | :---------- | :---------------------------- |
  | `className` | `string`  | `undefined` | Custom styling overrides      |
  | `width`     | `number`  | `90`        | Explicit width attribute      |
  | `height`    | `number`  | `94`        | Explicit height attribute     |
  | `priority`  | `boolean` | `false`     | High-priority preloading flag |
- Slots / composition: Next.js Image component.
- Example usage:
  ```tsx
  <BrandLogo className="h-16 w-auto" priority />
  ```
- Used in: `src/components/layout/Header.tsx`, `src/components/layout/Footer.tsx`, `src/components/layout/MobileMenu.tsx`

### Section

- Path: `src/components/common/Section.tsx`
- Type: common
- Purpose: Non-visual layout block enforcing the global fluid vertical section spacing tokens.
- LAYOUT SIGNATURE: Full-width semantic section wrapper with responsive vertical padding (`--spacing-section-y`).
- Props / variants:
  | Prop        | Type          | Default     | Description                                   |
  | :---------- | :------------ | :---------- | :-------------------------------------------- |
  | `as`        | `ElementType` | `"section"` | Polymorphic tag (`section`, `article`, `div`) |
  | `className` | `string`      | `undefined` | Additional utility classes                    |
- Slots / composition: Accepts `children: ReactNode`.
- Example usage:
  ```tsx
  <Section as="section">
    <Container>{/* content */}</Container>
  </Section>
  ```
- Used in: `src/app/[locale]/(marketing)/page.tsx`

### Container

- Path: `src/components/common/Container.tsx`
- Type: common
- Purpose: Standard Tailwind container layout primitive enforcing responsive breakpoints.
- LAYOUT SIGNATURE: Standard Tailwind container (`container mx-auto px-4 sm:px-6 lg:px-8`, width 100%, max-widths: sm:640, md:768, lg:1024, xl:1280, 2xl:1536).
- Props / variants:
  | Prop        | Type          | Default     | Description                                 |
  | :---------- | :------------ | :---------- | :------------------------------------------ |
  | `as`        | `ElementType` | `"div"`     | Polymorphic tag (`div`, `header`, `footer`) |
  | `className` | `string`      | `undefined` | Additional utility classes                  |
- Slots / composition: Accepts `children: ReactNode`.
- Example usage:
  ```tsx
  <Container>
    <h1>Title</h1>
  </Container>
  ```
- Used in: `src/components/layout/Header.tsx`, `src/app/[locale]/(marketing)/page.tsx`

### ProductCard

- Path: `src/components/common/ProductCard.tsx`
- Type: common
- Purpose: Universal common product / course card matching Figma specification across Live, Recorded, Free, and In-Progress variants.
- LAYOUT SIGNATURE: Container with background `#F8F1E8`, border-radius 12px (`rounded-[12px]`), `cursor-pointer`, top 16:9 thumbnail image banner (optional admin status pill overlay), content body with peach pill badge tags (`#FD640F/15`), class start date with calendar icon, Manrope bold title, Plus Jakarta Sans subtitle, variant-specific middle slot (progress bar with seat count / 3-feature bullet chips / lesson progress bar), bottom price row with Bengali currency `৳`, coupon discount cutout ticket, and full-width black action CTA button with arrow icon — optionally flanked by admin edit/delete icon buttons (`bg-[#E9D5BB]`). Interactive hover effects: cursor becomes pointer (`cursor-pointer`), card smoothly lifts 8px (`hover:-translate-y-2`) with warm brand-tinted drop-shadow (`hover:shadow-[0_20px_40px_-15px_rgba(253,100,15,0.2)]`) and subtle orange border accent (`hover:border-[#FD640F]/40`), image smoothly zooms (`group-hover:scale-105`), title shifts to brand orange (`group-hover:text-[#FD640F]`), CTA button turns into brand action orange (`group-hover:bg-[#FD640F]`) with orange glow, and arrow slides forward (`group-hover:translate-x-1.5`).
- Props / variants:
  | Prop             | Type                                           | Default     | Description                                   |
  | :--------------- | :--------------------------------------------- | :---------- | :-------------------------------------------- |
  | `variant`        | `"live" \| "recorded" \| "free" \| "enrolled"` | `"live"`    | Course presentation mode                      |
  | `title`          | `string`                                       | required    | Course title in Manrope bold                  |
  | `description`    | `string`                                       | required    | Course summary in Plus Jakarta Sans           |
  | `thumbnail`      | `string`                                       | required    | Top banner image source                       |
  | `href`           | `string`                                       | required    | Action link destination                       |
  | `badges`         | `string[]`                                     | auto        | Tags array (e.g. `["Live Course", "Online"]`) |
  | `startDate`      | `string`                                       | `undefined` | Date string (e.g. `"31 Oct"`)                 |
  | `availableSeats` | `number`                                       | `undefined` | Seats count for live courses                  |
  | `seatLabel`      | `string`                                       | `undefined` | Overrides default available-seat label        |
  | `price`          | `number \| string`                             | `undefined` | Current course price in ৳                     |
  | `originalPrice`  | `number \| string`                             | `undefined` | Regular price strikethrough                   |
  | `discountText`   | `string`                                       | `undefined` | Cutout ticket badge text                      |
  | `ctaText`        | `string`                                       | auto        | Button text override                          |
  | `statusLabel`    | `string`                                       | `undefined` | Admin status pill on thumbnail                |
  | `statusTone`     | `"active" \| "completed" \| "upcoming" \| "draft"` | `"active"` | Status pill color tone                    |
  | `onEdit`         | `() => void`                                   | `undefined` | Shows edit icon button beside CTA             |
  | `onDelete`       | `() => void`                                   | `undefined` | Shows delete icon button beside CTA           |
- Example usage:
  ```tsx
  <ProductCard
    title="SEO & Google Ads: From Beginner to Pro"
    description="Boost search rankings and drive targeted traffic with SEO and Google Ads."
    thumbnail="/courses/seo.jpg"
    href="/courses/seo"
    variant="live"
    availableSeats={3}
    startDate="31 Oct"
    price={4680}
  />
  ```
- Used in: Common course catalogs, product grids, mega menus, dashboards.

### CourseGridSection

- Path: `src/components/common/CourseGridSection.tsx`
- Type: common
- Purpose: Universal common category-filtered courses grid section matching Figma specification.
- LAYOUT SIGNATURE: Full-width surface (`bg-[#FAF8F5]`), centered 2-tier header (Manrope bold title, Plus Jakarta Sans subtitle max-w-640), optional centered delivery-mode tabs (`Online Class` / `Offline Class` / `Free Class`, active `#FD640F`), horizontally scrollable category pill button row with active/inactive state styling (active: `#FD640F`, inactive: `bg-white border-neutral-200/90`; hidden when Free Class is active), and 3-column responsive grid (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3`) of `ProductCard` components.
- Props / variants:
  | Prop                   | Type                                           | Default                    | Description                              |
  | :--------------------- | :--------------------------------------------- | :------------------------- | :--------------------------------------- |
  | `id`                   | `string`                                       | `undefined`                | HTML element anchor ID                   |
  | `title`                | `string`                                       | auto i18n                  | Section heading in Manrope font-bold     |
  | `subtitle`             | `string`                                       | auto i18n                  | Section description in Plus Jakarta Sans |
  | `categories`           | `CourseCategoryDto[]`                          | `MOCK_COURSE_CATEGORIES`   | Array of category filter objects         |
  | `coursesByCategory`    | `Record<string, CourseDto[]>`                  | `MOCK_COURSES_BY_CATEGORY` | Courses mapped by category ID            |
  | `initialCategoryId`    | `string`                                       | `"digital-marketing"`      | Initial active category tab              |
  | `courses`              | `CourseDto[]`                                  | `undefined`                | Static list of courses override          |
  | `showCategories`       | `boolean`                                      | `true`                     | Toggle category tab bar visibility       |
  | `showDeliveryTabs`     | `boolean`                                      | `false`                    | Toggle Online/Offline/Free class tabs    |
  | `initialDeliveryMode`  | `"online" \| "offline" \| "free"`              | `"online"`                 | Initial delivery-mode tab                |
  | `defaultCourseVariant` | `"live" \| "recorded" \| "free" \| "enrolled"` | `undefined`                | Default presentation mode for cards      |
  | `align`                | `"center" \| "left"`                           | `"center"`                 | Header text alignment                    |
  | `disableContainer`     | `boolean`                                      | `false`                    | Remove container padding/max-width       |
  | `paddingTop`           | `"none" \| "sm" \| "md" \| "lg" \| string`     | `"none"`                   | Section top padding (default: pt-0)      |
  | `paddingBottom`        | `"none" \| "sm" \| "md" \| "lg" \| string`     | `"lg"`                     | Section bottom padding                   |
  | `className`            | `string`                                       | `undefined`                | Custom outer styling overrides           |
- Example usage:
  ```tsx
  <CourseGridSection paddingTop="none" showDeliveryTabs />
  ```
- Used in: `src/app/[locale]/(marketing)/page.tsx`, `src/app/[locale]/(dashboard)/student/dashboard/page.tsx`

### StudentCoursesDashboard

- Path: `src/components/dashboard/StudentCoursesDashboard.tsx`
- Type: feature
- Purpose: Student LMS portal courses view showing top metric summary cards, enrolled courses filterable grid with progress bars, empty state when 0 courses are enrolled, and integrated Explore Free Courses catalog.
- LAYOUT SIGNATURE: Vertical stack (`flex flex-col gap-8`), top row with 4-card metric strip (Enrolled, In Progress, Completed, Upcoming Live with color-coded icon tiles), middle section with Section header + quick empty-state testing toggle + filter pills row (`All Courses`, `Live Online`, `Offline`, `Recorded`, `Free`) supporting horizontal left-to-right swipe scrolling with zero visible scrollbar on mobile (`no-scrollbar overflow-x-auto flex-nowrap scroll-smooth sm:flex-wrap`) + 3-column responsive grid (`grid-cols-1 md:grid-cols-2 xl:grid-cols-3`) of `ProductCard` (variant: `"enrolled"`), dashed border empty state card (`rounded-[16px] border border-dashed border-neutral-300 bg-white/70 p-10 sm:p-14 text-center`) when 0 courses match, and bottom row with `CourseGridSection` (defaultCourseVariant: `"free"`).
- Props / variants: None (automatically uses `useTranslations("studentDashboard")` based on active next-intl locale)
- Example usage:
  ```tsx
  <StudentCoursesDashboard />
  ```
- Used in: `src/app/[locale]/(dashboard)/student/dashboard/page.tsx`

### CourseLearningView

- Path: `src/features/student/components/CourseLearningView.tsx`
- Type: feature
- Purpose: Student LMS classroom course outline page displaying course learning syllabus, interactive accordion modules, live class join/recording controls, assignments submission, quiz start actions, and class resources download/preview tools.
- LAYOUT SIGNATURE: Vertical stack (`flex flex-col gap-6`), top `← Back` link returning to `/student/dashboard`, course outline summary header with Manrope H1 (`{modules} Modules, {classes} Classes`) and meta description (`{projects} Projects, {resources} resources`), followed by vertical list of interactive module accordion cards (`rounded-[22px] border border-[#E6E9EE] bg-[#F3F0EC] p-5 sm:p-6`). When expanded: dark numbered badge (`bg-[#121417] text-white`), title + meta chips, ChevronUp toggle, and divider; internal list of lesson items with green checkmarks (`bg-[#009E1D] text-white`), category-colored icon boxes (Radio, FileText, FolderGit2, Award), dual badges (Category in `#FD640F/20`, Date in `#292522`), and responsive right-side action buttons (`Class Recording`, `Join Class` in `#FD640F`, `Submit`, `Start Now`, or dual Eye + Download icons in `#D9D9D9`). When collapsed: `#F8F1E8` number tile, title, summary stats, and ChevronRight indicator.
- Props / variants:
  | Prop        | Type                               | Default     | Description                          |
  | :---------- | :--------------------------------- | :---------- | :----------------------------------- |
  | `data`      | `StudentCourseLearningDetailsDto`  | Required    | Complete course module hierarchy dto |
  | `className` | `string`                           | `undefined` | Custom outer styling overrides       |
- Example usage:
  ```tsx
  <CourseLearningView data={courseData} />
  ```
- Used in: `src/features/student/components/CourseLearningView.tsx`

### StudentModulesAccordion

- Path: `src/features/student/components/StudentModulesAccordion.tsx`
- Type: common / feature
- Purpose: Reusable curriculum modules accordion list for student learning pages, supporting single-module expansion (opening one module automatically closes all others), lesson search filtering, sequential video locking (`Lock` indicator), active lesson highlighting, and interactive lesson selection.
- LAYOUT SIGNATURE: Vertical stack (`flex flex-col gap-4 sm:gap-5`), rendering interactive accordion module cards. Single-expanded module logic: opening any module immediately collapses all others. When expanded: dark numbered badge (`bg-[#121417] text-white`), title + meta chips, ChevronUp toggle, and divider. Compact lesson cards are a 3-row stack that cannot crush titles: (1) check + type icon + wrapping badges (+ inline `Now Playing` chip when active), (2) full-width title (`text-sm leading-snug break-words`), (3) optional end-aligned actions (play / Join Class / eye+download). Non-compact keeps check/icon/badges/title with actions on `lg:flex-row`. Supports active highlight ring and compact padding (`p-3.5 sm:p-4 rounded-[16px]`) with search bar for sidebars. When collapsed: number tile, title, summary stats, and ChevronRight indicator.
- Props / variants:
  | Prop               | Type                                                                       | Default     | Description                                      |
  | :----------------- | :------------------------------------------------------------------------- | :---------- | :----------------------------------------------- |
  | `modules`          | `StudentCourseModuleDto[]`                                                 | Required    | Array of module definitions with items           |
  | `activeItemId`     | `string`                                                                   | `undefined` | Optional id of currently active lesson           |
  | `completedItemIds` | `string[]`                                                                 | `undefined` | Optional list of dynamically completed lesson ids |
  | `unlockedItemIds`  | `string[]`                                                                 | `undefined` | Optional list of unlocked lesson ids             |
  | `onSelectItem`     | `(item: StudentLearningItemDto, module: StudentCourseModuleDto) => void`   | `undefined` | Callback fired when an item or action is clicked |
  | `compact`          | `boolean`                                                                  | `false`     | Sidebar mode with condensed padding and fonts    |
  | `className`        | `string`                                                                   | `undefined` | Custom outer styling overrides                   |
- Example usage:
  ```tsx
  <StudentModulesAccordion
    modules={data.modules}
    activeItemId={activeItem.id}
    completedItemIds={completedIds}
    unlockedItemIds={unlockedIds}
    compact={true}
    onSelectItem={(item, mod) => setActiveItem(item)}
  />
  ```
- Used in: `src/features/student/components/CourseLearningView.tsx`, `src/features/student/components/StudentClassroomPlayerView.tsx`

### ClassroomVideoPlayer

- Path: `src/features/student/components/ClassroomVideoPlayer.tsx`
- Type: feature
- Purpose: Interactive educational HTML5 video player with customized controls overlay matching the classroom design, including play/pause, volume slider, timecode counter (`04:22 / 12:45`), brand-colored progress scrubber, playback rate selector, fullscreen mode, and `onProgress` ratio callback for 80% auto-completion.
- LAYOUT SIGNATURE: Container (`rounded-[16px] sm:rounded-[20px] overflow-hidden bg-black shadow-lg relative group`) with fullscreen fill styles; inner stage (`aspect-[5/4]` → `sm:aspect-[16/10]` → `lg:aspect-video`); HTML5 video with poster overlay; center play button on mobile starts playback and enters landscape fullscreen (`requestFullscreen` / iOS `webkitEnterFullscreen` + `screen.orientation.lock('landscape')`); bottom controls with scrub bar, Play/Pause, volume, timecode, speed menu, and fullscreen toggle.
- Props / variants:
  | Prop         | Type                        | Default                                           | Description                                  |
  | :----------- | :-------------------------- | :------------------------------------------------ | :------------------------------------------- |
  | `src`        | `string`                    | `"/institute-showcase.mp4"`                       | Video media URL                              |
  | `poster`     | `string`                    | `"/images/student/classroom-video-poster.jpg"`    | Video poster thumbnail image                 |
  | `title`      | `string`                    | `"Introduction to Google Ads & Digital..."`       | Lesson title for accessibility               |
  | `onEnded`    | `() => void`                | `undefined`                                       | Optional callback on playback end            |
  | `onProgress` | `(progress: number) => void`| `undefined`                                       | Emits watch ratio (0.0 to 1.0) on playback   |
  | `className`  | `string`                    | `undefined`                                       | Custom outer styling classes                 |
- Example usage:
  ```tsx
  <ClassroomVideoPlayer
    src="/institute-showcase.mp4"
    poster="/images/student/classroom-video-poster.jpg"
    onProgress={(ratio) => handleWatchProgress(ratio)}
  />
  ```
- Used in: `src/features/student/components/StudentClassroomPlayerView.tsx`

### StudentClassroomPlayerView

- Path: `src/features/student/components/StudentClassroomPlayerView.tsx`
- Type: feature
- Purpose: Primary 2-column classroom learning page featuring video player / text instructions / assignment evaluation on the left, sequential lesson unlock mechanism (80% watch threshold), static zero-hover previous button, clean plain-text notes notepad, and reusable course modules accordion playlist on the right.
- LAYOUT SIGNATURE: Top row with `< Back` link and course title breadcrumb; flex classroom layout stacks until xl (`flex-col xl:flex-row`): left media column is `flex-1 min-w-0 w-full` so video + title consume all leftover width; right modules rail is fixed (`xl:w-[340px] 2xl:w-[380px] shrink-0`) and `xl:sticky`. Left houses `ClassroomVideoPlayer` with automatic 80% completion listener, full-width lesson title, auto-completion `Completed` badge, static `< Previous Lesson` button without hover animation, unlock-gated `Next Lesson >` button with `Lock` indicator, and bottom tabs (`Notes`, `Bookmarks`, `Copyright Warning`, `Overview`, `Resources`) with distraction-free textarea and save confirmation. Right houses Course Modules progress + reused `StudentModulesAccordion` in compact single-expansion mode.
- Props / variants:
  | Prop            | Type                              | Default     | Description                             |
  | :-------------- | :-------------------------------- | :---------- | :-------------------------------------- |
  | `data`          | `StudentCourseLearningDetailsDto` | Required    | Course hierarchy with modules and items |
  | `initialItemId` | `string`                          | `undefined` | Optional id of initial lesson to play   |
  | `className`     | `string`                          | `undefined` | Custom outer styling overrides          |
- Example usage:
  ```tsx
  <StudentClassroomPlayerView data={courseData} />
  ```
- Used in: `src/app/[locale]/(dashboard)/student/dashboard/learning/[slug]/page.tsx`, `src/app/[locale]/(dashboard)/student/dashboard/learning/[slug]/watch/page.tsx`

### AssignmentWorkspaceView

- Path: `src/features/student/components/AssignmentWorkspaceView.tsx`
- Type: feature
- Purpose: Comprehensive assignment workspace rendered in place of the video player, supporting both (1) formatted Text Instructions (greeting, assignment overview, requirements checklist, submission guide, and CTA button) and (2) Assignment Evaluation & Marks Card (radial glowing score ring gauge e.g. `0/30`, status headline, `[Recheck]`, `[My Submission >]`, and interactive Examiner Feedback modal).
- LAYOUT SIGNATURE: Top dark header bar (`bg-[#111111] text-white rounded-[14px] px-4 py-3 shadow-sm`) with back navigation button, lesson title (`Text Instructions: {title}` or `{title}`), view toggle icon (`FileText`), and bookmark toggle button (`Bookmark`); dual view modes: (1) Text Instructions surface (`bg-white rounded-[20px] p-5 sm:p-8 border border-neutral-200/80 shadow-xs`) with greeting, expectation callout, criteria checklist (`FileCheck` items), step-by-step submission cards, and `#FD640F` Submit Your Assignment CTA; (2) Evaluation & Marks Card (`bg-[#141211] rounded-[20px] p-8 sm:p-16 text-center text-white relative overflow-hidden border border-neutral-800 shadow-lg`) with center glowing radial score ring (`0/30` or `100/100`), status headline, subtitle, pill action buttons (`Recheck` outline button, `My Submission >` orange/red gradient button), and `View Examiner's Feedback` modal trigger. Includes modal dialogs for Examiner Feedback & Criteria Breakdown and Assignment File Upload & Link Submission.
- Props / variants:
  | Prop             | Type                     | Default     | Description                                     |
  | :--------------- | :----------------------- | :---------- | :---------------------------------------------- |
  | `item`           | `StudentLearningItemDto` | Required    | Active assignment or text instruction item dto  |
  | `onSubmitted`    | `() => void`             | `undefined` | Callback fired on successful submission         |
  | `onNavigateBack` | `() => void`             | `undefined` | Callback fired when clicking top back button    |
  | `className`      | `string`                 | `undefined` | Custom outer styling overrides                  |
- Example usage:
  ```tsx
  <AssignmentWorkspaceView
    item={activeAssignmentItem}
    onSubmitted={() => setIsCompleted(true)}
    onNavigateBack={() => handleBack()}
  />
  ```
- Used in: `src/features/student/components/StudentClassroomPlayerView.tsx`

### StudentQuizView

- Path: `src/features/student/components/StudentQuizView.tsx`
- Type: feature
- Purpose: Interactive quiz evaluation and review interface matching the exact Figma specification and color scheme. Supports answering questions, instant evaluation of correct and incorrect selections, score summary, and retake workflow.
- LAYOUT SIGNATURE: Top `< Back` button (`#3B3B3B`, `font-manrope text-base`). Main surface is a white card (`rounded-[12px] p-6 sm:p-10 lg:p-14 border border-neutral-200/80 shadow-xs flex flex-col gap-12`). Each question has bold number (`font-manrope text-[18px] font-bold`) and title (`font-manrope text-[17px] leading-[25.5px]`), followed by 4 option cards (`rounded-[8px] px-5 py-3.5 bg-white outline -outline-offset-1`):
  - **Selected & Correct**: `outline-1 outline-[#34D399] shadow-xs`, dark number badge (`bg-[#111827] text-white size-8`), text `#111827`, green checkmark circle icon (`#10B981`).
  - **Revealed Correct (Unselected by User)**: `outline-1 outline-[#E5E7EB]`, light number badge (`bg-[#F3F4F6] text-[#374151] size-8`), text `#1F2937`, light green checkmark circle icon (`#34D399`).
  - **Selected & Incorrect**: `outline-1 outline-[#EF4444] shadow-xs`, dark number badge (`bg-[#111827] text-white size-8`), text `#111827`, red cross circle icon (`#EF4444`).
  - **Neutral Unselected**: `outline-1 outline-[#E5E7EB]`, light number badge (`bg-[#F3F4F6] text-[#374151] size-8`), text `#1F2937`.
  Bottom row displays score tracker (`Score: {score} / {total}`) with `Submit Quiz` (`bg-[#FD640F]`) or `Retake Quiz` (`border border-neutral-300 bg-white`).
- Props / variants:
  | Prop        | Type             | Default              | Description                            |
  | :---------- | :--------------- | :------------------- | :------------------------------------- |
  | `quiz`      | `StudentQuizDto` | `MOCK_STUDENT_QUIZ`  | Quiz metadata, questions, and options  |
  | `onBack`    | `() => void`     | `undefined`          | Callback fired when clicking back      |
  | `className` | `string`         | `undefined`          | Custom outer styling overrides         |
- Example usage:
  ```tsx
  <StudentQuizView onBack={() => handleBack()} />
  ```
- Used in: `src/features/student/components/StudentClassroomPlayerView.tsx`, `src/app/[locale]/(dashboard)/student/dashboard/learning/[slug]/quiz/page.tsx`

### StudentResourceCard

- Path: `src/features/student/components/StudentResourceCard.tsx`
- Type: feature
- Purpose: Class resource item card showing format icon (PDF, ZIP, FIG, DOC, XLS), format badge, title, course, module/lesson, file size, uploaded date, and dual View/Download action triggers matching the exact Figma specification.
- LAYOUT SIGNATURE: Card wrapper on white (`min-h-[259px] rounded-[18px] p-[19px] outline outline-1 outline-[#E8E6E2] -outline-offset-1 flex flex-col justify-between hover:shadow-sm`): Top row with 44x44 format graphic icon box (`size-11 rounded-[11px] bg-[#FFE9E8] text-[#E4493D]` for PDF) and format pill badge (`bg-[#F1F1EF] text-[#666666]`); Middle block with title (`font-manrope text-[14px] font-semibold text-[#121212] line-clamp-2`), course tag (`font-plus-jakarta-sans text-[10px] text-[#777777]`), and module/lesson tag; Divider line (`border-t border-[#E8E6E2]`); Metadata row with File Size and Uploaded Date; Bottom actions row — View (`flex-1 h-10 rounded-[10px] outline outline-[#E8E6E2]`) and icon-only Download (`size-10 rounded-[10px] bg-[#FFF4ED] text-[#FD640F] outline outline-[#FD640F]/25`, `aria-label` for accessibility).
- Props / variants:
  | Prop         | Type                              | Default     | Description                                 |
  | :----------- | :-------------------------------- | :---------- | :------------------------------------------ |
  | `resource`   | `StudentResourceDto`              | Required    | Resource metadata, course, and file info    |
  | `onView`     | `(res: StudentResourceDto) => void` | `undefined` | Callback fired when clicking View button    |
  | `onDownload` | `(res: StudentResourceDto) => void` | `undefined` | Callback fired when clicking Download button|
  | `className`  | `string`                          | `undefined` | Custom outer styling overrides              |
- Example usage:
  ```tsx
  <StudentResourceCard resource={resource} onView={(r) => handlePreview(r)} />
  ```
- Used in: `src/features/student/components/StudentResourcesView.tsx`

### StudentResourcesView

- Path: `src/features/student/components/StudentResourcesView.tsx`
- Type: feature
- Purpose: Full student and instructor portal learning resources page with real-time text search, course category dropdown filtering, responsive 4-column resource cards grid, 12-item client-side pagination with common `<Pagination />`, empty state fallback, interactive document preview modal, and optional instructor "Upload Resources" CTA + modal.
- LAYOUT SIGNATURE: Container layout (`w-full flex flex-col gap-6 sm:gap-7`): Top header row (`flex flex-col sm:flex-row sm:items-center sm:justify-between`) with Manrope title (`font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl`), subtitle (`font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm`), and optional right-aligned `#FD640F` `<Button>` (`Upload Resources` when `allowUpload={true}`); Search & filter container (`rounded-[15px] bg-white p-3.5 outline outline-1 outline-[#E8E6E2] -outline-offset-1 flex flex-col sm:flex-row items-stretch sm:items-end gap-3`) with search input and Course select dropdown; Responsive 4-column grid (`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-7 lg:gap-[30px] xl:gap-[34px]`) of `StudentResourceCard`; Bottom centered `<Pagination page={safeCurrentPage} totalPages={totalPages} />` (rendered when total items > 12); Interactive document preview modal, instructor resource upload modal (when `allowUpload={true}`), and notification toasts.
- Props / variants:
  | Prop               | Type                   | Default                   | Description                                  |
  | :----------------- | :--------------------- | :------------------------ | :------------------------------------------- |
  | `initialResources` | `StudentResourceDto[]` | `MOCK_STUDENT_RESOURCES`  | Array of learning resources                  |
  | `allowUpload`      | `boolean`              | `false`                   | Shows Upload Resources button & modal        |
  | `className`        | `string`               | `undefined`               | Custom outer styling overrides               |
- Example usage:
  ```tsx
  <StudentResourcesView allowUpload />
  ```
- Used in: `src/app/[locale]/(dashboard)/student/dashboard/resources/page.tsx`, `src/app/[locale]/(dashboard)/instructor/dashboard/resources/page.tsx`

### StudentCertificateCard

- Path: `src/features/student/components/StudentCertificateCard.tsx`
- Type: feature
- Purpose: Exact 469x489px Figma-designed certificate credential card with dark frame, gold-bordered authentic diploma canvas, recipient and instructor meta, verified status pill, and View/Download actions.
- LAYOUT SIGNATURE: Card shell (`w-full flex flex-col justify-between overflow-hidden rounded-[18px] bg-white shadow-2xs outline outline-1 outline-[#E8E6E2] -outline-offset-1`): Top dark frame (`bg-[#181818] p-3.5 sm:p-[15px]`) holding inner diploma canvas (`radial-gradient` cream surface with `outline-4 outline-[#D7A34B]`, orange ribbon emblem, Serif title, recipient name, course title, signatures, and accreditation seal); Bottom metadata section (`p-4 sm:p-[18px]`) with `#E7F7F0` Verified badge, course name, issued-to string, certificate ID, and action row ("View certificate" orange CTA + outline Download button).
- Props / variants:
  | Prop          | Type                    | Default     | Description                          |
  | :------------ | :---------------------- | :---------- | :----------------------------------- |
  | `certificate` | `StudentCertificateDto` | `required`  | Certificate credential data object   |
  | `onView`      | `(cert) => void`        | `undefined` | Callback invoked when viewing cert   |
  | `onDownload`  | `(cert) => void`        | `undefined` | Callback invoked when downloading    |
  | `className`   | `string`                | `undefined` | Custom outer styling classes         |
- Example usage:
  ```tsx
  <StudentCertificateCard certificate={cert} onView={handleView} />
  ```
- Used in: `src/features/student/components/StudentCertificatesView.tsx`

### StudentCertificatesView

- Path: `src/features/student/components/StudentCertificatesView.tsx`
- Type: feature
- Purpose: Full student portal certificates dashboard page with consistent dashboard header typography, course category dropdown filtering, responsive 3-column certificate cards grid matching Figma, 6-item client-side pagination with common `<Pagination />`, full-screen interactive preview modal, copy ID, and download notifications.
- LAYOUT SIGNATURE: Container layout (`w-full flex flex-col gap-6 sm:gap-7`): Header row with Manrope title (`font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl`) and description (`font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm`); Right-aligned 240px Course dropdown filter (`All Courses`); Responsive 3-column grid (`grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6 xl:gap-[20px]`) of `StudentCertificateCard`; Bottom centered `<Pagination page={currentPage} totalPages={totalPages} />` (rendered when total items > 6); Empty state fallback; Full-screen interactive modal with high-res diploma canvas, ID copy button, and link to official registry.
- Props / variants:
  | Prop                  | Type                      | Default                      | Description                         |
  | :-------------------- | :------------------------ | :--------------------------- | :---------------------------------- |
  | `initialCertificates` | `StudentCertificateDto[]` | `MOCK_STUDENT_CERTIFICATES`  | Initial certificates list           |
  | `className`           | `string`                  | `undefined`                  | Custom outer styling classes        |
- Example usage:
  ```tsx
  <StudentCertificatesView />
  ```
- Used in: `src/app/[locale]/(dashboard)/student/dashboard/certificates/page.tsx`

### StudentCommunityPostCard

- Path: `src/features/student/components/StudentCommunityPostCard.tsx`
- Type: feature
- Purpose: Interactive community post card representing peer and mentor questions, general posts, and official announcements with full in-place editing (post type switcher, content, and image/PDF attachment add/replace/remove), attachment download preview, metrics count, and action triggers.
- LAYOUT SIGNATURE: Container card (`bg-white rounded-[12px] p-3.5 sm:p-5 border border-[#E5E7EB] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-3 sm:gap-3.5`): Top author row with circular avatar pill (`size-9 sm:size-10 rounded-full bg-[#DBEAFE] text-[#1E40AF] font-bold text-sm sm:text-base`), author name (`font-manrope text-sm font-bold text-[#111827]`), optional `(edited)` indicator, uppercase type badge (`QUESTION` in orange `#FFEDD5/#C2410C`, `POST` in light gray `#DDDDDD/#222222`, `UPDATE` in dark `#121212/white`), and own-post Edit (pencil) + Delete (trash) actions with centered delete confirmation modal (`role="dialog"`, backdrop blur) for the post author. In view mode: post body text (`font-plus-jakarta-sans text-xs sm:text-sm text-[#1F2937] leading-[1.625]`); attachment box when present (`bg-[#F9FAFB] rounded-[8px] p-2.5 sm:p-3 border border-[#E5E7EB]`, blue document or violet image icon, title, format/size/page meta, and outline download button). In full edit mode: post type pills switcher (`POST`, `QUESTION` for students), auto-expanding textarea for 100% visible text content, attachment editor with file replace/remove and upload for images or PDFs, and Cancel / Save action buttons. Engagement stats row (`border-b border-[#F3F4F6] pb-2 text-[11px] sm:text-xs text-[#6B7280]`, reactions, comments, shares); Bottom actions row (`Like` with live counter and orange active state, `Comment` navigating to detail view or focusing composer, `Share` with clipboard copy toast).
- Props / variants:
  | Prop             | Type                                                     | Default     | Description                                           |
  | :--------------- | :------------------------------------------------------- | :---------- | :---------------------------------------------------- |
  | `post`           | `StudentCommunityPostDto`                                | required    | Post data model                                       |
  | `isDetailView`   | `boolean`                                                | `false`                        | Whether rendered on dedicated detail page             |
  | `basePath`       | `string`                                                 | `"/student/dashboard/community"`| Base community route path for Share & Comment links   |
  | `onLikeToggle`   | `(postId: string) => void`                               | `undefined`                    | Callback fired when like is toggled                   |
  | `onCommentClick` | `() => void`                                             | `undefined` | Callback fired when comment button is clicked         |
  | `onEdit`         | `(postId: string, data: UpdatedCommunityPostData) => void` | `undefined` | Callback fired on full post edit (type, text, file) |
  | `onDelete`       | `(postId: string) => void`                               | `undefined` | Callback fired when author confirms post delete     |
  | `className`      | `string`                                                 | `undefined` | Custom outer styling overrides                        |
- Example usage:
  ```tsx
  <StudentCommunityPostCard post={post} onEdit={handleEditPost} onDelete={handleDeletePost} />
  ```
- Used in: `src/features/student/components/StudentCommunityView.tsx`, `src/features/student/components/StudentCommunityPostDetailView.tsx`

### CommunityFloatingActions

- Path: `src/features/student/components/CommunityFloatingActions.tsx`
- Type: feature
- Purpose: Floating scroll-to-top button for infinite-scroll community feeds (document/window scroll).
- LAYOUT SIGNATURE: Fixed bottom-right circular button (`fixed bottom-6 right-5 sm:bottom-8 sm:right-8 z-50 size-11 sm:size-12 rounded-full bg-[#121212]/90 border border-white/15 text-white shadow-2xl backdrop-blur-md hover:bg-[#FD640F]`): Lucide `ArrowUp` with hover lift; fades in after window scroll threshold.
- Props / variants:
  | Prop         | Type     | Default     | Description                                      |
  | :----------- | :------- | :---------- | :----------------------------------------------- |
  | `threshold`  | `number` | `200`       | Scroll offset before the button appears          |
  | `className`  | `string` | `undefined` | Custom outer styling overrides                   |
- Example usage:
  ```tsx
  <CommunityFloatingActions />
  ```
- Used in: `src/features/student/components/StudentCommunityView.tsx`

### StudentCommunityView

- Path: `src/features/student/components/StudentCommunityView.tsx`
- Type: feature
- Purpose: Complete interactive community feed view for the Student Portal with standardized typography, category filtering, in-place post/question composer with direct image and PDF attachment upload, mobile-scrollable filter pills, infinite-scroll post list (page size 5 + loading delay), and floating scroll-to-top.
- LAYOUT SIGNATURE: Full-width container (`#community-feed`, `w-full flex flex-col gap-5 sm:gap-6`): Top header row with Manrope title (`font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl`), description (`font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm`), and right-aligned category select dropdown (`min-w-[190px] bg-white rounded-[10px] border border-[#E8E6E2]`); In-place Create Post card without popup modals (`bg-white rounded-[12px] p-4 border border-[#E5E7EB] shadow-xs`, avatar circle, direct text input surface with paperclip file attachment for any image or PDF, attached file preview chip with remove button, "Create Post" button publishing as `POST`, and "Ask a Question" button publishing as `QUESTION`); Horizontal filter pill tabs without scrollbars on mobile (`overflow-x-auto scrollbar-none flex gap-2 pb-1`: `All`, `My Post`, `My Questions`, `Updates`); Vertical stack of `StudentCommunityPostCard` items with IntersectionObserver infinite scroll (loads 5 more after ~850ms spinner); Empty state fallback; end-of-feed caption; `CommunityFloatingActions` scroll-to-top FAB.
- Props / variants:
  | Prop           | Type                        | Default                         | Description                                      |
  | :------------- | :-------------------------- | :------------------------------ | :----------------------------------------------- |
  | `initialPosts` | `StudentCommunityPostDto[]` | `STUDENT_COMMUNITY_POSTS`       | Initial feed posts array                         |
  | `basePath`     | `string`                    | `"/student/dashboard/community"`| Base route path for post detail navigation       |
  | `fallbackRole` | `"student" \| "instructor" \| "admin"` | `"student"`          | Fallback demo user profile when unauthenticated  |
  | `className`    | `string`                    | `undefined`                     | Custom outer styling classes                     |
- Example usage:
  ```tsx
  <StudentCommunityView />
  ```
- Used in: `src/app/[locale]/(dashboard)/student/dashboard/community/page.tsx`, `src/app/[locale]/(dashboard)/instructor/dashboard/community/page.tsx`, `src/app/[locale]/(dashboard)/admin/dashboard/community/page.tsx`

### StudentCommunityPostDetailView

- Path: `src/features/student/components/StudentCommunityPostDetailView.tsx`
- Type: feature
- Purpose: Full post detail and comments discussion thread view opened upon clicking "Comment" or discussion metrics.
- LAYOUT SIGNATURE: Container layout (`w-full flex flex-col gap-4 sm:gap-6`): Top `< Back` link navigating to `/student/dashboard/community`; Full `StudentCommunityPostCard` in detail mode (`isDetailView`); Comments section card (`bg-white rounded-[12px] p-5 sm:p-6 border border-[#E5E7EB] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] flex flex-col gap-6`): Section title (`Comments (N)` in `font-inter font-semibold text-base text-[#111827]`); Comment composer with current user avatar pill (`size-10 bg-[#EFF6FF] text-[#1E3A8A]`), textarea (`min-h-[96px] border border-[#D1D5DB] rounded-[8px] p-3 text-sm font-inter`), and right-aligned orange submit button (`bg-[#FD640F] hover:bg-[#ea580c] text-white font-semibold text-sm rounded-[6px] px-4 py-2`); Chronological comments feed with author avatar circle (`size-10 rounded-full`), speech bubble with rounded corners (`bg-[#F4F5F7] rounded-tr-[16px] rounded-br-[16px] rounded-bl-[16px] p-4`, author name in `font-manrope text-sm font-bold text-[#111827]`, body in `font-plus-jakarta-sans text-sm text-[#1F2937] leading-[1.625]`); Engagement action bar below bubble (time, `Like` toggle with counter, `Reply` toggle, and `View 1 reply` / `Hide replies` blue link); Collapsible nested reply bubbles.
- Props / variants:
  | Prop           | Type                        | Default                         | Description                                     |
  | :------------- | :-------------------------- | :------------------------------ | :---------------------------------------------- |
  | `post`         | `StudentCommunityPostDto`   | required                        | Post data model with comments                   |
  | `basePath`     | `string`                    | `"/student/dashboard/community"`| Back navigation & post link base path           |
  | `fallbackRole` | `"student" \| "instructor" \| "admin"` | `"student"`          | Fallback demo user profile for comment author   |
  | `className`    | `string`                    | `undefined`                     | Custom outer styling overrides                  |
- Example usage:
  ```tsx
  <StudentCommunityPostDetailView post={post} />
  ```
- Used in: `src/app/[locale]/(dashboard)/student/dashboard/community/[id]/page.tsx`, `src/app/[locale]/(dashboard)/instructor/dashboard/community/[id]/page.tsx`, `src/app/[locale]/(dashboard)/admin/dashboard/community/[id]/page.tsx`

### ChatInterface

- Path: `src/components/common/ChatInterface.tsx`
- Type: common
- Purpose: Universal interactive two-pane chat and messaging interface for direct mentor/peer communication and study group discussions with category filtering, search, online status, attachment upload, and responsive mobile pane toggling.
- LAYOUT SIGNATURE: Full-height, full-width two-pane container (`w-full h-full min-h-0 flex-1 bg-white overflow-hidden flex flex-col md:flex-row`). Left sidebar (`w-full md:w-[320px] lg:w-[340px] shrink-0 border-r border-[#E2E8F0] bg-white flex flex-col h-full`): Top controls with category dropdown (`Web Development`, `Digital Marketing`, etc.) and circular plus button whose action depends on the active tab (Messages → new conversation contact picker; Groups → join study-group picker); search bar (`h-[42px] border border-[#E8E6E2] rounded-[11px]`); segmented switcher tabs (`💬 Messages` and `👥 Groups` in `bg-[#F3F4F6] rounded-[12px]`); scrollable conversations list with circular avatars (`size-11`), online green status dots (`#63A92E`), names, timestamps, preview text, unread badges (`#D81B70`), and light blue active highlight (`#EBF5FF`). Right thread pane (`flex-1 flex flex-col bg-[#F8FAFC] h-full`): Header with active contact avatar, name, subtitle/role, online badge, and mobile back button; scrollable message list with incoming white speech bubbles (`bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.06)] rounded-tl-[16px] rounded-tr-[16px] rounded-br-[16px] rounded-bl-[4px]`) and outgoing orange bubbles (`bg-[#FD640F] rounded-tl-[16px] rounded-tr-[16px] rounded-br-[4px] rounded-bl-[16px] text-white`); Bottom composer bar with paperclip attachment button, pill input field (`bg-[#F4F6F9] rounded-full`), and circular send button (`size-[40px] rounded-full`). Plus dialog: bottom sheet on mobile / centered card on desktop with search + directory list filtered by active category and tab.
- Props / variants:
  | Prop              | Type                   | Default             | Description                                    |
  | :---------------- | :--------------------- | :------------------ | :--------------------------------------------- |
  | `className`       | `string`               | `undefined`         | Outer styling overrides                        |
  | `initialCategory` | `ChatCategory`         | `"Web Development"` | Initial active category filter                 |
  | `currentUser`     | `object`               | `{ name: "Sophie" }`| Current active user session details            |
  | `onSendMessage`   | `(id, text) => void`   | `undefined`         | Callback fired on dispatching message          |
- Example usage:
  ```tsx
  <ChatInterface initialCategory="Web Development" />
  ```
- Used in: `src/app/[locale]/(dashboard)/student/dashboard/chat/page.tsx`, `src/app/[locale]/(dashboard)/instructor/dashboard/chat/page.tsx`

### MakAiInterface

- Path: `src/components/common/MakAiInterface.tsx`
- Type: common
- Purpose: Intelligent 24/7 student AI assistant providing contextual academic answers, course progress summaries, upcoming live class schedules, pending module reviews, test results, and certificate eligibility insights from enrolled student ERP data.
- LAYOUT SIGNATURE: Full-height, fully responsive container over `#F7F7F5` (`w-full h-full flex flex-col lg:flex-row gap-4 p-2 sm:p-4 lg:p-6 min-h-0 overflow-hidden bg-[#F7F7F5] relative`). Left drawer (`bg-white flex flex-col justify-between transition-transform duration-300 ease-in-out`): On mobile/tablet (< lg), off-canvas slide-in drawer (`fixed inset-y-0 left-0 z-50 w-[300px] sm:w-[320px] max-w-[85vw] h-full shadow-2xl p-4`) accompanied by full-screen dark backdrop overlay (`fixed inset-0 z-50 bg-black/60 backdrop-blur-xs`); on desktop (lg+), static 270px width card (`lg:static lg:w-[270px] lg:shrink-0 lg:rounded-[16px] lg:border lg:border-[#E8EBF1] lg:shadow-2xs lg:p-3.5 lg:h-full lg:min-h-0`). Drawer includes top close header on mobile, "New chat" button (`h-10 bg-[#FD640F] rounded-[12px] text-white font-semibold flex items-center justify-center gap-2`), "Search conversations" input (`h-[35px] bg-[#E2E2E1] rounded-[8px] flex items-center gap-2`), scrollable conversation history list with active highlight (`bg-[#FD640F]/10 text-[#FD640F] font-semibold`) and delete action, and bottom retention info card (`border-t border-[#E8EBF1] pt-3 flex items-start gap-2`) with info icon and privacy notice. Right main canvas card (`flex-1 bg-white rounded-[16px] border border-[#E8EBF1] shadow-2xs p-3.5 sm:p-5 lg:p-6 flex flex-col justify-between h-full min-h-0 min-w-0 overflow-hidden`): Mobile sub-header bar on < lg with "Recent chats" drawer opener and "New chat" button; centered empty/welcome state with official MakTech logo (`62x65`), Manrope H2 headline ("Ask about your ERP data"), subtitle disclaimer, and 4-row prompt suggestion chips (`bg-[#171922] text-[#CFD3DC] border border-[#252834] rounded-[14px] sm:rounded-full text-[12.5px] hover:bg-[#252834]`) with responsive wrapping on mobile; active message thread with user bubbles (`bg-[#FD640F] text-white rounded-[16px] rounded-tr-[4px]`) and Mak AI assistant responses with Sparkles avatar; bottom query composer card (`bg-[#F7F7F5] border border-[#E8E6E2] rounded-[12px] p-3 sm:p-3.5`) with multiline input, daily prompt counter ("10 prompts left today"), and orange send button (`bg-[#FD640F] rounded-[8px]`).
- Props / variants:
  | Prop                  | Type     | Default     | Description                          |
  | :-------------------- | :------- | :---------- | :----------------------------------- |
  | `className`           | `string` | `undefined` | Outer styling overrides              |
  | `initialPromptsCount` | `number` | `10`        | Daily prompt counter initialization  |
- Example usage:
  ```tsx
  <MakAiInterface />
  ```
- Used in: `src/app/[locale]/(dashboard)/student/dashboard/ai/page.tsx`

### StatsSection

- Path: `src/components/common/StatsSection.tsx`
- Type: common
- Purpose: Impact statistics showcase placed below hero sections on homepage and about page.
- LAYOUT SIGNATURE: Full-width background (`bg-[#FAF8F5]`), centered section header stack (`mx-auto max-w-3xl text-center`: 2-line Manrope H2 with brand-orange accents on “Skills” / “Work”, then Plus Jakarta Sans subtitle), bottom row with responsive grid (`grid-cols-2` mobile/tablet, `lg:grid-cols-4` desktop) displaying `StatCard` items with alternating downward stagger on even items (`lg:translate-y-8`).
- Props / variants:
  | Prop          | Type            | Default              | Description                  |
  | :------------ | :-------------- | :------------------- | :--------------------------- |
  | `heading`     | `string`        | `undefined`          | Optional heading override    |
  | `description` | `string`        | `undefined`          | Optional desc override       |
  | `className`   | `string`        | `undefined`          | Custom outer styling classes |
  | `items`       | `StatItemDto[]` | `DEFAULT_STATS_ITEMS`| Optional custom stats items  |
- Slots / composition: Section, Container, StatCard.
- Example usage:
  ```tsx
  <StatsSection />
  ```
- Used in: `src/app/[locale]/(marketing)/page.tsx`, `src/features/about/components/AboutView.tsx`

### StatCard

- Path: `src/components/common/StatCard.tsx`
- Type: common
- Type: feature
- Purpose: Atomic impact stat card primitive matching exact Figma vector geometry.
- LAYOUT SIGNATURE: Outer wrapper with `group h-full [perspective:1400px]`; dual-face flip card (`preserve-3d`, `group-hover/focus-within:rotateY(180deg)`, 700ms). Front: peach chamfer fill (`#FD640F1A`), topic icon badge (`#FBD8BE`/`#FD640F` — `MonitorPlay` live, `MessageCircle` mentor, `Briefcase` career, `Code2` projects), bold value + label (`#FD640F`), description block right-justified in card (`#E85402`: single paragraph, or `•`-split stacked list with leading dots + LTR text). Back: solid brand orange chamfer (`#FD640F`), matching white icon badge, hover title + 3 proof-point checklist (`CheckCircle2`) with outcome copy from i18n `hoverTitle` / `hoverPoints`.
- Props / variants:
  | Prop        | Type          | Default     | Description                            |
  | :---------- | :------------ | :---------- | :------------------------------------- |
  | `item`      | `StatItemDto` | required    | Stat item data (id, values, i18n keys) |
  | `stagger`   | `boolean`     | `false`     | Alternating vertical offset on desktop |
  | `className` | `string`      | `undefined` | Custom outer styling overrides         |
- Slots / composition: SVG dual-chamfer background, topic Lucide icon by `itemKey`, stat text elements.
- Example usage:
  ```tsx
  <StatCard item={stat} stagger={true} />
  ```
- Used in: `src/features/home/components/StatsSection.tsx`

### LiveCoursesFeaturesSection

- Path: `src/features/home/components/LiveCoursesFeaturesSection.tsx`
- Type: feature
- Purpose: Value proposition section showcasing 6 core benefits of live courses on `#F3F0EC` surface.
- LAYOUT SIGNATURE: Full-width surface (`bg-[#F3F0EC]`), vertical padding 80px (`py-20`), left-aligned header (Plus Jakarta Sans uppercase brand-action eyebrow, Manrope 40px dual-tone title with `#121212` and brand-action accent), followed by a 3-column responsive grid (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-12`) containing 6 feature items (soft-stroke brand-action icons `strokeWidth={1.5}`, Plus Jakarta Sans 18px medium title `#121212`, and 14px description `#2F2F2F`).
- Props / variants:
  | Prop        | Type     | Default                   | Description                    |
  | :---------- | :------- | :------------------------ | :----------------------------- |
  | `id`        | `string` | `"live-features-section"` | Section HTML id attribute      |
  | `className` | `string` | `undefined`               | Custom outer styling overrides |
- Slots / composition: Section, Container, Lucide Icons (`MonitorPlay`, `MessageCircle`, `Code2`, `CirclePlay`, `Briefcase`, `BookOpen`).
- Example usage:
  ```tsx
  <LiveCoursesFeaturesSection />
  ```
- Used in: `src/app/[locale]/(marketing)/page.tsx`

### SingleVideoSection

- Path: `src/components/common/SingleVideoSection.tsx`
- Type: common
- Purpose: Universal full-width containerized single video showcase section matching Figma specification.
- LAYOUT SIGNATURE: Container on light background (`bg-[#FAF8F5]`), responsive vertical spacing, centered `SingleVideoPlayer` with rounded corners (`rounded-[16px] sm:rounded-[20px] lg:rounded-[24px]`); mobile/tablet full-width aspect box; lg+ height capped to upper viewport with width derived from aspect ratio.
- Props / variants:
  | Prop               | Type                                       | Default                     | Description                         |
  | :----------------- | :----------------------------------------- | :-------------------------- | :---------------------------------- |
  | `id`               | `string`                                   | `"video-showcase-section"`  | HTML element ID                     |
  | `videoSrc`         | `string`                                   | `"/institute-showcase.mp4"` | Video source path or URL            |
  | `posterSrc`        | `string`                                   | `"/video-poster.jpg"`       | Static preview poster image         |
  | `aspectRatio`      | `"16/9" \| "2/1" \| "21/9" \| "auto"`      | `"2/1"`                     | Player aspect ratio                 |
  | `paddingTop`       | `"none" \| "sm" \| "md" \| "lg" \| string` | `"lg"`                      | Top vertical padding                |
  | `paddingBottom`    | `"none" \| "sm" \| "md" \| "lg" \| string` | `"lg"`                      | Bottom vertical padding             |
  | `sectionClassName` | `string`                                   | `undefined`                 | Custom section wrapper styles       |
  | `className`        | `string`                                   | `undefined`                 | Custom video player container class |
- Slots / composition: Section, Container, SingleVideoPlayer.
- Example usage:
  ```tsx
  <SingleVideoSection
    id="video-showcase"
    videoSrc="/institute-showcase.mp4"
    posterSrc="/video-poster.jpg"
  />
  ```
- Used in: `src/app/[locale]/(marketing)/page.tsx`

### SingleVideoPlayer

- Path: `src/components/common/SingleVideoPlayer.tsx`
- Type: common
- Purpose: Interactive client component for responsive HTML5 video playback rendering video directly in paused state with native controls.
- LAYOUT SIGNATURE: Centered container with rounded corners (`rounded-[16px] sm:rounded-[20px] lg:rounded-[24px]`), direct video at first frame (`#t=0.001`), native controls, `size-full object-cover`; viewport-fit max-height on lg/xl/2xl with matching `w-[min(100%,calc(max-height*ratio))]` so the player stays in the upper screen.
- Props / variants:
  | Prop          | Type                                  | Default                     | Description                   |
  | :------------ | :------------------------------------ | :-------------------------- | :---------------------------- |
  | `videoSrc`    | `string`                              | `"/institute-showcase.mp4"` | Video source path or URL      |
  | `posterSrc`   | `string`                              | `undefined`                 | Optional preview poster image |
  | `autoPlay`    | `boolean`                             | `false`                     | Autoplay on mount             |
  | `loop`        | `boolean`                             | `false`                     | Loop playback                 |
  | `muted`       | `boolean`                             | `false`                     | Mute audio                    |
  | `controls`    | `boolean`                             | `true`                      | Native controls visible       |
  | `aspectRatio` | `"16/9" \| "2/1" \| "21/9" \| "auto"` | `"2/1"`                     | Responsive aspect ratio class |
  | `className`   | `string`                              | `undefined`                 | Custom styling overrides      |
- Slots / composition: HTML5 `<video>`, native controls.
- Example usage:
  ```tsx
  <SingleVideoPlayer videoSrc="/institute-showcase.mp4" />
  ```
- Used in: `src/components/common/SingleVideoSection.tsx`

### StudentPortalSection

- Path: `src/features/home/components/StudentPortalSection.tsx`
- Type: feature
- Purpose: LMS Student Portal showcase section highlighting all-in-one learning dashboard capabilities.
- LAYOUT SIGNATURE: Full-width dark surface (`#020617`), ambient radial glow orbs (top-left orange `#f97316/40`, bottom-right amber `#f59e0b/10`), 2-column responsive grid (`grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8`) with left column content (Plus Jakarta Sans 12px `#FF5722` uppercase eyebrow, Manrope 40px bold white heading, Plus Jakarta Sans 16px `#DBDFE4` description, 3-bullet list with `#f97316/20` circular checkmark icons and `#E2E8F0` text) and right column tablet mockup image displaying the LMS dashboard.
- Props / variants:
  | Prop        | Type     | Default                    | Description                    |
  | :---------- | :------- | :------------------------- | :----------------------------- |
  | `id`        | `string` | `"student-portal-section"` | Section HTML element ID        |
  | `className` | `string` | `undefined`                | Custom outer styling overrides |
- Slots / composition: Section, Container, Lucide `Check`, Next.js Image.
- Example usage:
  ```tsx
  <StudentPortalSection />
  ```
- Used in: `src/app/[locale]/(marketing)/page.tsx`

### PartnershipSection

- Path: `src/features/home/components/PartnershipSection.tsx`
- Type: feature
- Purpose: Partnership / clients trust section showing partner organization names in a responsive tile grid (placeholder names until real logos arrive).
- LAYOUT SIGNATURE: Full-width cream surface (`bg-brand-live-features-bg` / `#F3F0EC`), centered 3-tier header (Plus Jakarta Sans uppercase `text-brand-action` eyebrow, Manrope bold `text-brand-hero-dark` title, Plus Jakarta Sans `text-brand-hero-text` description), then 2/3/4-column grid of white bordered partner name tiles (`rounded-[12px] sm:rounded-[14px] border-brand-border-subtle bg-brand-white`, Manrope semibold muted names).
- Props / variants:
  | Prop        | Type           | Default               | Description                    |
  | :---------- | :------------- | :-------------------- | :----------------------------- |
  | `id`        | `string`       | `"partnership-section"` | Section HTML element ID      |
  | `partners`  | `PartnerDto[]` | `MOCK_PARTNERS`       | Partner name list              |
  | `className` | `string`       | `undefined`           | Custom outer styling overrides |
- Slots / composition: Section, Container, partner name tiles.
- Example usage:
  ```tsx
  <PartnershipSection />
  ```
- Used in: `src/app/[locale]/(marketing)/page.tsx`

### TestimonialsSection

- Path: `src/features/home/components/TestimonialsSection.tsx`
- Type: feature
- Purpose: Social proof testimonials showcase as a horizontal scroll carousel on dark luxury `#0F0E13` background.
- LAYOUT SIGNATURE: Full-width dark surface (`#0F0E13`), 80px vertical padding, ambient orange radial glow orbs (`#f97316/40`, 151.75px blur), centered 2-tier header (Plus Jakarta Sans 20px `#D8D8D8` tracking 2.4px uppercase eyebrow, Manrope 40px semibold white title), horizontal carousel track (1/2/3 cards visible on mobile/tablet/desktop) of `TestimonialCard` with 8s one-card GSAP autoplay (`power2.inOut`, ~1.35s; loops; pauses on hover/focus), prev/next circular controls, and progress dots.
- Props / variants:
  | Prop           | Type               | Default                  | Description                    |
  | :------------- | :----------------- | :----------------------- | :----------------------------- |
  | `id`           | `string`           | `"testimonials-section"` | Section HTML element ID        |
  | `testimonials` | `TestimonialDto[]` | `MOCK_TESTIMONIALS`      | Custom testimonials data list  |
  | `className`    | `string`           | `undefined`              | Custom outer styling overrides |
- Slots / composition: Section, Container, TestimonialCard, carousel controls.
- Example usage:
  ```tsx
  <TestimonialsSection />
  ```
- Used in: `src/app/[locale]/(marketing)/page.tsx`

### TestimonialCard

- Path: `src/features/home/components/TestimonialCard.tsx`
- Type: feature
- Purpose: Atomic testimonial review card matching exact Figma vector styling.
- LAYOUT SIGNATURE: Dark gray background (`#2A2A2A`), 20px rounded corners (`rounded-[20px]`), 20px padding (`p-5`), `#D8D8D8` 16px quote text, bottom row with 50x50 circular user avatar, `#D8D8D8` author name, white font-medium role.
- Props / variants:
  | Prop          | Type             | Default     | Description                 |
  | :------------ | :--------------- | :---------- | :-------------------------- |
  | `testimonial` | `TestimonialDto` | required    | Testimonial review data dto |
  | `className`   | `string`         | `undefined` | Custom outer styling class  |
- Slots / composition: Next.js Image avatar, typography spans.
- Example usage:
  ```tsx
  <TestimonialCard testimonial={item} />
  ```
- Used in: `src/features/home/components/TestimonialsSection.tsx`

### CoursesFilterSidebar

- Path: `src/features/courses/components/CoursesFilterSidebar.tsx`
- Type: feature
- Purpose: Left sidebar filter panel and catalog shell for the Courses catalog page supporting Course Type and Course Category selection.
- LAYOUT SIGNATURE: 2-column catalog wrapper (`flex flex-col lg:flex-row lg:items-start lg:gap-10 xl:gap-12`): Left side is a fixed-width sticky vertical sidebar (`w-64 xl:w-72 sticky top-32 self-start`) on desktop composed of 2 separate rounded cards (`bg-[#F2F0ED] rounded-[16px] p-5 sm:p-6 gap-4`): Card 1 (Course Type: All Type, Online Course, Offline Course, Recorded Course, Free Course) and Card 2 (Course Category: All Category, Digital Marketing, Web Development, Mobile App Development, Networking & IT Support, AI & Data Science, AI & Automation, Graphics Design, Cyber Security) with Figma custom branded radio buttons (active: 20px circle with 2px orange `#FD640F` border and solid orange dot; inactive: 20px circle with crisp 2px dark `#151515` border). On mobile and tablet (<1024px), features a header-aligned filter trigger button on the right side of the page title and count, sliding out a smooth 300ms animated off-canvas drawer with backdrop fade, body scroll locking, and Escape key listener.
- Props / variants:
  | Prop                 | Type              | Default     | Description                                           |
  | :------------------- | :---------------- | :---------- | :---------------------------------------------------- |
  | `currentType`        | `string`          | `"all"`     | Currently selected course type filter                 |
  | `currentCategory`    | `string`          | `"all"`     | Currently selected category filter                    |
  | `title`              | `string`          | `undefined` | Catalog heading title (e.g. "All courses")            |
  | `availableCountText` | `string`          | `undefined` | Dynamic courses count subtitle (e.g. "33 Courses...") |
  | `children`           | `React.ReactNode` | `undefined` | Catalog body: product grid and pagination             |
  | `className`          | `string`          | `undefined` | Custom outer styling overrides                        |
- Slots / composition: Radio buttons, responsive header trigger, smooth slide-in drawer modal, reset filter action.
- Example usage:
  ```tsx
  <CoursesFilterSidebar
    currentType="online"
    currentCategory="web-development"
    title="All courses"
    availableCountText="33 Courses Available"
  >
    <ProductGrid />
  </CoursesFilterSidebar>
  ```
- Used in: `src/app/[locale]/(marketing)/courses/page.tsx`

### CourseDetailsHero

- Path: `src/features/courses/components/CourseDetailsHero.tsx`
- Type: feature
- Purpose: Primary hero banner for the Course Details page matching Figma specification.
- LAYOUT SIGNATURE: 2-column layout (`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12`): Left Column (Col 7: pill badges for Live/Online, 5-star rating `4.9 (312)`, Manrope 40px bold title, Plus Jakarta Sans description, pricing row with ৳ currency and green promo pill `Ismail`, 4-item icon highlights row for classes/modules/certificate/projects, 3-column batch schedule card, and dual CTAs: orange "Get Admitted To The Batch ->" and black "Add to cart ->"); Right Column (Col 5: dark frame video preview card with course poster, central circular orange play button, and bottom feature pills).
- Props / variants:
  | Prop                     | Type               | Default     | Description                                      |
  | :----------------------- | :----------------- | :---------- | :----------------------------------------------- |
  | `course`                 | `CourseDetailsDto` | required    | Detailed course data object                      |
  | `showEnrollmentActions`  | `boolean`          | `true`      | Hide Get Admitted / Add to cart when `false`     |
  | `batchLabel`             | `string`           | `undefined` | Optional batch pill next to Live/Online badges   |
  | `className`              | `string`           | `undefined` | Custom outer styling overrides                   |
- Slots / composition: Badges, Typography, Video player preview, Buttons.
- Example usage:
  ```tsx
  <CourseDetailsHero course={course} />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/[...slug]/page.tsx`

### CourseStickyCard

- Path: `src/features/courses/components/CourseStickyCard.tsx`
- Type: feature
- Purpose: Sticky sidebar card for course pricing, feature checklist, and enrollment actions.
- LAYOUT SIGNATURE: Card with `rounded-[16px] bg-[#FAF8F5] border border-neutral-200/90 p-5 sm:p-6 sticky top-24 self-start`: Top 16:9 banner image, bold price with strikethrough regular price, green promo discount badge, 2-column feature checklist with checkmarks `✓`, and dual full-width action buttons (Orange "Get Admitted To The Batch ->" and Black "Add to cart ->").
- Props / variants:
  | Prop        | Type               | Default     | Description                   |
  | :---------- | :----------------- | :---------- | :---------------------------- |
  | `course`    | `CourseDetailsDto` | required    | Detailed course data object   |
  | `className` | `string`           | `undefined` | Custom outer styling overrides |
- Slots / composition: Course image, Price display, Checklist items, Dual CTA buttons.
- Example usage:
  ```tsx
  <CourseStickyCard course={course} />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/[...slug]/page.tsx`

### CourseModulesAccordion

- Path: `src/features/courses/components/CourseModulesAccordion.tsx`
- Type: feature
- Purpose: Interactive curriculum modules accordion matching Figma specification.
- LAYOUT SIGNATURE: Header with 2-tier title ("6 Modules, 32 Classes", "11 Projects, 23 resources") followed by a vertical stack of module cards (`rounded-[14px] bg-[#F2F0ED] p-4 sm:p-5`) featuring black rounded number badge (`size-10 rounded-[8px] bg-neutral-900 text-white font-bold`), module title, class/project/resource stats, and chevron indicator opening an expandable topic checklist.
- Props / variants:
  | Prop            | Type                 | Default     | Description                     |
  | :-------------- | :------------------- | :---------- | :------------------------------ |
  | `modules`       | `CourseModuleDto[]`  | mock list   | Array of curriculum module data |
  | `totalModules`  | `string \| number`   | `6`         | Total modules count label       |
  | `totalClasses`  | `string \| number`   | `32`        | Total classes count label       |
  | `totalProjects` | `string \| number`   | `11`        | Total projects count label      |
  | `totalResources`| `string \| number`   | `23`        | Total resources count label     |
  | `className`     | `string`             | `undefined` | Custom outer styling overrides  |
- Slots / composition: Accordion items, topic list.
- Example usage:
  ```tsx
  <CourseModulesAccordion modules={course.modules} />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/[...slug]/page.tsx`

### CourseToolsSection

- Path: `src/features/courses/components/CourseToolsSection.tsx`
- Type: feature
- Purpose: Tools and software learned showcase matching Figma specification.
- LAYOUT SIGNATURE: Heading ("What Tools You Will Learn") followed by a flex row of tool cards (`h-14 sm:h-16 rounded-[12px] bg-[#F2F0ED] px-5 py-3`) displaying brand icon badges and bold typography (Meta, Google Ads, ChatGPT, Google Analytics, OpenAI).
- Props / variants:
  | Prop        | Type     | Default     | Description                   |
  | :---------- | :------- | :---------- | :---------------------------- |
  | `className` | `string` | `undefined` | Custom outer styling overrides |
- Slots / composition: Tool cards.
- Example usage:
  ```tsx
  <CourseToolsSection />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/[...slug]/page.tsx`

### CourseInstructorCard

- Path: `src/features/courses/components/CourseInstructorCard.tsx`
- Type: feature
- Purpose: Instructor profile showcase card matching Figma specification; carousel when multiple instructors.
- LAYOUT SIGNATURE: Heading ("Instructor") followed by optional L/R circular chevron buttons flanking a responsive card (`rounded-[16px] bg-[#F2F0ED] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8`): Left text area with instructor name + bio; Right square image frame (`size-36 sm:size-44 rounded-[12px] overflow-hidden`). Arrows render only when `instructors.length > 1`.
- Props / variants:
  | Prop          | Type                    | Default     | Description                                      |
  | :------------ | :---------------------- | :---------- | :----------------------------------------------- |
  | `instructor`  | `CourseInstructorDto`   | mock        | Single instructor (legacy / fallback)            |
  | `instructors` | `CourseInstructorDto[]` | `undefined` | Multiple instructors; enables prev/next arrows   |
  | `className`   | `string`                | `undefined` | Custom outer styling overrides                   |
- Slots / composition: Instructor details, Image asset, prev/next controls.
- Example usage:
  ```tsx
  <CourseInstructorCard instructor={course.instructor} instructors={course.instructors} />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/[...slug]/page.tsx`, `src/features/admin/components/AdminCourseDetailsView.tsx`

### CourseCertificateSection

- Path: `src/features/courses/components/CourseCertificateSection.tsx`
- Type: feature
- Purpose: Course certificate preview section matching Figma specification.
- LAYOUT SIGNATURE: Header ("Certificate", "After Completing This Course You Will Get A Certificate") followed by a framed container (`rounded-[16px] bg-[#EAE7E1] p-3 sm:p-5 max-w-[620px] aspect-[16/10]`) displaying an official verification certificate graphic with gold foil seal.
- Props / variants:
  | Prop               | Type     | Default                         | Description                   |
  | :----------------- | :------- | :------------------------------ | :---------------------------- |
  | `certificateImage` | `string` | `"/courses/course-certificate.jpg"` | Certificate image asset path  |
  | `className`        | `string` | `undefined`                     | Custom outer styling overrides |
- Slots / composition: Next.js Image certificate asset.
- Example usage:
  ```tsx
  <CourseCertificateSection />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/[...slug]/page.tsx`

### CourseReviewsSection

- Path: `src/features/courses/components/CourseReviewsSection.tsx`
- Type: feature
- Purpose: Student testimonials and review carousel matching Figma specification.
- LAYOUT SIGNATURE: Header ("WHAT OUR LEARNER SAY", subtitle description) followed by 2-column review cards (`rounded-[14px] border border-neutral-200/80 bg-white p-5 sm:p-6 shadow-xs`) with 5 golden stars (`★★★★★`), testimonial quote, and author name/role; bottom row features circular slider navigation controls (`←` and `→`).
- Props / variants:
  | Prop        | Type                | Default     | Description                   |
  | :---------- | :------------------ | :---------- | :---------------------------- |
  | `reviews`   | `CourseReviewDto[]` | mock        | List of student reviews       |
  | `className` | `string`            | `undefined` | Custom outer styling overrides |
- Slots / composition: Star ratings, quote text, author metadata, slider buttons.
- Example usage:
  ```tsx
  <CourseReviewsSection />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/[...slug]/page.tsx`


### CoursesPagination

- Path: `src/features/courses/components/CoursesPagination.tsx`
- Type: feature
- Purpose: Accessible course catalog pagination bar matching Figma specification (`« < 1 2 3 ... 10 > »`).
- LAYOUT SIGNATURE: Centered horizontal flex row (`flex items-center justify-center gap-1.5 sm:gap-2`) where every element is an individual `rounded-[8px]` box (`size-8 sm:size-9`): double left chevron (`«`), single left chevron (`<`), inactive page boxes (`bg-white border border-neutral-200/90 text-neutral-800`), ellipsis box (`...` in `bg-white border border-neutral-200/90 text-neutral-700`), active page box (`bg-brand-action text-white font-bold shadow-xs`), single right chevron (`>`), and double right chevron (`»`). Preserves URL filter search params (`type`, `category`).
- Props / variants:
  | Prop              | Type     | Default   | Description                          |
  | :---------------- | :------- | :-------- | :----------------------------------- |
  | `page`            | `number` | required  | Current active page number           |
  | `totalPages`      | `number` | required  | Total number of available pages      |
  | `currentType`     | `string` | `undefined` | Active course type filter to preserve |
  | `currentCategory` | `string` | `undefined` | Active category filter to preserve   |
  | `className`       | `string` | `undefined` | Custom outer styling overrides       |
- Slots / composition: Link buttons with Chevron icons and page numbers.
- Example usage:
  ```tsx
  <CoursesPagination page={2} totalPages={15} />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/page.tsx`

### CourseDetailsHero

- Path: `src/features/courses/components/CourseDetailsHero.tsx`
- Type: feature
- Purpose: Primary hero banner for the Course Details page matching Figma specification.
- LAYOUT SIGNATURE: 2-column layout (`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12`): Left Column (Col 7: pill badges for Live/Online, 5-star rating `4.9 (312)`, Manrope 40px bold title, Plus Jakarta Sans description, pricing row with ৳ currency and green promo pill `Ismail`, 4-item icon highlights row for classes/modules/certificate/projects, 3-column batch schedule card, and dual CTAs: orange "Get Admitted To The Batch ->" and black "Add to cart ->"); Right Column (Col 5: dark frame video preview card with course poster, central circular orange play button, and bottom feature pills).
- Props / variants:
  | Prop                     | Type               | Default     | Description                                      |
  | :----------------------- | :----------------- | :---------- | :----------------------------------------------- |
  | `course`                 | `CourseDetailsDto` | required    | Detailed course data object                      |
  | `showEnrollmentActions`  | `boolean`          | `true`      | Hide Get Admitted / Add to cart when `false`     |
  | `batchLabel`             | `string`           | `undefined` | Optional batch pill next to Live/Online badges   |
  | `className`              | `string`           | `undefined` | Custom outer styling overrides                   |
- Slots / composition: Badges, Typography, Video player preview, Buttons.
- Example usage:
  ```tsx
  <CourseDetailsHero course={course} />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/[...slug]/page.tsx`

### CourseStickyCard

- Path: `src/features/courses/components/CourseStickyCard.tsx`
- Type: feature
- Purpose: Sticky sidebar card for course pricing, feature checklist, and enrollment actions.
- LAYOUT SIGNATURE: Card with `rounded-[16px] bg-[#FAF8F5] border border-neutral-200/90 p-5 sm:p-6 sticky top-24 self-start`: Top 16:9 banner image, bold price with strikethrough regular price, green promo discount badge, 2-column feature checklist with checkmarks `✓`, and dual full-width action buttons (Orange "Get Admitted To The Batch ->" and Black "Add to cart ->").
- Props / variants:
  | Prop        | Type               | Default     | Description                   |
  | :---------- | :----------------- | :---------- | :---------------------------- |
  | `course`    | `CourseDetailsDto` | required    | Detailed course data object   |
  | `className` | `string`           | `undefined` | Custom outer styling overrides |
- Slots / composition: Course image, Price display, Checklist items, Dual CTA buttons.
- Example usage:
  ```tsx
  <CourseStickyCard course={course} />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/[...slug]/page.tsx`

### CourseModulesAccordion

- Path: `src/features/courses/components/CourseModulesAccordion.tsx`
- Type: feature
- Purpose: Interactive curriculum modules accordion matching Figma specification.
- LAYOUT SIGNATURE: Header with 2-tier title ("6 Modules, 32 Classes", "11 Projects, 23 resources") followed by a vertical stack of module cards (`rounded-[14px] bg-[#F2F0ED] p-4 sm:p-5`) featuring black rounded number badge (`size-10 rounded-[8px] bg-neutral-900 text-white font-bold`), module title, class/project/resource stats, and chevron indicator opening an expandable topic checklist.
- Props / variants:
  | Prop            | Type                 | Default     | Description                     |
  | :-------------- | :------------------- | :---------- | :------------------------------ |
  | `modules`       | `CourseModuleDto[]`  | mock list   | Array of curriculum module data |
  | `totalModules`  | `string \| number`   | `6`         | Total modules count label       |
  | `totalClasses`  | `string \| number`   | `32`        | Total classes count label       |
  | `totalProjects` | `string \| number`   | `11`        | Total projects count label      |
  | `totalResources`| `string \| number`   | `23`        | Total resources count label     |
  | `className`     | `string`             | `undefined` | Custom outer styling overrides  |
- Slots / composition: Accordion items, topic list.
- Example usage:
  ```tsx
  <CourseModulesAccordion modules={course.modules} />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/[...slug]/page.tsx`

### CourseToolsSection

- Path: `src/features/courses/components/CourseToolsSection.tsx`
- Type: feature
- Purpose: Tools and software learned showcase matching Figma specification.
- LAYOUT SIGNATURE: Heading ("What Tools You Will Learn") followed by a flex row of tool cards (`h-14 sm:h-16 rounded-[12px] bg-[#F2F0ED] px-5 py-3`) displaying brand icon badges and bold typography (Meta, Google Ads, ChatGPT, Google Analytics, OpenAI).
- Props / variants:
  | Prop        | Type     | Default     | Description                   |
  | :---------- | :------- | :---------- | :---------------------------- |
  | `className` | `string` | `undefined` | Custom outer styling overrides |
- Slots / composition: Tool cards.
- Example usage:
  ```tsx
  <CourseToolsSection />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/[...slug]/page.tsx`

### CourseInstructorCard

- Path: `src/features/courses/components/CourseInstructorCard.tsx`
- Type: feature
- Purpose: Instructor profile showcase card matching Figma specification; carousel when multiple instructors.
- LAYOUT SIGNATURE: Heading ("Instructor") followed by optional L/R circular chevron buttons flanking a responsive card (`rounded-[16px] bg-[#F2F0ED] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8`): Left text area with instructor name + bio; Right square image frame (`size-36 sm:size-44 rounded-[12px] overflow-hidden`). Arrows render only when `instructors.length > 1`.
- Props / variants:
  | Prop          | Type                    | Default     | Description                                      |
  | :------------ | :---------------------- | :---------- | :----------------------------------------------- |
  | `instructor`  | `CourseInstructorDto`   | mock        | Single instructor (legacy / fallback)            |
  | `instructors` | `CourseInstructorDto[]` | `undefined` | Multiple instructors; enables prev/next arrows   |
  | `className`   | `string`                | `undefined` | Custom outer styling overrides                   |
- Slots / composition: Instructor details, Image asset, prev/next controls.
- Example usage:
  ```tsx
  <CourseInstructorCard instructor={course.instructor} instructors={course.instructors} />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/[...slug]/page.tsx`, `src/features/admin/components/AdminCourseDetailsView.tsx`

### CourseCertificateSection

- Path: `src/features/courses/components/CourseCertificateSection.tsx`
- Type: feature
- Purpose: Course certificate preview section matching Figma specification.
- LAYOUT SIGNATURE: Header ("Certificate", "After Completing This Course You Will Get A Certificate") followed by a framed container (`rounded-[16px] bg-[#EAE7E1] p-3 sm:p-5 max-w-[620px] aspect-[16/10]`) displaying an official verification certificate graphic with gold foil seal.
- Props / variants:
  | Prop               | Type     | Default                         | Description                   |
  | :----------------- | :------- | :------------------------------ | :---------------------------- |
  | `certificateImage` | `string` | `"/courses/course-certificate.jpg"` | Certificate image asset path  |
  | `className`        | `string` | `undefined`                     | Custom outer styling overrides |
- Slots / composition: Next.js Image certificate asset.
- Example usage:
  ```tsx
  <CourseCertificateSection />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/[...slug]/page.tsx`

### CourseReviewsSection

- Path: `src/features/courses/components/CourseReviewsSection.tsx`
- Type: feature
- Purpose: Student testimonials and review carousel matching Figma specification.
- LAYOUT SIGNATURE: Header ("WHAT OUR LEARNER SAY", subtitle description) followed by 2-column review cards (`rounded-[14px] border border-neutral-200/80 bg-white p-5 sm:p-6 shadow-xs`) with 5 golden stars (`★★★★★`), testimonial quote, and author name/role; bottom row features circular slider navigation controls (`←` and `→`).
- Props / variants:
  | Prop        | Type                | Default     | Description                   |
  | :---------- | :------------------ | :---------- | :---------------------------- |
  | `reviews`   | `CourseReviewDto[]` | mock        | List of student reviews       |
  | `className` | `string`            | `undefined` | Custom outer styling overrides |
- Slots / composition: Star ratings, quote text, author metadata, slider buttons.
- Example usage:
  ```tsx
  <CourseReviewsSection />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/[...slug]/page.tsx`



### StoreFilterSidebar

- Path: `src/features/products/components/StoreFilterSidebar.tsx`
- Type: feature
- Purpose: Left sidebar filter panel and catalog shell for the E-Book Store page supporting search, price range, and category checklist filters.
- LAYOUT SIGNATURE: 2-column catalog wrapper (`flex flex-col lg:flex-row lg:items-start lg:gap-10 xl:gap-12`): Left side is a fixed-width sticky vertical sidebar (`w-60 xl:w-64 sticky top-28 self-start`) on desktop composed of "Filters" heading, "Price range" min & max numeric input boxes, "Categories" checklist with custom checkboxes, and "Clear all filters" action. Catalog header stacks as: eyebrow + title first, then a second row with result count on the left and mobile/tablet filter trigger on the right (`lg:hidden`), opening a 300ms off-canvas drawer with backdrop fade, body scroll locking, and Escape key listener.
- Props / variants:
  | Prop              | Type              | Default     | Description                                           |
  | :---------------- | :---------------- | :---------- | :---------------------------------------------------- |
  | `currentCategory` | `string`          | `"all"`     | Currently selected category                           |
  | `currentMinPrice` | `string`          | `""`        | Minimum price filter                                  |
  | `currentMaxPrice` | `string`          | `""`        | Maximum price filter                                  |
  | `currentQuery`    | `string`          | `""`        | Search query filter                                   |
  | `eyebrow`         | `string`          | `undefined` | Section eyebrow (e.g. "CURATED LIBRARY")              |
  | `title`           | `string`          | `undefined` | Catalog heading title (e.g. "Books to move you...")   |
  | `subtitleCount`   | `string`          | `undefined` | Dynamic books count subtitle                          |
  | `children`        | `React.ReactNode` | `undefined` | Catalog body: product grid and pagination             |
  | `className`       | `string`          | `undefined` | Custom outer styling overrides                        |
- Slots / composition: Custom checkboxes, min/max price inputs, responsive header trigger, smooth slide-in drawer.
- Example usage:
  ```tsx
  <StoreFilterSidebar
    currentCategory="Digital Marketing"
    title="Books to move you forward"
    subtitleCount="Showing 1-12 of 12 e-books"
  >
    <div className="grid grid-cols-4 gap-6">...</div>
  </StoreFilterSidebar>
  ```
- Used in: `src/app/[locale]/(marketing)/store/page.tsx`

### EBookCard

- Path: `src/features/products/components/EBookCard.tsx`
- Type: feature
- Purpose: E-Book product card matching Figma Store catalog specification, with extensions for student portal learning views.
- LAYOUT SIGNATURE: Vertical card (`rounded-[14px] bg-[#F2F0ED] p-3 sm:p-3.5 shadow-xs transition-all duration-200 hover:-translate-y-1 hover:shadow-md`): Top aspect-[4/3] book cover image with rounded-[10px]; content section with orange `#FD640F` uppercase category label, bold 15px Plus Jakarta Sans title, author metadata ("by Nadia Rahman"), and conditional bottom section: either bold active price in ৳ and struck-through original price, or full-width brand orange `#FD640F` "View" button (`Eye` icon + text) with active reader modal callback.
- Props / variants:
  | Prop              | Type                     | Default     | Description                                           |
  | :---------------- | :----------------------- | :---------- | :---------------------------------------------------- |
  | `product`         | `ProductDto`             | required    | E-book data object                                    |
  | `locale`          | `string`                 | required    | Current active locale                                 |
  | `className`       | `string`                 | `undefined` | Custom outer styling overrides                        |
  | `hidePrice`       | `boolean`                | `false`     | When true, conceals the price row                     |
  | `showViewButton`  | `boolean`                | `false`     | When true, displays primary orange "View" button      |
  | `viewButtonLabel` | `string`                 | `undefined` | Custom label for view button (defaults to View/পড়ুন) |
  | `viewHref`        | `string`                 | `undefined` | Optional direct navigation URL override               |
  | `onView`          | `(p: ProductDto) => void`| `undefined` | Interactive click handler to open reader/preview modal|
- Slots / composition: Book cover Next.js Image, category label, title, author, pricing or view action button.
- Example usage:
  ```tsx
  // Store Catalog (with price)
  <EBookCard product={book} locale="en" />

  // Student Dashboard (price hidden, view button active)
  <EBookCard
    product={book}
    locale="en"
    hidePrice={true}
    showViewButton={true}
    onView={(book) => handleOpenModal(book)}
  />
  ```
- Used in: `src/app/[locale]/(marketing)/store/page.tsx`, `src/features/student/components/StudentEBooksView.tsx`

### StudentEBooksView

- Path: `src/features/student/components/StudentEBooksView.tsx`
- Type: feature
- Purpose: Student portal e-books and reference material library with search, view-only reading mode, and DRM-protected in-app document viewer.
- LAYOUT SIGNATURE: Dedicated full-bleed dashboard catalog (`flex flex-col gap-6 sm:gap-7`):
  1. Top header row with "Full Student Access" badge (`bg-[#FFF2EA] text-[#FD640F]`), bold Manrope h1, and explanatory subtitle.
  2. Clean search container (`rounded-[14px] bg-white p-3 sm:p-3.5 outline outline-1 outline-[#E8E6E2] shadow-2xs`): Live search input with clear button and dynamic showing count label.
  3. Responsive 4-column e-book grid (`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6`) rendering `<EBookCard hidePrice={true} showViewButton={true} />` paginated to 12 items per page.
  4. Bottom Universal Pagination: When total items exceed 12, renders `<Pagination>` bar with smooth scroll up to `#student-ebooks-catalog-top`.
  5. Direct Full-Featured PDF Viewer Canvas (Strictly View-Only): Clicking "View" directly opens the document reader overlay (`bg-[#383A3F]` with authentic PDF viewer topbar: book title, page switcher, zoom in/out, view-only protection badge, and close button). All download options are completely eliminated, with `select-none`, disabled context-menu, and `Ctrl+P`/`Cmd+P` shortcut intercepts protecting curriculum content.
- Props / variants:
  | Prop             | Type           | Default        | Description                               |
  | :--------------- | :------------- | :------------- | :---------------------------------------- |
  | `initialBooks`   | `ProductDto[]` | `mockProducts` | Initial book list to filter and display   |
  | `className`      | `string`       | `undefined`    | Custom outer wrapper CSS classes          |
- Slots / composition: Page header, search input, book grid, pagination bar, empty state, full-screen PDF document viewer.
- Example usage:
  ```tsx
  <StudentEBooksView />
  ```
- Used in: `src/app/[locale]/(dashboard)/student/dashboard/ebooks/page.tsx`

### StudentProgressView

- Path: `src/features/student/components/StudentProgressView.tsx`
- Type: feature
- Purpose: Student portal learning progress, metrics overview, curriculum completion indicators, and cohort leaderboard matching Figma specification. Also reused for Admin Student Details (`variant="adminDetails"`).
- LAYOUT SIGNATURE: Dedicated full-bleed dashboard view (`flex flex-col gap-6 sm:gap-7`):
  1. Header row: Manrope `text-xl sm:text-2xl font-bold` heading + Plus Jakarta subtitle; course dropdown only in `default` variant.
  2. `adminDetails` only: identity strip (Student Name / Email / Phone).
  3. Metrics Section (2 asymmetric cards): Average score + curriculum/performance tiles.
  4. Leaderboard Card with optional `"You"` highlight for current / viewed student.
- Props / variants:
  | Prop                  | Type                                              | Default                      | Description                                    |
  | :-------------------- | :------------------------------------------------ | :--------------------------- | :--------------------------------------------- |
  | `initialProgressData` | `Record<string, StudentProgressCourseMetricsDto>` | `MOCK_STUDENT_PROGRESS_DATA` | Course-keyed student progress and leaderboard  |
  | `variant`             | `"default" \| "adminDetails"`                     | `"default"`                  | Admin details header + identity strip          |
  | `student`             | `StudentProgressProfile`                          | `undefined`                  | Name/email/phone for admin details             |
  | `className`           | `string`                                          | `undefined`                  | Custom outer wrapper CSS classes               |
- Slots / composition: Header row, course filter dropdown, average score card, curriculum completion card, 4 stat boxes, leaderboard list.
- Example usage:
  ```tsx
  <StudentProgressView />
  <StudentProgressView variant="adminDetails" student={profile} />
  ```
- Used in: `src/app/[locale]/(dashboard)/student/dashboard/progress/page.tsx`, `src/app/[locale]/(dashboard)/admin/dashboard/students/[id]/page.tsx`

### ProfileSettingsView

- Path: `src/components/common/ProfileSettingsView.tsx`
- Type: common
- Purpose: Shared profile settings screen reused by student, instructor, admin, and affiliate. A 2-card top layout for Personal Information and Security Settings, an optional read-only Affiliate Details card (affiliate only), plus a full-width Session Logout callout banner.
- LAYOUT SIGNATURE: Full-bleed dashboard view (`flex flex-col gap-5 sm:gap-6`):
  1. Top Asymmetric 2-Card Grid (`grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch`):
     - Left Card (Personal information): White container with `rounded-[18px] sm:rounded-[20px]`, outline `#E8E6E2`, 4 input fields (Full name, Email address, Phone number, read-only Registration date in `#F4F4F2`), and an orange "Save changes" button (`bg-[#FD640F]`, `rounded-[10px]`).
     - Right Card (Security settings): White container with `rounded-[18px] sm:rounded-[20px]`, outline `#E8E6E2`, top-right orange `ShieldCheck` icon, 3 password fields with eye toggle buttons (Current password, New password, Confirm new password), error validation alert, and an orange "Change password" button (`bg-[#FD640F]`, `rounded-[10px]`).
  2. Optional Affiliate Details (when `affiliateDetails` is passed): full-width white card — header + "Read only" badge; 3-col grid (highlighted promo code + Copy, discount %, commission %); peach admin-notice banner.
  3. Bottom Danger Zone Callout: Full-width banner with soft pink background (`bg-[#FFF8F7]`), light red outline (`outline-[#F1C5C1]`), title ("Log out of your account"), subtitle ("End your current session on this device."), and an outline "Log out" button with `LogOut` icon.
- Props / variants:
  | Prop               | Type                         | Default     | Description                                      |
  | :----------------- | :--------------------------- | :---------- | :----------------------------------------------- |
  | `initialProfile`   | `ProfileSettingsDto`         | required    | Name, email, phone and registration date         |
  | `affiliateDetails` | `AffiliateProfileDetailsDto` | `undefined` | Promo code / discount / commission (affiliate)   |
  | `className`        | `string`                     | `undefined` | Custom outer wrapper CSS classes                 |
- Slots / composition: Personal information form, security password form, password visibility toggles, optional affiliate details (copy-to-clipboard), logout banner, floating feedback toasts. Uses `useAuth` (global auth context).
- Example usage:
  ```tsx
  <ProfileSettingsView initialProfile={MOCK_STUDENT_PROFILE} />
  <ProfileSettingsView
    initialProfile={AFFILIATE_PROFILE_MOCK_DATA}
    affiliateDetails={AFFILIATE_PROFILE_DETAILS_MOCK_DATA}
  />
  ```
- Used in: `src/app/[locale]/(dashboard)/student/dashboard/profile/page.tsx`, `src/app/[locale]/(dashboard)/instructor/dashboard/profile/page.tsx` (behind `DashboardComingSoonGate`), `src/app/[locale]/(dashboard)/admin/dashboard/profile/page.tsx`, `src/app/[locale]/(dashboard)/affiliate/dashboard/profile/page.tsx`

### Pagination

- Path: `src/components/common/Pagination.tsx`
- Type: common
- Purpose: Universal high-fidelity pagination component matching Figma specification across Courses, Store, and other catalog pages.
- LAYOUT SIGNATURE: Centered pagination bar (`flex items-center justify-center gap-1.5 sm:gap-2`) with navigation items in rounded-[8px] boxes (`bg-white border-neutral-200/90 text-neutral-800` for inactive, solid `#FD640F` for active page). Automatically preserves all active URL query parameters (filters, search, etc.) across page changes, and supports smooth scrolling to target element.
- Props / variants:
  | Prop           | Type     | Default     | Description                                           |
  | :------------- | :------- | :---------- | :---------------------------------------------------- |
  | `page`         | `number` | required    | Active page number                                    |
  | `totalPages`   | `number` | required    | Total page count                                      |
  | `baseUrl`      | `string` | `undefined` | Custom pathname to navigate to (defaults to pathname) |
  | `scrollToId`   | `string` | `undefined` | DOM ID to smoothly scroll into view on page change   |
  | `onPageChange` | `fn`     | `undefined` | Optional page change callback                         |
  | `className`    | `string` | `undefined` | Custom outer styling overrides                        |
- Slots / composition: First/Last/Prev/Next chevrons, page number pills, ellipsis markers.
- Example usage:
  ```tsx
  <Pagination page={1} totalPages={10} scrollToId="store-catalog-top" />
  ```
- Used in: `src/app/[locale]/(marketing)/courses/page.tsx`, `src/app/[locale]/(marketing)/store/page.tsx`, `src/features/student/components/StudentResourcesView.tsx`, `src/features/student/components/StudentEBooksView.tsx`, `src/features/instructor/components/InstructorStudentsView.tsx`, `src/features/instructor/components/InstructorExamsView.tsx`

### DataTable

- Path: `src/components/common/DataTable.tsx`
- Type: common
- Purpose: Generic dashboard data table (column-config driven) with the shared admin/instructor table look — peach header, dividers, optional summary + common `<Pagination />` footer, empty-state slot.
- LAYOUT SIGNATURE: White card (`rounded-[12px] bg-white shadow-2xs overflow-hidden`) → horizontally scrollable `<table>` (`min-w-[900px] lg:min-w-full`) with `#FFF2EB` header (`text-xs font-medium text-black`), `#E4E4E4` row dividers, body cells `text-[13px] sm:text-sm` (`emphasis="primary"`) or `text-xs sm:text-[13px]` (`default`), first/last column edge padding (`pl-4 sm:pl-5` / `pr-4 sm:pr-5`); optional footer strip (`bg-[#F2F0ED] border-t border-[#E9E9EC]`) stacked/centered on mobile, split row on `sm:` with summary text left and common `<Pagination />` right (rendered when `totalPages > 1`). When `rows` is empty the `emptyState` slot replaces table and footer.
- Props / variants:
  | Prop             | Type                              | Default     | Description                                       |
  | :--------------- | :-------------------------------- | :---------- | :------------------------------------------------ |
  | `columns`        | `DataTableColumn<T>[]`            | required    | `{ id, header, cell(row), emphasis?, nowrap?, className?, headerClassName? }` |
  | `rows`           | `T[]`                             | required    | Rows to render (caller filters/paginates)         |
  | `getRowKey`      | `(row: T) => Key`                 | required    | Stable row key                                    |
  | `ariaLabel`      | `string`                          | `undefined` | Accessible table label                            |
  | `emptyState`     | `ReactNode`                       | `undefined` | Rendered when no rows                             |
  | `summary`        | `ReactNode`                       | `undefined` | Footer "Showing X to Y of Z results" text         |
  | `pagination`     | `{ page, totalPages, onPageChange, scrollToId? }` | `undefined` | Footer common Pagination       |
  | `footerActions`  | `ReactNode`                       | `undefined` | Custom footer controls (e.g. Previous / Next). When set, replaces the `pagination` control. |
  | `summaryClassName` | `string`                        | `undefined` | Extra classes for the summary text (e.g. brand-orange summary) |
  | `tableClassName` | `string`                          | `undefined` | Override table min-width                          |
  | `className`      | `string`                          | `undefined` | Outer card overrides                              |
- Slots / composition: common `Pagination`; cells render any node (e.g. `Badge`, action menus).
- Used in (also): `AdminBookOrdersView`, `AdminPayoutRequestsView`, `AdminHelpCenterView`, `AdminInstructorRequestsView`, `AdminRolePermissionView` (numbered `pagination`).
- Shared export: `DataTablePrevNext` — outlined orange Previous / Next buttons (`previousLabel`, `nextLabel`, `onPrevious`, `onNext`, `disablePrevious?`, `disableNext?`) to pass as `footerActions`. LAYOUT: inline `flex gap-2`, two `h-8` outlined brand-orange buttons.
- Example usage:
  ```tsx
  <DataTable
    columns={columns}
    rows={pageRows}
    getRowKey={(row) => row.id}
    summary="Showing 1 to 9 of 12 results"
    pagination={{ page, totalPages, onPageChange: setPage }}
  />
  ```
- Used in: `src/features/admin/components/AdminAffiliateManagementView.tsx`

### BookDetailsHero

- Path: `src/features/products/components/BookDetailsHero.tsx`
- Type: feature
- Purpose: Primary hero banner and purchase section for the Book Details page matching Figma specification.
- LAYOUT SIGNATURE: 2-column split layout (`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start`): Left (Cols 1-6) features a dual-mode responsive gallery: On Mobile (`< lg`), an interactive carousel slider with main viewport (`aspect-[4/5] rounded-[20px]`), floating previous/next circular buttons, "BEST SELLER" pill, image counter pill (`1/4`), touch-swipe support, and horizontal thumbnail navigation strip with active dark border ring; On Desktop (`>= lg`), an asymmetric 3-image grid (1 tall portrait on left, 2 stacked landscapes on right in `rounded-[16px]`); Right (Cols 7-12) features uppercase orange `#FD640F` category tag, bold Manrope title (up to 40px), author metadata ("Written by Ethan Cole"), pricing row with active price, struck-through original price, and "Save X%" pill, summary text, 3 checklist highlights (Lifetime access, Instant download, Free updates), dual CTAs (orange "Buy now →" and white "Add to cart" with ShoppingBag icon), and micro-guarantee with shield icon.
- Props / variants:
  | Prop        | Type         | Default     | Description                    |
  | :---------- | :----------- | :---------- | :----------------------------- |
  | `book`      | `ProductDto` | required    | Detailed book product data     |
  | `locale`    | `string`     | required    | Current active locale          |
  | `className` | `string`     | `undefined` | Custom outer styling overrides |
- Slots / composition: 3-Image gallery, Typography, Price row, Action buttons, Security badge.
- Example usage:
  ```tsx
  <BookDetailsHero book={book} locale="en" />
  <BookDetailsHero book={book} locale="en" backHref="/admin/dashboard/store" />
  ```
- `backHref` (optional, default `/store`): target of the top Back link. Admin details passes the admin list route.
- `variant` (optional, `"store"` | `"admin"`, default `"store"`): `admin` = dashboard look (transparent bg, peach `#FFDBCD` category pill, regular-weight title, desktop hero `aspect-4/5` with `gap-2.5`). Public store output is unchanged.
- Used in: `src/app/[locale]/(marketing)/store/[slug]/page.tsx`, `src/app/[locale]/(dashboard)/admin/dashboard/store/[id]/page.tsx`

### BookWhySection

- Path: `src/features/products/components/BookWhySection.tsx`
- Type: feature
- Purpose: "Why this book?" value propositions section matching Figma specification.
- LAYOUT SIGNATURE: Centered header (uppercase `#FD640F` eyebrow "INSIDE THE BOOK", bold Manrope title "Why this book?", and subtitle) followed by a 4-card horizontal responsive grid (`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6`). Each card is housed in `rounded-[16px] border border-neutral-200/80 bg-white p-6 sm:p-7 shadow-xs` with a numbered peach badge (`01`, `02`, `03`, `04`), bold title, and descriptive subtitle.
- Props / variants:
  | Prop        | Type         | Default     | Description                    |
  | :---------- | :----------- | :---------- | :----------------------------- |
  | `book`      | `ProductDto` | required    | Detailed book product data     |
  | `locale`    | `string`     | required    | Current active locale          |
  | `className` | `string`     | `undefined` | Custom outer styling overrides |
- Slots / composition: Numbered pills, Feature cards.
- Example usage:
  ```tsx
  <BookWhySection book={book} locale="en" />
  ```
- Used in: `src/app/[locale]/(marketing)/store/[slug]/page.tsx`

### BookInfoSection

- Path: `src/features/products/components/BookInfoSection.tsx`
- Type: feature
- Purpose: Book description, learning objectives, and At A Glance specifications section matching Figma specification.
- LAYOUT SIGNATURE: 2-column split layout (`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start`): Left (Cols 1-7) has "Book information" heading with rich multi-paragraph description, followed by "What You'll Learn" heading with 8 bullet list items; Right (Cols 8-12) has uppercase `#FD640F` eyebrow "AT A GLANCE", "Book information" heading, and structured key-value specification table (Title, Author, Category, Language, File format, Length, Published, Publisher) with subtle divider borders.
- Props / variants:
  | Prop        | Type         | Default     | Description                    |
  | :---------- | :----------- | :---------- | :----------------------------- |
  | `book`      | `ProductDto` | required    | Detailed book product data     |
  | `locale`    | `string`     | required    | Current active locale          |
  | `className` | `string`     | `undefined` | Custom outer styling overrides |
- Slots / composition: Rich text paragraphs, bullet list, key-value specification table.
- `variant` (optional, `"store"` | `"admin"`, default `"store"`): `admin` = transparent section bg with no top border and the "About This Book" heading (`bookDetails.aboutHeading`). Public store output is unchanged.
- Example usage:
  ```tsx
  <BookInfoSection book={book} locale="en" />
  ```
- Used in: `src/app/[locale]/(marketing)/store/[slug]/page.tsx`, `src/app/[locale]/(dashboard)/admin/dashboard/store/[id]/page.tsx`


### CartHeader

- Path: `src/features/cart/components/CartHeader.tsx`
- Type: feature
- Purpose: Primary heading banner and session info for the Cart page matching Figma specification.
- LAYOUT SIGNATURE: Responsive header with Left column containing "#FFDBCD" pill badge with "#FE6510" dot and "Secured Session Checkout", 40px bold Manrope title ("Your Learning Cart"), and 17px Plus Jakarta Sans description, paired with Right "#EAE8E5" badge pill displaying "You have X courses in your cart." with graduation cap icon.
- Props / variants:
  | Prop        | Type     | Default     | Description                               |
  | :---------- | :------- | :---------- | :---------------------------------------- |
  | `itemCount` | `number` | required    | Active count of items currently in cart   |
  | `className` | `string` | `undefined` | Custom outer styling overrides            |
- Slots / composition: Status pill, Page title, Description, Cart count badge.
- Example usage:
  ```tsx
  <CartHeader itemCount={2} />
  ```
- Used in: `src/features/cart/components/CartView.tsx`

### CartItemList

- Path: `src/features/cart/components/CartItemList.tsx`
- Type: feature
- Purpose: Interactive course list within the cart with browsing links and removal actions.
- LAYOUT SIGNATURE: Vertical stack (`flex flex-col gap-5 sm:gap-6`): Top sub-header bar with "← Continue Browsing Courses" on left and "Clear Entire Cart" on right, rendering a list of `CartItemCard` components (each with 192x144 thumbnail, category overlay badge, "Recorded Course" pill in "#FFDBCD", video duration, 18px Manrope title, instructor & review row, and price row with red "#BA1A1A" "Remove" button). Displays an empty cart prompt when all items are cleared.
- Props / variants:
  | Prop             | Type                        | Default     | Description                               |
  | :--------------- | :-------------------------- | :---------- | :---------------------------------------- |
  | `items`          | `CartItemDto[]`             | required    | List of items in the cart                 |
  | `locale`         | `string`                    | required    | Active locale ("en" / "bn")               |
  | `onRemove`       | `(id: string) => void`      | required    | Callback invoked when item is removed     |
  | `onClearCart`    | `() => void`                | required    | Callback invoked to clear entire cart     |
  | `className`      | `string`                    | `undefined` | Custom outer styling overrides            |
- Slots / composition: Sub-header navigation, CartItemCards, Empty state.
- Example usage:
  ```tsx
  <CartItemList items={items} locale="en" onRemove={handleRemove} onClearCart={handleClear} />
  ```
- Used in: `src/features/cart/components/CartView.tsx`

### CartTrustBanner

- Path: `src/features/cart/components/CartTrustBanner.tsx`
- Type: feature
- Purpose: Trust, credentials, and mentorship guarantee strip matching Figma specification.
- LAYOUT SIGNATURE: Horizontal strip in "#F5F3F0" container (`rounded-[16px] p-4 sm:p-5 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 sm:gap-6`): 3 equal items each featuring a 40x40 white square icon box with orange "#FE6510" icon (Lifetime Portal Access, Verified Certification, Dedicated Mentorship) and bold 12px title with 13px description.
- Props / variants:
  | Prop        | Type     | Default     | Description                    |
  | :---------- | :------- | :---------- | :----------------------------- |
  | `className` | `string` | `undefined` | Custom outer styling overrides |
- Slots / composition: White icon boxes with Lucide icons and benefit copy.
- Example usage:
  ```tsx
  <CartTrustBanner />
  ```
- Used in: `src/features/cart/components/CartView.tsx`

### CartOrderSummary

- Path: `src/features/cart/components/CartOrderSummary.tsx`
- Type: feature
- Purpose: Sticky checkout order summary, pricing breakdown, and coupon redemption card.
- LAYOUT SIGNATURE: White card with 16px radius, subtle shadow, and 24px padding: Header with 18px Manrope "Order Summary" and "BDT CHECKOUT" pill; breakdown rows (Number of courses, Original Subtotal, Course Discounts); highlighted Total Payable block in "rgba(245, 243, 240, 0.60)" with 32px Manrope 800 total and VAT note; coupon input group with "#F5F3F0" input, tag icon, and black "Apply" button; 56px brand orange "#FD640F" "Proceed to Checkout" button; and 256-Bit SSL Encrypted Checkout guarantees with lock icon.
- Props / variants:
  | Prop             | Type                                     | Default     | Description                              |
  | :--------------- | :--------------------------------------- | :---------- | :--------------------------------------- |
  | `summary`        | `CartSummaryDto`                         | required    | Calculated pricing summary               |
  | `appliedCoupon`  | `CouponDto \| null`                      | `undefined` | Currently applied discount coupon        |
  | `onApplyCoupon`  | `(code: string) => Promise<boolean>`     | required    | Coupon redemption handler                |
  | `onRemoveCoupon` | `() => void`                             | `undefined` | Remove applied coupon handler            |
  | `className`      | `string`                                 | `undefined` | Custom outer styling overrides           |
- Slots / composition: Order breakdown, Total block, Coupon form, Checkout CTA, SSL guarantee.
- Example usage:
  ```tsx
  <CartOrderSummary summary={summary} onApplyCoupon={handleApplyCoupon} />
  ```
- Used in: `src/features/cart/components/CartView.tsx`

### CartView

- Path: `src/features/cart/components/CartView.tsx`
- Type: feature
- Purpose: Master composite cart section managing client-side interactive state.
- LAYOUT SIGNATURE: Full `<Section>` + `<Container>` wrapper on "#FAF8F5" background: `CartHeader` followed by 2-column responsive grid (`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start`) with Left column (Cols 1-8 on xl, 1-7 on lg) holding `CartItemList` and `CartTrustBanner`, and Right column (Cols 9-12 on xl, 8-12 on lg) holding sticky `CartOrderSummary`.
- Props / variants:
  | Prop           | Type            | Default     | Description                    |
  | :------------- | :-------------- | :---------- | :----------------------------- |
  | `initialItems` | `CartItemDto[]` | required    | Initial items in the cart      |
  | `locale`       | `string`        | required    | Active locale string           |
  | `className`    | `string`        | `undefined` | Custom outer styling overrides |
- Slots / composition: CartHeader, CartItemList, CartTrustBanner, CartOrderSummary.
- Example usage:
  ```tsx
  <CartView initialItems={items} locale="en" />
  ```
- Used in: `src/app/[locale]/(marketing)/cart/page.tsx`


### HeaderCartButton

- Path: `src/components/layout/HeaderCartButton.tsx`
- Type: layout
- Purpose: Client leaf component for the Header cart button with real-time count badge.
- LAYOUT SIGNATURE: Interactive cart icon button wrapped in `<Link href="/cart">` displaying an absolute-positioned rounded-full "#FD640F" badge with white count text when `itemCount > 0`.
- Props / variants:
  | Prop            | Type     | Default     | Description                      |
  | :-------------- | :------- | :---------- | :------------------------------- |
  | `ariaLabel`     | `string` | required    | Accessible label for cart link   |
  | `className`     | `string` | `undefined` | Custom outer button styling      |
  | `iconClassName` | `string` | `undefined` | Custom ShoppingCart icon styling |
- Slots / composition: ShoppingCart icon, count badge pill.
- Example usage:
  ```tsx
  <HeaderCartButton ariaLabel="Cart" />
  ```
- Used in: `src/components/layout/Header.tsx`
### CheckoutHeader

- Path: `src/features/checkout/components/CheckoutHeader.tsx`
- Type: feature
- Purpose: Checkout page header with enrollment title, subtitle, and lifetime access guarantee badge.
- LAYOUT SIGNATURE: Responsive header flex row (`flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6`): Left title + subtitle, Right sparkle pill badge in white with subtle border.
- Props / variants:
  | Prop        | Type     | Default     | Description                    |
  | :---------- | :------- | :---------- | :----------------------------- |
  | `className` | `string` | `undefined` | Custom outer styling overrides |
- Slots / composition: Headline, Subtitle, Guaranteed Lifetime Access badge.
- Used in: `src/features/checkout/components/CheckoutView.tsx`

### CheckoutStudentInfoForm

- Path: `src/features/checkout/components/CheckoutStudentInfoForm.tsx`
- Type: feature
- Purpose: Step 1 card collecting student full name, phone number, and LMS email address.
- LAYOUT SIGNATURE: White rounded card (`rounded-[16px] bg-white p-5 sm:p-7 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] border border-neutral-100 flex flex-col gap-5`): Step "1" badge, title, 2-column input row for Name/Phone on desktop, full-width Email input, and detailed helper guidelines.
- Props / variants:
  | Prop        | Type                                                | Default     | Description                             |
  | :---------- | :-------------------------------------------------- | :---------- | :-------------------------------------- |
  | `formData`  | `StudentInfoDto`                                    | required    | Controlled form state data              |
  | `onChange`  | `(field: keyof StudentInfoDto, value: string) => void` | required | Callback for individual field updates   |
  | `className` | `string`                                            | `undefined` | Custom outer styling overrides          |
- Slots / composition: Step indicator, Name input, Phone input, Email input, helper hints.
- Used in: `src/features/checkout/components/CheckoutView.tsx`

### CheckoutPaymentMethod

- Path: `src/features/checkout/components/CheckoutPaymentMethod.tsx`
- Type: feature
- Purpose: Step 2 card with payment method tabs (Card, Mobile Banking), mobile banking provider grid (bKash, Cashbaba, Pathao Pay, GPay, Tap, Ook Wallet), and regional aggregator security disclaimer.
- LAYOUT SIGNATURE: White rounded card (`rounded-[16px] bg-white p-5 sm:p-7 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] border border-neutral-100 flex flex-col gap-6`): Step "2" badge, 2-button tab row (Card, Mobile Banking; Active tab filled with brand orange "#FD640F"), provider selection grid when Mobile Banking is active, and bottom green ShieldCheck security disclaimer.
- Props / variants:
  | Prop               | Type                                         | Default     | Description                          |
  | :----------------- | :------------------------------------------- | :---------- | :----------------------------------- |
  | `selectedMethod`   | `PaymentMethodType`                          | required    | Active payment tab category          |
  | `onSelectMethod`   | `(method: PaymentMethodType) => void`        | required    | Tab change handler                   |
  | `selectedProvider` | `MobileBankingProvider`                      | required    | Active mobile banking provider       |
  | `onSelectProvider` | `(provider: MobileBankingProvider) => void`  | required    | Provider change handler              |
  | `className`        | `string`                                     | `undefined` | Custom outer styling overrides       |
- Slots / composition: Step header, Tab bar, Provider grid, Disclaimer box.
- Used in: `src/features/checkout/components/CheckoutView.tsx`

### CheckoutOrderSummary

- Path: `src/features/checkout/components/CheckoutOrderSummary.tsx`
- Type: feature
- Purpose: Sticky checkout order summary with cart item preview (Live Cohort badge, Batch 08, 12 Weeks), coupon section with one-click "TRY: MAKTECH10" recommendation, breakdown, total payable, "Pay Now — ৳X,XXX" CTA, and instant notification card.
- LAYOUT SIGNATURE: White rounded card (`rounded-[16px] bg-white p-5 sm:p-6 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] border border-neutral-100 flex flex-col gap-4`): Header with "X ITEM IN CART" pill, item preview, coupon form, pricing rows, total payable, orange CTA, and bottom mortarboard notification box.
- Props / variants:
  | Prop             | Type                            | Default     | Description                              |
  | :--------------- | :------------------------------ | :---------- | :--------------------------------------- |
  | `items`          | `CartItemDto[]`                 | required    | Active cart items                        |
  | `appliedCoupon`  | `CouponDto \| null`             | `undefined` | Currently applied discount coupon        |
  | `onApplyCoupon`  | `(code: string) => Promise<boolean>` | required | Coupon validation callback               |
  | `onRemoveCoupon` | `() => void`                    | `undefined` | Remove coupon handler                    |
  | `onPayNow`       | `() => void`                    | required    | Checkout submission CTA handler          |
  | `isSubmitting`   | `boolean`                       | `false`     | Loading submission state                 |
  | `className`      | `string`                        | `undefined` | Custom outer styling overrides           |
- Slots / composition: Item preview, Coupon box, Price rows, Pay Now CTA, Instant enrollment alert.
- Used in: `src/features/checkout/components/CheckoutView.tsx`

### CheckoutUpsellModal

- Path: `src/features/checkout/components/CheckoutUpsellModal.tsx`
- Type: feature
- Purpose: Category-matched course upsell popup triggered on navigation from cart offering 70-75% discount ("+ Add This Course for ৳2,000").
- LAYOUT SIGNATURE: Modal dialog overlay (`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm`): 560px white card with "EXCLUSIVE OFFER FOR YOU" pill, headline, course card with 48 live sessions checkmark, ৳8,000 struck through ৳2,000 price, 75% discount badge, full-width orange "+ Add This Course" CTA, and "No Thanks, Continue" dismiss button.
- Props / variants:
  | Prop               | Type                               | Default     | Description                                  |
  | :----------------- | :--------------------------------- | :---------- | :------------------------------------------- |
  | `isOpen`           | `boolean`                          | required    | Whether the modal is visible                 |
  | `onClose`          | `() => void`                       | required    | Dismiss modal handler                        |
  | `upsellOffer`      | `UpsellOfferDto`                   | required    | Targeted course upsell data                  |
  | `cartCategoryName` | `string`                           | `"Digital Marketing"` | Category name of course currently in cart |
  | `onAddUpsell`      | `(offer: UpsellOfferDto) => void`  | required    | Add discounted course to cart handler        |
  | `className`        | `string`                           | `undefined` | Custom outer styling overrides               |
- Slots / composition: Exclusive offer badge, Close button, Course preview, Pricing comparison, Add CTA, Dismiss link.
- Used in: `src/features/checkout/components/CheckoutView.tsx`

### CheckoutView

- Path: `src/features/checkout/components/CheckoutView.tsx`
- Type: feature
- Purpose: Master composite checkout section coordinating student form, payment selection, sticky order summary, and automatic category-matched upsell modal.
- LAYOUT SIGNATURE: Full `<Section>` + `<Container>` wrapper on "#FAF8F5" background: `CheckoutHeader` followed by 2-column responsive grid (`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start`) with Left column (Cols 1-8 on xl, 1-7 on lg) holding `CheckoutStudentInfoForm` and `CheckoutPaymentMethod`, and Right column (Cols 9-12 on xl, 8-12 on lg) holding sticky `CheckoutOrderSummary`. Renders `CheckoutUpsellModal` when navigated from cart.
- Props / variants:
  | Prop                 | Type             | Default     | Description                                  |
  | :------------------- | :--------------- | :---------- | :------------------------------------------- |
  | `initialUpsellOffer` | `UpsellOfferDto` | required    | Pre-fetched default or server-side upsell   |
  | `className`          | `string`         | `undefined` | Custom outer styling overrides               |
- Slots / composition: CheckoutHeader, CheckoutStudentInfoForm, CheckoutPaymentMethod, CheckoutOrderSummary, CheckoutUpsellModal.
- Used in: `src/app/[locale]/(marketing)/checkout/page.tsx`

### FaqSection

- Path: `src/features/help/components/FaqSection.tsx`
- Type: feature
- Purpose: Interactive 2-column FAQ browser with category tabs sidebar, active counts, and expandable accordions matching Figma design.
- LAYOUT SIGNATURE: 2-column responsive layout (`grid grid-cols-1 lg:grid-cols-12 gap-8 items-start`): Left column (`lg:col-span-4`) featuring Categories sidebar with 16 Topics count badge, 8 category filter buttons with icons and active orange pill styling (`#FD640F`), and bottom sticky policy guidance card; Right column (`lg:col-span-8`) with Category View overview card (`CATEGORY VIEW` badge, title, description, and item count) followed by expandable FAQ question accordion cards with plus/minus toggles and smooth open/close answer panels.
- Props / variants:
  | Prop         | Type               | Default     | Description                                |
  | :----------- | :----------------- | :---------- | :----------------------------------------- |
  | `categories` | `FaqCategoryDto[]` | required    | List of available FAQ categories           |
  | `faqs`       | `FaqItemDto[]`     | required    | Full list of categorized FAQ items         |
  | `searchQuery`| `string`           | `""`        | Current keyword search query for filtering |
  | `className`  | `string`           | `undefined` | Custom outer styling overrides             |
- Slots / composition: Category sidebar, active category header card, accordion items, draft content notice.
- Used in: `src/features/help/components/HelpCenterView.tsx`

### HelpCenterView

- Path: `src/features/help/components/HelpCenterView.tsx`
- Type: feature
- Purpose: Master composite Help Center page coordinating hero search with popular tags, dynamic FAQ accordion section, and "We're Here to Help" contact section.
- LAYOUT SIGNATURE: Full-page layout composed of: 1) `CatalogHero` dark ambient hero with "HELP CENTER & KNOWLEDGE BASE" badge, 48px heading ("How Can We Help You?"), centered interactive search input, and 5 popular search pills ("Enrollment", "Certificates", "Refund Policy", "Live vs Recorded", "Free Courses"); 2) `FaqSection` wrapped in `<Section>` + `<Container>` on `#FAF8F5` background; 3) "We're Here to Help" section reusing common `ContactDirectCard` and `ContactForm` in a 2-column grid (`lg:grid-cols-12`).
- Props / variants:
  | Prop         | Type               | Default     | Description                                |
  | :----------- | :----------------- | :---------- | :----------------------------------------- |
  | `categories` | `FaqCategoryDto[]` | required    | Pre-fetched category list for active locale|
  | `faqs`       | `FaqItemDto[]`     | required    | Pre-fetched FAQ items for active locale    |
  | `className`  | `string`           | `undefined` | Custom outer styling overrides             |
- Slots / composition: CatalogHero with popular search tags slot, FaqSection, Section with ContactDirectCard & ContactForm.
- Used in: `src/app/[locale]/(marketing)/help/page.tsx`

### TermsContent

- Path: `src/features/terms/components/TermsContent.tsx`
- Type: feature
- Purpose: Numbered legal terms clauses browser, notice agreement card, back to top trigger, and document version badge matching Figma specification.
- LAYOUT SIGNATURE: Full-width container content (`w-full` inside `<Container>`): Top Notice card (`rounded-[16px] border border-neutral-200/90 bg-white p-6 sm:p-7 shadow-sm`) with orange `NOTICE OF BINDING AGREEMENT` pill and binding declaration; followed by 13 vertically stacked legal clauses (`divide-y divide-neutral-200/80`) with two-digit orange index (`01` - `13`), dark heading (`font-manrope text-xl sm:text-2xl`), paragraph text with email linking (`contact@maktech.edu`), and bottom action row with orange indicator dot with `Document Version: 3.4.1`, and legal disclaimer note.
- Props / variants:
  | Prop                   | Type                 | Default     | Description                                |
  | :--------------------- | :------------------- | :---------- | :----------------------------------------- |
  | `sections`             | `TermsSectionDto[]`  | required    | List of 13 legal terms clauses             |
  | `metadata`             | `TermsMetadataDto`   | required    | Legal metadata (date, read time, code)     |
  | `bindingNoticeBadge`   | `string`             | required    | Notice card eyebrow badge text             |
  | `bindingNoticeText`    | `string`             | required    | Notice card body text                      |
  | `documentVersionLabel` | `string`             | required    | Version string prefix label                |
  | `legalDisclaimer`      | `string`             | required    | Bottom disclaimer note text                |
  | `className`            | `string`             | `undefined` | Custom outer styling overrides             |
- Slots / composition: Notice box, 13 clause articles, version badge.
- Used in: `src/features/terms/components/TermsView.tsx`

### MarketingFloatingActions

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
- Used in: `MarketingFloatingActions`; `src/app/[locale]/(landing)/layout.tsx` (`/sae-admission`)

### ScrollToTopButton

- Path: `src/components/common/ScrollToTopButton.tsx`
- Type: common
- Purpose: Floating scroll-to-top FAB; appears after scroll threshold or only when the site footer is intersecting.
- LAYOUT SIGNATURE: Circular dark FAB (`size-11 sm:size-12`); Lucide `ArrowUp`; visibility via scrollY or IntersectionObserver on `#site-footer`.
- Props / variants:
  | Prop             | Type                   | Default          | Description                                 |
  | :--------------- | :--------------------- | :--------------- | :------------------------------------------ |
  | `visibilityMode` | `"scroll" \| "footer"` | `"scroll"`       | When the button becomes visible             |
  | `threshold`      | `number`               | `300`            | Scroll offset for scroll mode               |
  | `footerSelector` | `string`               | `"#site-footer"` | Footer selector for footer mode             |
  | `className`      | `string`               | `undefined`      | Custom outer styling overrides              |
- Slots / composition: Floating circular trigger, ArrowUp icon.
- Used in: `MarketingFloatingActions` (footer mode).

### TermsView

- Path: `src/features/terms/components/TermsView.tsx`
- Type: feature
- Purpose: Master composite Terms & Conditions page coordinating dark hero with legal metadata and main content section.
- LAYOUT SIGNATURE: Full-page layout composed of: 1) `CatalogHero` dark ambient hero (`#121212`) with `• INSTITUTIONAL POLICY` badge, "Terms & Conditions" title, subtitle, and metadata strip (`Last Updated`, `Applies`, `Governing Code`); 2) `<Section className="bg-[#FAF8F5]">` + `<Container>` wrapping `TermsContent`.
- Props / variants:
  | Prop        | Type                | Default     | Description                                |
  | :---------- | :------------------ | :---------- | :----------------------------------------- |
  | `sections`  | `TermsSectionDto[]` | required    | Pre-fetched 13 legal clauses for locale    |
  | `metadata`  | `TermsMetadataDto`  | required    | Pre-fetched metadata for locale            |
  | `className` | `string`            | `undefined` | Custom outer styling overrides             |
- Slots / composition: CatalogHero with legal metadata strip, Section, Container, TermsContent.
- Used in: `src/app/[locale]/(marketing)/terms/page.tsx`

### PrivacyContent

- Path: `src/features/privacy/components/PrivacyContent.tsx`
- Type: feature
- Purpose: Numbered data privacy clauses browser (01-12) with custom bullet items, DPO callout card, contact desk details, and document version note matching Figma specification.
- LAYOUT SIGNATURE: Full-width container content (`w-full` inside `<Container>`): 12 vertically stacked privacy clauses (`divide-y divide-neutral-200/80`) with two-digit orange index (`01` - `12`), dark heading (`font-manrope text-xl sm:text-2xl`), paragraph text, custom orange bullet points (`bg-[#FD640F]`), DPO callout card (Section 08), contact desk card with ShieldCheck and Building2 icons (Section 12), and bottom Document Version/Ref metadata bar + Legal Note disclaimer box.
- Props / variants:
  | Prop                   | Type                 | Default     | Description                                |
  | :--------------------- | :------------------- | :---------- | :----------------------------------------- |
  | `sections`             | `PrivacySectionDto[]`| required    | List of 12 privacy policy sections         |
  | `metadata`             | `PrivacyMetadataDto` | required    | Policy metadata (date, read time, code)    |
  | `documentVersionLabel` | `string`             | required    | Document version label                     |
  | `refLabel`             | `string`             | required    | Reference label                            |
  | `legalNoteLabel`       | `string`             | required    | Legal Note prefix title                    |
  | `legalNoteText`        | `string`             | required    | Disclaimer paragraph text                  |
  | `className`            | `string`             | `undefined` | Custom outer styling overrides             |
- Slots / composition: 12 section articles, bullet lists, callout box, contact card, version note.
- Used in: `src/features/privacy/components/PrivacyView.tsx`

### PrivacyView

- Path: `src/features/privacy/components/PrivacyView.tsx`
- Type: feature
- Purpose: Master composite Privacy Policy page coordinating dark hero with privacy metadata and main content section.
- LAYOUT SIGNATURE: Full-page layout composed of: 1) `CatalogHero` dark ambient hero (`#121212`) with `• DATA PRIVACY & SECURITY POLICY` badge, "Privacy Policy" title, subtitle, and metadata strip (`Last Updated`, `Approx. 8 min read`, `Policy Code: MT-PRIV-2024-V2`); 2) `<Section className="bg-[#FAF8F5]">` + `<Container>` wrapping `PrivacyContent`.
- Props / variants:
  | Prop        | Type                  | Default     | Description                                |
  | :---------- | :-------------------- | :---------- | :----------------------------------------- |
  | `sections`  | `PrivacySectionDto[]` | required    | Pre-fetched 12 privacy clauses for locale  |
  | `metadata`  | `PrivacyMetadataDto`  | required    | Pre-fetched metadata for locale            |
  | `className` | `string`              | `undefined` | Custom outer styling overrides             |
- Slots / composition: CatalogHero with privacy metadata strip, Section, Container, PrivacyContent.
- Used in: `src/app/[locale]/(marketing)/privacy/page.tsx`

### SubProcessorsTable

- Path: `src/features/sub-processors/components/SubProcessorsTable.tsx`
- Type: feature
- Purpose: Responsive registry table displaying authorized external service providers, categories, processing purposes, and official links.
- LAYOUT SIGNATURE: Rounded card table container (`rounded-[16px] border border-neutral-200/90 bg-white overflow-hidden shadow-sm`): 4-column responsive layout (`PROVIDER NAME`, `SERVICE PROVIDED`, `PURPOSE OF PROCESSING`, `WEBSITE / PRIVACY POLICY`), Category icons (Cloud, CreditCard, Mail, BarChart2, Video, ShieldCheck) in brand orange `#FD640F`, clean row hover transitions, and outbound links (`Official Website ↗`).
- Props / variants:
  | Prop                 | Type                    | Default     | Description                                |
  | :------------------- | :---------------------- | :---------- | :----------------------------------------- |
  | `items`              | `SubProcessorItemDto[]` | required    | List of registered service provider rows   |
  | `colProviderName`    | `string`                | required    | Column header for provider name            |
  | `colServiceProvided` | `string`                | required    | Column header for service category         |
  | `colPurpose`         | `string`                | required    | Column header for processing purpose       |
  | `colWebsite`         | `string`                | required    | Column header for official website link    |
  | `linkText`           | `string`                | required    | Link anchor label text                     |
  | `className`          | `string`                | `undefined` | Custom outer styling overrides             |
- Slots / composition: Responsive scroll table, icon headers, outbound link buttons.
- Used in: `src/features/sub-processors/components/SubProcessorsContent.tsx`

### SubProcessorsContent

- Path: `src/features/sub-processors/components/SubProcessorsContent.tsx`
- Type: feature
- Purpose: 8-section legal registry browser, service providers table, data minimization card, and vendor oversight inquiries card matching Figma specification.
- LAYOUT SIGNATURE: Full-width container content (`w-full` inside `<Container>`): 8 vertically stacked sections (`divide-y divide-neutral-200/80`) with two-digit orange index (`01` - `08`), dark heading (`font-manrope text-xl sm:text-2xl`), custom bullet points, embedded `SubProcessorsTable`, Data Minimization card with ShieldCheck icon, Contact card with 2-column privacy desks and compliance office, and bottom Legal Note disclaimer (inline back to top button excluded per design direction).
- Props / variants:
  | Prop                   | Type                       | Default     | Description                                |
  | :--------------------- | :------------------------- | :---------- | :----------------------------------------- |
  | `sections`             | `SubProcessorSectionDto[]` | required    | List of 8 sub-processor policy sections    |
  | `tableItems`           | `SubProcessorItemDto[]`    | required    | Registered service provider rows           |
  | `metadata`             | `SubProcessorsMetadataDto` | required    | Policy metadata                            |
  | `colProviderName`      | `string`                   | required    | Column header for provider name            |
  | `colServiceProvided`   | `string`                   | required    | Column header for service category         |
  | `colPurpose`           | `string`                   | required    | Column header for processing purpose       |
  | `colWebsite`           | `string`                   | required    | Column header for official website link    |
  | `linkText`             | `string`                   | required    | Link anchor label text                     |
  | `directDesksLabel`     | `string`                   | required    | Direct privacy desks column title          |
  | `physicalOfficeLabel`  | `string`                   | required    | Compliance office column title             |
  | `contactCardTitle`     | `string`                   | required    | Inquiries card heading                     |
  | `contactCardSubtitle`  | `string`                   | required    | Inquiries card subtitle                    |
  | `legalNoteLabel`       | `string`                   | required    | Legal Note prefix title                    |
  | `legalNoteText`        | `string`                   | required    | Disclaimer paragraph text                  |
  | `className`            | `string`                   | `undefined` | Custom outer styling overrides             |
- Slots / composition: 8 section articles, SubProcessorsTable, Minimization card, Contact card, Legal Note.
- Used in: `src/features/sub-processors/components/SubProcessorsView.tsx`

### SubProcessorsView

- Path: `src/features/sub-processors/components/SubProcessorsView.tsx`
- Type: feature
- Purpose: Master composite Sub-processors Registry page coordinating dark hero with compliance metadata and main content section.
- LAYOUT SIGNATURE: Full-page layout composed of: 1) `CatalogHero` dark ambient hero (`#121212`) with `• DATA PRIVACY & COMPLIANCE REGISTRY` badge, "Sub-processors" title, subtitle, and metadata strip (`Last Updated`, `Policy Code`, `Approx. 5 min read`, `Compliance Tier: ISO/GDPR Aligned`); 2) `<Section className="bg-[#FAF8F5]">` + `<Container>` wrapping `SubProcessorsContent`.
- Props / variants:
  | Prop         | Type                       | Default     | Description                                |
  | :----------- | :------------------------- | :---------- | :----------------------------------------- |
  | `sections`   | `SubProcessorSectionDto[]` | required    | Pre-fetched 8 sections for locale          |
  | `tableItems` | `SubProcessorItemDto[]`    | required    | Pre-fetched provider rows for locale       |
  | `metadata`   | `SubProcessorsMetadataDto` | required    | Pre-fetched metadata for locale            |
  | `className`  | `string`                   | `undefined` | Custom outer styling overrides             |
- Slots / composition: CatalogHero with compliance metadata strip, Section, Container, SubProcessorsContent.
- Used in: `src/app/[locale]/(marketing)/sub-processors/page.tsx`

### AffiliateStepCard

- Path: `src/features/affiliate/components/AffiliateStepCard.tsx`
- Type: feature
- Purpose: Atomic process step card displaying step number, peach icon container, title, and description.
- LAYOUT SIGNATURE: Card with `rounded-[16px] sm:rounded-[20px] bg-white p-5 sm:p-6 border border-neutral-200/80 shadow-[0px_4px_20px_rgba(0,0,0,0.02)]`: top row with soft peach icon container (`size-10 rounded-[10px] bg-[#FFDBCD] text-[#FD640F]`) on the left and two-digit step number (`01`, `02`, `03` in `text-neutral-300 font-manrope font-bold text-lg`) on the right; bottom block with `font-manrope` title and `font-plus-jakarta-sans` body text.
- Props / variants:
  | Prop          | Type     | Default     | Description                          |
  | :------------ | :------- | :---------- | :----------------------------------- |
  | `stepNumber`  | `string` | required    | Two-digit index ("01", "02", "03")   |
  | `title`       | `string` | required    | Step card heading                    |
  | `description` | `string` | required    | Step explanation text                |
  | `iconName`    | `string` | required    | Name of Lucide icon                  |
  | `className`   | `string` | `undefined` | Custom outer styling overrides       |
- Slots / composition: Icon, step number, title, description.
- Used in: `src/features/affiliate/components/AffiliateHeroSection.tsx`

### AffiliateHeroSection

- Path: `src/features/affiliate/components/AffiliateHeroSection.tsx`
- Type: feature
- Purpose: 2-column hero split section presenting affiliate value proposition, 3-step cards, and lifestyle photo.
- LAYOUT SIGNATURE: 2-column split layout on `bg-[#FAF8F5]` (`pt-10 sm:pt-16 pb-12 sm:pb-20`): Left column (`lg:col-span-7`) contains large `h1` heading (`font-manrope text-3xl sm:text-4xl lg:text-[44px]`), descriptive paragraph, and a 2x1 grid of `AffiliateStepCard` (Step 01 & Step 02 in 2 columns on top, Step 03 spanning full-width below); Right column (`lg:col-span-5`) contains a rounded aspect-ratio container (`rounded-[24px] sm:rounded-[28px] overflow-hidden border border-neutral-200/80 shadow-[0px_10px_35px_rgba(0,0,0,0.06)]`) with lifestyle photo.
- Props / variants:
  | Prop        | Type                    | Default     | Description                          |
  | :---------- | :---------------------- | :---------- | :----------------------------------- |
  | `data`      | `AffiliateHeroDataDto`  | required    | Title, description, steps, and image |
  | `className` | `string`                | `undefined` | Custom outer styling overrides       |
- Slots / composition: Section, Container, AffiliateStepCard (3 instances), Next.js Image.
- Used in: `src/features/affiliate/components/AffiliateView.tsx`

### AffiliateInterestForm

- Path: `src/features/affiliate/components/AffiliateInterestForm.tsx`
- Type: feature
- Purpose: Expression of Interest form section with centered pill header, 3-field card, submit button, and legal disclaimer.
- LAYOUT SIGNATURE: Centered container layout on `bg-[#FAF8F5]` (`pb-16 sm:pb-24 pt-4 sm:pt-8`): Centered header with soft peach pill badge (`bg-[#FFDBCD] text-[#A53C00]`), `h2` heading (`font-manrope text-2xl sm:text-3xl lg:text-[36px]`), and subtitle; Centered white card (`max-w-4xl mx-auto rounded-[20px] sm:rounded-[24px] bg-white p-6 sm:p-10 border border-neutral-200/80 shadow-[0px_4px_25px_rgba(0,0,0,0.03)]`) with 2-column inputs for Full Name & Phone Number, 1-column input for Email Address, full-width orange submit button (`bg-[#FD640F]` with play icon `▷`), and centered disclaimer note.
- Props / variants:
  | Prop             | Type                                     | Default     | Description                                |
  | :--------------- | :--------------------------------------- | :---------- | :----------------------------------------- |
  | `data`           | `AffiliateFormDataDto`                   | required    | Form badge, titles, and disclaimer text    |
  | `onSubmitAction` | `(values) => Promise<ResponseDto>`       | `undefined` | Optional submission action callback        |
  | `className`      | `string`                                 | `undefined` | Custom outer styling overrides             |
- Slots / composition: Section, Container, controlled input fields with Lucide icons, loading/success states.
- Used in: `src/features/affiliate/components/AffiliateView.tsx`

### AffiliateView

- Path: `src/features/affiliate/components/AffiliateView.tsx`
- Type: feature
- Purpose: Master page coordinator for the Affiliate Program page.
- LAYOUT SIGNATURE: Vertical stack coordinating `AffiliateHeroSection` and `AffiliateInterestForm`.
- Props / variants:
  | Prop               | Type                                     | Default     | Description                                |
  | :----------------- | :--------------------------------------- | :---------- | :----------------------------------------- |
  | `data`             | `AffiliatePageDataDto`                   | required    | Complete affiliate page data structure     |
  | `onSubmitInterest` | `(values) => Promise<ResponseDto>`       | `undefined` | Server action or client handler            |
  | `className`        | `string`                                 | `undefined` | Custom outer styling overrides             |
- Slots / composition: AffiliateHeroSection, AffiliateInterestForm.
- Used in: `src/app/[locale]/(marketing)/affiliate/page.tsx`

### InstructorBenefitCard

- Path: `src/features/instructor/components/InstructorBenefitCard.tsx`
- Type: feature
- Purpose: Value proposition benefit card displaying top-left icon container, title, and body description.
- LAYOUT SIGNATURE: Card with `rounded-[16px] bg-white p-4 sm:p-5 border border-neutral-200/80 shadow-[0px_4px_20px_rgba(0,0,0,0.02)]`: top-left rounded container (`size-8 rounded-[8px] bg-[#FFDBCD] text-[#FD640F]`) with Lucide icon; bold `font-manrope text-sm sm:text-base` title; and `font-plus-jakarta-sans text-xs text-neutral-600` description.
- Props / variants:
  | Prop          | Type     | Default     | Description                     |
  | :------------ | :------- | :---------- | :------------------------------ |
  | `title`       | `string` | required    | Benefit card heading            |
  | `description` | `string` | required    | Benefit explanation text        |
  | `iconName`    | `string` | required    | Name of Lucide icon             |
  | `className`   | `string` | `undefined` | Custom outer styling overrides  |
- Slots / composition: Icon, title, description.
- Used in: `src/features/instructor/components/InstructorHeroSection.tsx`

### InstructorHeroSection

- Path: `src/features/instructor/components/InstructorHeroSection.tsx`
- Type: feature
- Purpose: 2-column hero split section presenting instructor mission statement, 4-benefit cards (2x2 grid), and inspirational visual.
- LAYOUT SIGNATURE: 2-column split layout on `bg-[#FAF8F5]` (`pt-10 sm:pt-16 pb-12 sm:pb-20`): Left column (`lg:col-span-7`) contains responsive `h1` heading (`font-manrope text-2xl sm:text-3xl md:text-4xl lg:text-[38px] xl:text-[44px]`), descriptive paragraph, and a 2x2 grid of `InstructorBenefitCard`; Right column (`lg:col-span-5`) contains a rounded aspect-ratio container (`rounded-[24px] sm:rounded-[28px] overflow-hidden border border-neutral-200/80 shadow-[0px_10px_35px_rgba(0,0,0,0.06)]`) with inspirational lightbulb photo.
- Props / variants:
  | Prop        | Type                     | Default     | Description                             |
  | :---------- | :----------------------- | :---------- | :-------------------------------------- |
  | `data`      | `InstructorHeroDataDto`  | required    | Title, description, benefits, and image |
  | `className` | `string`                 | `undefined` | Custom outer styling overrides          |
- Slots / composition: Section, Container, InstructorBenefitCard (4 instances), Next.js Image.
- Used in: `src/features/instructor/components/InstructorView.tsx`

### InstructorApplicationForm

- Path: `src/features/instructor/components/InstructorApplicationForm.tsx`
- Type: feature
- Purpose: 5-field application form section with centered title, speciality select, address input, submit button, and legal disclaimer.
- LAYOUT SIGNATURE: Centered container layout on `bg-[#FAF8F5]` (`pb-16 sm:pb-24 pt-4 sm:pt-8`): Centered header with `h2` heading (`font-manrope text-2xl sm:text-3xl lg:text-[36px]`) and subtitle; Centered white card (`max-w-4xl mx-auto rounded-[20px] sm:rounded-[24px] bg-white p-6 sm:p-10 border border-neutral-200/80 shadow-[0px_4px_25px_rgba(0,0,0,0.03)]`) with 2-column inputs for Full Name & Phone Number, 2-column inputs for Email Address & Area of Speciality dropdown select, full-width Address input, full-width orange submit button (`bg-[#FD640F]` with play icon `▷`), and centered disclaimer note.
- Props / variants:
  | Prop             | Type                                     | Default     | Description                             |
  | :--------------- | :--------------------------------------- | :---------- | :-------------------------------------- |
  | `data`           | `InstructorFormDataDto`                  | required    | Form titles, options, & disclaimer text |
  | `onSubmitAction` | `(values) => Promise<ResponseDto>`       | `undefined` | Optional submission action callback     |
  | `className`      | `string`                                 | `undefined` | Custom outer styling overrides          |
- Slots / composition: Section, Container, controlled inputs, select dropdown with ChevronDown, loading/success states.
- Used in: `src/features/instructor/components/InstructorView.tsx`

### InstructorView

- Path: `src/features/instructor/components/InstructorView.tsx`
- Type: feature
- Purpose: Master page coordinator for the Instructor application page.
- LAYOUT SIGNATURE: Vertical stack coordinating `InstructorHeroSection` and `InstructorApplicationForm`.
- Props / variants:
  | Prop                  | Type                                     | Default     | Description                             |
  | :-------------------- | :--------------------------------------- | :---------- | :-------------------------------------- |
  | `data`                | `InstructorPageDataDto`                  | required    | Complete instructor page data structure |
  | `onSubmitApplication` | `(values) => Promise<ResponseDto>`       | `undefined` | Server action or client handler         |
  | `className`           | `string`                                 | `undefined` | Custom outer styling overrides          |
- Slots / composition: InstructorHeroSection, InstructorApplicationForm.
- Used in: `src/app/[locale]/(marketing)/instructor/page.tsx`

### CertificateResultCard

- Path: `src/features/certificate/components/CertificateResultCard.tsx`
- Type: feature
- Purpose: Displays official cryptographic verification results for accredited MakTech students or a troubleshooting alert card if the certificate ID is not found.
- LAYOUT SIGNATURE: Conditional card layout on `bg-white` (`max-w-4xl mx-auto rounded-[20px] sm:rounded-[24px] border border-neutral-200/90 shadow-[0px_4px_30px_rgba(0,0,0,0.04)]`):
  - Verified state: Top authenticity banner (`bg-[#ECFDF3] border-b border-[#D1FADF]` with `ShieldCheck` & verified badge); Course title heading (`h2`) and Student Name with `User` icon; 4-cell metadata grid (Issue Date, Academic Standing, Instructor, Accrediting Body); Cryptographic hash strip with 1-click copyable digest; and Share Verification button.
  - Not-found state: Centered alert card with `ShieldAlert` icon badge, explanation copy with searched ID, bulleted troubleshooting guidance, and "Clear & Try Again" button.
- Props / variants:
  | Prop            | Type                     | Default     | Description                                  |
  | :-------------- | :----------------------- | :---------- | :------------------------------------------- |
  | `searchedId`    | `string`                 | required    | Query certificate ID searched by the student |
  | `found`         | `boolean`                | required    | Whether certificate exists in registry       |
  | `certificate`   | `CertificateRecordDto`   | `undefined` | Detailed accredited certificate payload      |
  | `onClearSearch` | `() => void`             | `undefined` | Callback to reset and search again           |
  | `className`     | `string`                 | `undefined` | Custom outer styling overrides               |
- Slots / composition: Verified badge, metadata grid, cryptographic hash strip, share verification button, not-found troubleshooting checklist.
- Used in: `src/features/certificate/components/VerifyCertificateView.tsx`

### CertificateHowItWorks

- Path: `src/features/certificate/components/CertificateHowItWorks.tsx`
- Type: feature
- Purpose: Educational 3-step trust & security workflow explaining how MakTech's cryptographic credential validation functions.
- LAYOUT SIGNATURE: 3-column responsive card grid inside `<Section>` + `<Container>` on `bg-[#FAF8F5]`: Centered section heading with uppercase badge (`TRUST & SECURITY`), title, and subtitle; 3 equal cards each with orange icon box (`bg-[#FD640F]/10 text-[#FD640F]`), step number badge (`01`, `02`, `03` in `text-neutral-300 font-manrope`), title, description, and footer validation standard note.
- Props / variants:
  | Prop        | Type     | Default     | Description                    |
  | :---------- | :------- | :---------- | :----------------------------- |
  | `className` | `string` | `undefined` | Custom outer styling overrides |
- Slots / composition: Section, Container, 3 trust workflow cards with Lucide icons (`Hash`, `ShieldCheck`, `Award`).
- Used in: `src/features/certificate/components/VerifyCertificateView.tsx`

### VerifyCertificateView

- Path: `src/features/certificate/components/VerifyCertificateView.tsx`
- Type: feature
- Purpose: Master coordinator component for the Certificate Verification page.
- LAYOUT SIGNATURE: Full-page layout combining dark ambient `CatalogHero` (with Credential Registry badge and live search bar), dynamic loading state, `CertificateResultCard` for search results, and `CertificateHowItWorks` trust section.
- Props / variants:
  | Prop            | Type                               | Default     | Description                         |
  | :-------------- | :--------------------------------- | :---------- | :---------------------------------- |
  | `initialQuery`  | `string`                           | `""`        | Optional query param from URL       |
  | `initialResult` | `CertificateVerificationResultDto` | `undefined` | Server-resolved verification result |
- Slots / composition: CatalogHero, CertificateResultCard, CertificateHowItWorks.
- Used in: `src/app/[locale]/(marketing)/certificate/verify/page.tsx`

### AboutHeroSection

- Path: `src/features/about/components/AboutHeroSection.tsx`
- Type: feature
- Purpose: Hero section for the About page featuring a prominent heading with italicized orange accent words, large collaborative team image, and floating dark glassmorphic metric card.
- LAYOUT SIGNATURE: Container layout on `bg-[#FAF8F5]` (`pt-10 sm:pt-14 pb-8 sm:pb-12`): Left-aligned `h1` heading (`font-manrope text-3xl sm:text-4xl md:text-5xl lg:text-[54px]`) with serif italic brand orange words; Large wide hero image (`aspect-[16/10] sm:aspect-[16/8.5] rounded-[20px] sm:rounded-[28px] overflow-hidden`) with top-right floating dark card (`w-[200px] sm:w-[240px] bg-[#121212]/90 backdrop-blur-md rounded-[16px] sm:rounded-[20px] p-4 sm:p-5`) containing 98% success rate, 500+ students learned, and "Our Story →" button.
- Props / variants:
  | Prop        | Type               | Default     | Description                    |
  | :---------- | :----------------- | :---------- | :----------------------------- |
  | `data`      | `AboutHeroDataDto` | required    | Hero headings, images, metrics |
  | `className` | `string`           | `undefined` | Custom outer styling overrides |
- Slots / composition: Section, Container, Next/Image, Next/Link.
- Used in: `src/features/about/components/AboutView.tsx`

### AboutMissionCollageSection

- Path: `src/features/about/components/AboutMissionCollageSection.tsx`
- Type: feature
- Purpose: Mission statement alongside a 5-photo asymmetric collage grid demonstrating hands-on labs, engineering collaboration, and graduate celebration.
- LAYOUT SIGNATURE: 12-column responsive asymmetric grid on `bg-[#FAF8F5]` (`pt-4 sm:pt-8 pb-14 sm:pb-20`): Left Section (`lg:col-span-7`) with bold mission headline (`font-manrope text-xl sm:text-2xl lg:text-[27px] font-bold`) spanning above two side-by-side sub-columns starting at the exact same level (Sub-col 1 Classroom photo `aspect-[4/4.8]` spanning `sm:col-span-7`, Sub-col 2 Discussion `aspect-[4/4.3]` + Collaboration `aspect-[4/2.9]` stacked spanning `sm:col-span-5`); Right Section (`lg:col-span-5`) starting level with top of headline, featuring tall Workstation photo `aspect-[4/3.6]` on top and Celebration photo `aspect-[4/1.7]` on bottom. Bottom baselines of both sections align harmoniously with zero gap beneath headline.
- Props / variants:
  | Prop        | Type                  | Default     | Description                    |
  | :---------- | :-------------------- | :---------- | :----------------------------- |
  | `data`      | `AboutMissionDataDto` | required    | Mission text & 5 collage images|
  | `className` | `string`              | `undefined` | Custom outer styling overrides |
- Slots / composition: Section, Container, Next/Image with zoom hover effect.
- Used in: `src/features/about/components/AboutView.tsx`

### AboutTeamSection

- Path: `src/features/about/components/AboutTeamSection.tsx`
- Type: feature
- Purpose: Interactive team showcase featuring an all-hands campus faculty photograph with caption overlay and 5 thumbnail carousel selectors.
- LAYOUT SIGNATURE: Centered header with uppercase eyebrow (`OUR TEAM` in `#A73300`, `font-bold tracking-[1.65px]`), 60px Manrope bold title, and Plus Jakarta Sans subtitle on `bg-[#FAF8F5]` (`py-14 sm:py-20 lg:py-24`); Featured large 16:9 image card (`aspect-[16/9] rounded-[20px] sm:rounded-[28px] lg:rounded-[36px]` with custom dual ambient shadow and `#2F312F` gradient) with bottom text overlay (Title, Subtitle, and glassmorphism pill Tag); Bottom carousel controls with 60px circular arrow buttons (`#E9E8E5`) and 5 interactive thumbnail buttons with 126px active size and orange glow indicator.
- Props / variants:
  | Prop        | Type               | Default     | Description                    |
  | :---------- | :----------------- | :---------- | :----------------------------- |
  | `data`      | `AboutTeamDataDto` | required    | Team header & member showcases |
  | `className` | `string`           | `undefined` | Custom outer styling overrides |
- Slots / composition: Section, Container, interactive state, Next/Image.
- Used in: `src/features/about/components/AboutView.tsx`

### AboutPedagogySection

- Path: `src/features/about/components/AboutPedagogySection.tsx`
- Type: feature
- Purpose: 6-card feature grid highlighting MakTech's pedagogical edge (practical learning, clear paths, flexible cadence, industry relevance, continuous feedback, growth mindset).
- LAYOUT SIGNATURE: 3-column responsive card grid inside `<Section>` + `<Container>` on `bg-[#FAF8F5]` (`py-14 sm:py-20`): Centered header with orange badge (`OUR PEDAGOGICAL EDGE`), title, and subtitle; 6 white cards (`rounded-[20px] sm:rounded-[24px] bg-white p-6 sm:p-8 border border-neutral-200/80 shadow-[0_4px_25px_rgba(0,0,0,0.02)]`), each with peach icon container (`bg-[#FFDBCD] text-[#FD640F]`), title, and description.
- Props / variants:
  | Prop        | Type                   | Default     | Description                    |
  | :---------- | :--------------------- | :---------- | :----------------------------- |
  | `data`      | `AboutPedagogyDataDto` | required    | Section titles & 6 feature items|
  | `className` | `string`               | `undefined` | Custom outer styling overrides |
- Slots / composition: Section, Container, Lucide icons (Wrench, GitFork, Clock, Award, MessageSquare, Lightbulb).
- Used in: `src/features/about/components/AboutView.tsx`

### AboutStorySection

- Path: `src/features/about/components/AboutStorySection.tsx`
- Type: feature
- Purpose: 2-column storytelling section pairing mentor coding visual with founder vision and inspirational quote.
- LAYOUT SIGNATURE: 2-column 50/50 split on `bg-[#FAF8F5]` (`py-14 sm:py-24`): Left column features mentorship coding image (`aspect-[4/3] sm:aspect-[5/4] rounded-[24px] sm:rounded-[28px]`) with floating terracotta card (`bg-[#A83800] text-white p-4 sm:p-5 rounded-[18px]` with terminal icon and "Built for Real Comprehension"); Right column features orange badge (`OUR STORY`), title (`font-manrope text-2xl sm:text-3xl lg:text-[38px]`), narrative paragraph, and Founder quote box (`bg-[#FFEDE4]/60 p-5 sm:p-6 rounded-2xl border-l-4 border-[#FD640F]`).
- Props / variants:
  | Prop        | Type                | Default     | Description                    |
  | :---------- | :------------------ | :---------- | :----------------------------- |
  | `data`      | `AboutStoryDataDto` | required    | Story narrative, quote, images |
  | `className` | `string`            | `undefined` | Custom outer styling overrides |
- Slots / composition: Section, Container, Next/Image, Terminal icon.
- Used in: `src/features/about/components/AboutView.tsx`

### AboutView

- Path: `src/features/about/components/AboutView.tsx`
- Type: feature
- Purpose: Master page coordinator for the About Us page, seamlessly stacking the 6 sections matching user specification.
- LAYOUT SIGNATURE: Vertical section stack: `AboutHeroSection` -> `AboutMissionCollageSection` -> `StatsSection` -> `AboutTeamSection` -> `AboutPedagogySection` -> `AboutStorySection`.
- Props / variants:
  | Prop        | Type               | Default     | Description                    |
  | :---------- | :----------------- | :---------- | :----------------------------- |
  | `data`      | `AboutPageDataDto` | required    | Complete about page dataset    |
  | `className` | `string`           | `undefined` | Custom outer styling overrides |
- Slots / composition: AboutHeroSection, AboutMissionCollageSection, StatsSection, AboutTeamSection, AboutPedagogySection, AboutStorySection.
- Used in: `src/app/[locale]/(marketing)/about/page.tsx`

### NotFoundAnimation

- Path: `src/components/common/NotFoundAnimation.tsx`
- Type: common
- Purpose: Branded interactive animated Lottie canvas and 3D typography centerpiece for 404 error pages.
- LAYOUT SIGNATURE: Centered animated stage with warm brand glow (`#FD640F`/`#FBD8BE` radial blur), client-side Lottie web player rendering `/animations/404-lottie.json` (pulsing radar waves, orbiting electron dots, dashed rotating ring, twinkling sparks), and bold `4 [Compass Radar] 4` typography in Manrope font (#1A1C1A to brand action gradient).
- Props / variants:
  | Prop        | Type     | Default     | Description                    |
  | :---------- | :------- | :---------- | :----------------------------- |
  | `className` | `string` | `undefined` | Custom outer styling overrides |
- Used in: `src/components/common/NotFoundView.tsx`

### NotFoundView

- Path: `src/components/common/NotFoundView.tsx`
- Type: common
- Purpose: Master 404 Not Found layout view wrapped in Section and Container with brand palette and SPA action CTAs.
- LAYOUT SIGNATURE: Centered clean page layout on warm surface `#FAF8F5`: Top pill badge (`404 • PAGE NOT FOUND`), `NotFoundAnimation` centerpiece, bold Manrope H1 heading + Plus Jakarta Sans explanation, 3 responsive action CTAs with client-side SPA transitions (Back to Home in brand action orange, Explore Courses in sleek dark, and Browse Store in white border), and support assistance footer link.
- Props / variants:
  | Prop        | Type     | Default     | Description                    |
  | :---------- | :------- | :---------- | :----------------------------- |
  | `className` | `string` | `undefined` | Custom outer styling overrides |
- Slots / composition: Section, Container, NotFoundAnimation, Link, Lucide icons (Home, BookOpen, ShoppingBag, MessageCircleQuestion).
- Used in: `src/app/[locale]/not-found.tsx`, `src/app/not-found.tsx`

### LoginForm

- Path: `src/features/auth/components/LoginForm.tsx`
- Type: feature (auth)
- Purpose: Interactive authentication form handling email/password credentials, show/hide password toggle, validation, error messaging, and submission loading state.
- LAYOUT SIGNATURE: Vertical form layout on `#FAF8F5` inputs (`h-11 sm:h-12 rounded-[10px]` with `#FE6510` focus ring): Email input with Mail icon, Password input with Lock icon and Eye/EyeOff toggle, Remember me checkbox, Forgot password link, and full-width orange submit button (`bg-brand-action rounded-[10px] shadow-hero-cta`).
- Props / variants:
  | Prop                  | Type                                              | Default     | Description                                           |
  | :-------------------- | :------------------------------------------------ | :---------- | :---------------------------------------------------- |
  | `className`           | `string`                                          | `undefined` | Custom outer styling overrides                        |
  | `externalCredentials` | `{ email: string; password: string } \| null`     | `undefined` | Optional credentials pre-filled from demo role clicks |
  | `onSuccess`           | `(redirectTo: string) => void`                    | `undefined` | Optional custom post-login redirect handler           |
- Slots / composition: Mail, Lock, Eye, EyeOff, Loader2, ArrowRight Lucide icons, Next-Intl translations.
- Used in: `src/features/auth/components/LoginView.tsx`

### DemoRoleSelector

- Path: `src/features/auth/components/DemoRoleSelector.tsx`
- Type: feature (auth)
- Purpose: Quick 1-click demo role selector enabling testers and prospective users to authenticate instantly into Student, Instructor, Affiliate, or Admin dashboards.
- LAYOUT SIGNATURE: Centered section on `bg-[#FAF8F5]` (`gap-3.5 sm:gap-4`): Pill badge (`QUICK 1-CLICK DEMO ACCESS`) with Sparkles icon; 2x2 responsive card grid featuring 4 roles (Student with `GraduationCap`, Instructor with `UserCheck`, Affiliate with `TrendingUp`, Admin with `ShieldCheck`), each with role badge, email handle, 1-click login button, and autofill helper button.
- Props / variants:
  | Prop                  | Type                                                 | Default     | Description                                            |
  | :-------------------- | :--------------------------------------------------- | :---------- | :----------------------------------------------------- |
  | `className`           | `string`                                             | `undefined` | Custom outer styling overrides                         |
  | `onSelectCredentials` | `(credentials: { email: string; password: string })` | `undefined` | Callback to populate input fields in the adjacent form |
- Slots / composition: Lucide role icons (GraduationCap, UserCheck, TrendingUp, ShieldCheck, Sparkles, Loader2), Next.js router.
- Used in: `src/features/auth/components/LoginView.tsx`

### LoginView

- Path: `src/features/auth/components/LoginView.tsx`
- Type: feature (auth)
- Purpose: Master portal login page view encapsulated within Section and Container with brand palette, LoginForm, and DemoRoleSelector.
- LAYOUT SIGNATURE: Centered page layout on warm surface `#FAF8F5`: Top pill badge (`PORTAL AUTHENTICATION`), bold Manrope H1 heading + Plus Jakarta Sans explanation, centered white card (`rounded-[20px] sm:rounded-[24px] border border-neutral-200/80 shadow-[0px_4px_30px_rgba(0,0,0,0.03)] p-5 sm:p-9 max-w-xl mx-auto`) hosting `LoginForm`, subtle divider, `DemoRoleSelector`, and bottom card footer with Sign Up Free CTA (`/signup`) and Help Desk support link.
- Props / variants:
  | Prop        | Type     | Default     | Description                    |
  | :---------- | :------- | :---------- | :----------------------------- |
  | `className` | `string` | `undefined` | Custom outer styling overrides |
- Slots / composition: Section, Container, AuthProvider, LoginForm, DemoRoleSelector, Link, UserPlus, MessageCircleQuestion icons.
- Used in: `src/app/[locale]/(marketing)/login/page.tsx`

### RegisterForm

- Path: `src/features/auth/components/RegisterForm.tsx`
- Type: feature (auth)
- Purpose: Minimal student signup — name, email, BD mobile (`01XXXXXXXXX`), password, confirm password; auto-login on success.
- LAYOUT SIGNATURE: Same field chrome as `LoginForm` (`#FAF8F5` inputs, `#FE6510` focus, orange full-width CTA); phone digits-only with locked `01` prefix and exact 11 length.
- Used in: `RegisterView`.

### RegisterView

- Path: `src/features/auth/components/RegisterView.tsx`
- Type: feature (auth)
- Purpose: Student registration page matching login visual language (no demo roles).
- LAYOUT SIGNATURE: `#FAF8F5` Section → badge → Manrope H1 → white `max-w-xl` card → `RegisterForm` → footer (sign in + help).
- Used in: `src/app/[locale]/(marketing)/signup/page.tsx`

### DashboardSidebar

- Path: `src/components/dashboard/DashboardSidebar.tsx`
- Type: layout
- Purpose: Primary application dashboard sidebar with dark background (#1A1A1A), active item styling with #292522 fill and 4px #FD640F left border, role-driven navigation config object, bottom user badge, and mobile drawer support.
- LAYOUT SIGNATURE: Fixed/sticky dark sidebar on `#1A1A1A` (`w-72 lg:w-68 xl:w-72 p-4 flex flex-col justify-between`): Top brand logo, uppercase section title (e.g. `STUDENT NAVIGATION`), active item matching exact Figma spec (`bg-[#292522] border-l-4 border-[#FD640F] rounded-[8px] px-2 py-3 text-white font-plus-jakarta-sans text-base leading-6`) supporting exact paths and nested subroutes (e.g. course learning, watching, quiz under My Courses), inactive items (`text-neutral-400 hover:text-white hover:bg-white/5 rounded-[8px]`), and bottom user profile tile with avatar initials, role badge, and Log Out button.
- Props / variants:
  | Prop          | Type       | Default     | Description                                |
  | :------------ | :--------- | :---------- | :----------------------------------------- |
  | `currentRole` | `UserRole` | required    | Active dashboard role (student, instructor, affiliate, admin) |
  | `isOpen`      | `boolean`  | `false`     | Mobile drawer open state                   |
  | `onClose`     | `() => void` | `undefined` | Mobile drawer close handler                |
  | `className`   | `string`   | `undefined` | Custom outer styling overrides             |
- Slots / composition: BrandLogo, Lucide icons (Layers, FolderGit2, TrendingUp, Award, Users, MessageSquare, Sparkles, BookMarked, Bell, LogOut, X).
- Used in: `src/components/dashboard/DashboardLayout.tsx`

### DashboardLayout

- Path: `src/components/dashboard/DashboardLayout.tsx`
- Type: layout
- Purpose: Universal master dashboard layout used across all 4 roles with dark left sidebar (#1A1A1A), light off-white right outlet (#F7F7F5), mobile top bar, and role auto-detection.
- LAYOUT SIGNATURE: 2-column dashboard layout: Left fixed/sticky sidebar on `#1A1A1A` and Right outlet on `#F7F7F5` (`flex-1 min-h-screen overflow-y-auto`); includes responsive mobile header with hamburger drawer toggle on `< lg`.
- Props / variants:
  | Prop        | Type        | Default     | Description                                           |
  | :---------- | :---------- | :---------- | :---------------------------------------------------- |
  | `children`  | `ReactNode` | required    | Child dashboard page content                          |
  | `role`      | `UserRole`  | `undefined` | Optional explicit role override (auto-detected by URL) |
  | `className` | `string`    | `undefined` | Custom outer styling overrides                        |
- Slots / composition: DashboardSidebar, BrandLogo, Menu icon, AuthProvider.
- Used in: `src/app/[locale]/(dashboard)/layout.tsx`

### AdminDashboardOverviewView

- Path: `src/features/admin/components/AdminDashboardOverviewView.tsx`
- Type: feature
- Purpose: Admin HQ overview with greeting, 10 KPI metric cards, revenue chart and course-type donut (both via shared cards), and recent platform activity feed.
- LAYOUT SIGNATURE: Full-width `min-w-0` stack on `#F7F7F5` (`flex flex-col gap-7 sm:gap-8`): (1) Manrope greeting `text-2xl sm:text-3xl font-bold` + Plus Jakarta subtitle; (2) 10 metric cards in `grid-cols-2 sm:grid-cols-3 xl:grid-cols-5` (3-up through lg to avoid overflow beside sidebar) with peach icon tiles; (3) charts row stacks until `xl:grid-cols-3` — `AdminRevenueOverviewCard` (`xl:col-span-2`) + `AdminCourseTypeCard`; (4) Recent activity list card.
- Props / variants:
  | Prop        | Type                        | Default                       | Description              |
  | :---------- | :-------------------------- | :---------------------------- | :----------------------- |
  | `data`      | `AdminDashboardOverviewDto` | `ADMIN_DASHBOARD_MOCK_DATA`   | Overview dataset         |
  | `className` | `string`                    | `undefined`                   | Outer styling overrides  |
- Slots / composition: Lucide icons, Link from `@/i18n/navigation`, `AdminRevenueOverviewCard`, `AdminCourseTypeCard`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/page.tsx`

### AdminCourseDetailsView

- Path: `src/features/admin/components/AdminCourseDetailsView.tsx`
- Type: feature
- Purpose: Admin manage-course-details screen with Details/Students/Classes tabs. Reuses the **same** public course section components; composition matches admin Figma (not marketing sticky-sidebar layout).
- LAYOUT SIGNATURE: Dashboard stack on `#F7F7F5`: (1) Manrope `text-xl sm:text-2xl` heading + subtitle (Students → Enrolled Students; Classes → Class Overview); (2) pill tabs; (3) Details — continuous 2-col via `CourseDetailsHero` from `xl`; Students → `AdminCourseEnrolledStudentsTab`; Classes → reused `InstructorCourseModulesView` (`variant="admin"`, View CTAs, no back link).
- Props / variants:
  | Prop        | Type               | Default     | Description            |
  | :---------- | :----------------- | :---------- | :--------------------- |
  | `course`    | `CourseDetailsDto` | required    | Course details payload |
  | `className` | `string`           | `undefined` | Outer styling          |
- Slots / composition: Extended `CourseDetailsHero` / `CourseStickyCard`, `AdminCourseEnrolledStudentsTab`, public course detail sections.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/courses/[slug]/page.tsx`

### AdminCourseEnrolledStudentsTab

- Path: `src/features/admin/components/AdminCourseEnrolledStudentsTab.tsx`
- Type: feature
- Purpose: Admin course-details Students tab — enrolled roster table matching Figma (Student, Email, Enrolled, Progress, Attendance, Status, Action).
- LAYOUT SIGNATURE: Filter row (search by name/email + status select All/Active/Inactive) above white `rounded-[12px]` card: peach `#FFF2EB` header row; body rows with orange progress bar on `#EEEEEE`, `Badge` success/danger status, orange `View` + Eye CTA; footer `#F2F0ED` with “Showing X to Y of Z results” + common `<Pagination />` when total pages > 1 (7/page). Typography scaled to dashboard (not Figma 20px/40px).
- Props / variants:
  | Prop        | Type                         | Default                           | Description        |
  | :---------- | :--------------------------- | :-------------------------------- | :----------------- |
  | `students`  | `AdminEnrolledStudentDto[]`  | `ADMIN_COURSE_ENROLLED_STUDENTS`  | Roster rows        |
  | `pageSize`  | `number`                     | `7`                               | Rows per page      |
  | `className` | `string`                     | `undefined`                       | Outer styling      |
- Slots / composition: Reuses `Badge` + common `Pagination`; mirrors Instructor Students table anatomy with Email instead of Course.
- Used in: `src/features/admin/components/AdminCourseDetailsView.tsx`

### AdminCourseFormView

- Path: `src/features/admin/components/AdminCourseFormView.tsx`
- Type: feature
- Purpose: Admin Create / Edit Course multi-step wizard — step 1 details, step 2 modules, step 3 tools/instructor/certificate/review.
- LAYOUT SIGNATURE: Shared header + step switch (1→2→3). Step 3 uses `AdminCourseExtrasStep` with Draft/Upload finish.
- Props / variants:
  | Prop            | Type                         | Default     | Description              |
  | :-------------- | :--------------------------- | :---------- | :----------------------- |
  | `mode`          | `"create" \| "edit"`         | `"create"`  | Heading copy variant     |
  | `initialValues` | `AdminCourseFormInitialValues` | `undefined` | Prefill for edit mode  |
  | `className`     | `string`                     | `undefined` | Outer styling            |
- Slots / composition: `AdminCourseModulesStep`, `AdminCourseExtrasStep`, `RichTextEditor`, `FileDropzone`, pickers.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/courses/new/page.tsx`, `src/app/[locale]/(dashboard)/admin/dashboard/courses/[slug]/edit/page.tsx`

### AdminCourseExtrasStep

- Path: `src/features/admin/components/AdminCourseExtrasStep.tsx`
- Type: feature
- Purpose: Create Course step 3 — tools logos, instructor info, certificate image, add review, Draft/Upload.
- LAYOUT SIGNATURE: Tools row (logo tiles `#F3EFED` + peach `Upload Other`); instructor 2-col name/profession + `FileDropzone`; certificate `FileDropzone`; `#F8FAFC` review card with `StarRating` + textarea + Submit; footer Back + Draft + Upload.
- Props / variants:
  | Prop       | Type         | Description            |
  | :--------- | :----------- | :--------------------- |
  | `onBack`   | `() => void` | Return to modules step |
  | `onDraft`  | `() => void` | Save draft finish      |
  | `onUpload` | `() => void` | Publish finish         |
- Used in: `src/features/admin/components/AdminCourseFormView.tsx`

### AdminCourseModulesStep

- Path: `src/features/admin/components/AdminCourseModulesStep.tsx`
- Type: feature
- Purpose: Create Course step 2 — curriculum-style modules with one ordered item list (class→class→resource→…). Free/recorded omit assignments; class video + resource upload/link; quiz uses shared `QuizQuestionsBuilder`.
- LAYOUT SIGNATURE: Cream module card (`#F3F0EC`) with dark number badge + name + live summary counts; white stacked item rows in order; Add class/resource/(assignment)/quiz appends to the same list (assignment hidden for free/recorded); class rows show `TimePicker` start/end for live/offline, or Upload/Share-link + `FileDropzone`/URL for free/recorded; resource rows always include Upload/Share-link + file dropzone/URL; free/recorded quiz embeds `QuizQuestionsBuilder`; trash removes item/module; orange Add module + Back/Next.
- Props / variants:
  | Prop         | Type                              | Default | Description                                      |
  | :----------- | :-------------------------------- | :------ | :----------------------------------------------- |
  | `modules`    | `CourseModuleDraft[]`             | —       | Module drafts                                    |
  | `onChange`   | `(modules) => void`               | —       | Update modules                                   |
  | `courseType` | `string`                          | `""`    | `free`/`recorded` → video + no assignment        |
  | `onBack`     | `() => void`                      | —       | Return to step 1                                 |
  | `onNext`     | `() => void`                      | —       | Advance wizard                                   |
  | `onDraft`    | `() => void`                      | —       | Save as draft / exit wizard                      |
- Used in: `src/features/admin/components/AdminCourseFormView.tsx`

### AdminStudentManagementView

- Path: `src/features/admin/components/AdminStudentManagementView.tsx`
- Type: feature
- Purpose: Admin Student Management — KPI strip, top search + course/status filters, peach-header roster table, common `<Pagination />`; View opens Student Details (`StudentProgressView` admin variant).
- LAYOUT SIGNATURE: Full-width stack (`flex flex-col gap-6 sm:gap-7`) on `#F7F7F5`: (1) Manrope `text-xl sm:text-2xl font-bold` heading + Plus Jakarta subtitle; (2) 4 KPI cards (`grid-cols-2 sm:grid-cols-4`, `rounded-[13px] border-[#E8E9ED]`); (3) filter bar — search + course select + status select + Reset; (4) white table (`#FFF2EB` header, `#E4E4E4` dividers) with View → `/admin/dashboard/students/[id]`; (5) `#F2F0ED` footer with showing-results + common `<Pagination />` (6/page).
- Props / variants:
  | Prop        | Type                         | Default                      | Description             |
  | :---------- | :--------------------------- | :--------------------------- | :---------------------- |
  | `data`      | `AdminStudentManagementDto`  | `ADMIN_STUDENTS_MOCK_DATA`   | Stats + roster          |
  | `className` | `string`                     | `undefined`                  | Outer styling overrides |
- Slots / composition: common `Pagination`, `Badge`, Lucide `Search`/`Eye`/`Users`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/students/page.tsx`

### AdminInstructorManagementView

- Path: `src/features/admin/components/AdminInstructorManagementView.tsx`
- Type: feature
- Purpose: Admin Instructor Management — header + Add Instructor CTA (opens Add New Instructor modal), KPI strip, search + status filters, peach-header roster table with Active/Suspend badges, ⋮ action menu (See Details / Suspend / Delete), common `<Pagination />` (6/page).
- LAYOUT SIGNATURE: Full-width stack (`flex flex-col gap-6 sm:gap-7`) on `#F7F7F5`: (1) header row — Manrope `text-xl sm:text-2xl font-bold` title + Plus Jakarta subtitle + orange Add Instructor CTA (`#FD640F`, inset shadow) → `AdminAddInstructorModal`; (2) 4 KPI cards (`grid-cols-2 sm:grid-cols-4`, `rounded-[13px] border-[#E8E9ED]`) — Total / Active / Suspended / New this month; (3) filter bar — search (name/email/phone) + status select + Reset; (4) white table (`#FFF2EB` header) columns Name / Email / Phone / Assigned Course / Status / Action; (5) Action = `MoreVertical` menu — See Details (orange) → `/admin/dashboard/instructors/[id]`, Suspend toggles status, Delete opens SweetAlert2 confirm then removes row; (6) `#F2F0ED` footer with showing-results + common `<Pagination />`.
- Props / variants:
  | Prop        | Type                            | Default                         | Description             |
  | :---------- | :------------------------------ | :------------------------------ | :---------------------- |
  | `data`      | `AdminInstructorManagementDto`  | `ADMIN_INSTRUCTORS_MOCK_DATA`   | Stats + instructor roster |
  | `className` | `string`                        | `undefined`                     | Outer styling overrides |
- Slots / composition: `AdminAddInstructorModal`, SweetAlert2 delete confirm, common `Pagination`, `Badge` (`success`/`danger`), Lucide `Plus`/`MoreVertical`/`Users`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/instructors/page.tsx`

### AdminAffiliateManagementView

- Path: `src/features/admin/components/AdminAffiliateManagementView.tsx`
- Type: feature
- Purpose: Admin Affiliate Management — header, KPI strip, search + status filter, common `DataTable` roster with New/Active/Suspended badges, ⋮ action menu (See Details / Suspend / Delete), common `<Pagination />` (7/page). Typography matches Admin Instructor Management.
- LAYOUT SIGNATURE: Full-width stack (`flex flex-col gap-6 sm:gap-7`) on `#F7F7F5`: (1) Manrope `text-xl sm:text-2xl font-bold` title + Plus Jakarta subtitle (no CTA); (2) 4 KPI cards (`grid-cols-2 sm:grid-cols-4`, `rounded-[13px] border-[#E8E9ED]`) — Total affiliates / Referred sales / Total commission / Pending withdrawals; (3) filter bar matching Instructor Management — search (`flex-1`) + status select (`sm:w-[166px]`) + Reset, with `border-b border-[#E8E9ED] pb-4`; (4) `DataTable` columns Name (+ small "(Instructor|Affiliate)") / Email / Phone / Promo Name / Discount / Commission / Status / Action; (5) Action = `MoreVertical` menu (opens upward on last rows) — See Details (orange), Suspend/Activate toggle, Delete → SweetAlert2 confirm; (6) `#F2F0ED` footer with showing-results + common `<Pagination />`.
- Props / variants:
  | Prop        | Type                           | Default                        | Description             |
  | :---------- | :----------------------------- | :----------------------------- | :---------------------- |
  | `data`      | `AdminAffiliateManagementDto`  | `ADMIN_AFFILIATES_MOCK_DATA`   | Stats + affiliate roster |
  | `className` | `string`                       | `undefined`                    | Outer styling overrides |
- Slots / composition: common `DataTable`, common `Pagination`, `Badge` (`pending`/`success`/`danger`), SweetAlert2, Lucide `MoreVertical`/`Users`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/affiliates/page.tsx`

### AdminAffiliateDetailsView

- Path: `src/features/admin/components/AdminAffiliateDetailsView.tsx`
- Type: feature
- Purpose: Admin Affiliate Details — heading, profile row (name + promo-code pill, email / phone / joined), Discount & Commission percent selects (0–50% in 5% steps, local state), and a Referral Details table (course name, price, discount, commission) via common `DataTable`.
- LAYOUT SIGNATURE: Full-width stack (`flex flex-col gap-6 sm:gap-7`) on `#F7F7F5`: (1) Manrope `text-xl sm:text-2xl` heading + subtitle; (2) row `flex-col sm:flex-row sm:justify-between` — left: name (`font-manrope text-lg sm:text-xl`) + `Badge variant="action"` promo pill, then wrapped icon row (Mail / Phone / CalendarDays); right: two labelled selects (`h-10 w-28 rounded-[8px] border-[#E8E9ED]`); (3) `Referral Details` heading (`font-manrope text-base sm:text-lg`) + `DataTable` with `tableClassName="min-w-0"` (no footer / pagination).
- Props / variants:
  | Prop        | Type                          | Default  | Description             |
  | :---------- | :---------------------------- | :------- | :---------------------- |
  | `data`      | `AdminAffiliateDetailsDto`    | required | Affiliate + referral courses |
  | `className` | `string`                      | `undefined` | Outer styling overrides |
- Slots / composition: common `DataTable`, `Badge` (`action`), Lucide `Mail`/`Phone`/`CalendarDays`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/affiliates/[id]/page.tsx`

### AdminUpsellOffersView

- Path: `src/features/admin/components/AdminUpsellOffersView.tsx`
- Type: feature
- Purpose: Admin Checkout Upsell Offers — manage “buy from category/course → offer another course at ৳X” rules shown at checkout. Header + Create CTA, search + status filter + Reset, `DataTable` (Trigger / Offer Course / Original / Upsell / Discount / Status / Action) with ⋮ menu (Edit / Active / Disabled / Delete), Create/Edit modal.
- LAYOUT SIGNATURE: Full-width stack (`flex flex-col gap-6 sm:gap-7`) on `#F7F7F5`: (1) header — Manrope title + subtitle, orange Create CTA; (2) filter bar — search + status select + Reset (`border-b border-[#E8E9ED]`); (3) `DataTable` with common pagination (7/page); (4) shared `Modal` form for create/edit.
- Props / variants:
  | Prop        | Type                            | Default                         | Description        |
  | :---------- | :------------------------------ | :------------------------------ | :----------------- |
  | `data`      | `AdminUpsellOfferManagementDto` | `ADMIN_UPSELL_OFFERS_MOCK_DATA` | Offers + options   |
  | `className` | `string`                        | `undefined`                     | Outer styling      |
- Slots / composition: `DataTable`, `RowActionMenu`, `Badge`, `AdminUpsellOfferFormModal`, SweetAlert2 delete confirm, Lucide `Plus`/`Search`/`Sparkles`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/upsell-offers/page.tsx`

### AdminUpsellOfferFormModal

- Path: `src/features/admin/components/AdminUpsellOfferFormModal.tsx`
- Type: feature
- Purpose: Create/Edit checkout upsell rule — trigger type (category/course), trigger select, offer course, original + discounted prices, status.
- LAYOUT SIGNATURE: Shared `Modal` (`max-w-lg`) → trigger type toggle (2-col) → conditional trigger select → offer course select → price row → discount preview → status → Cancel/Save.
- Props / variants:
  | Prop             | Type                              | Default  | Description              |
  | :--------------- | :-------------------------------- | :------- | :----------------------- |
  | `open`           | `boolean`                         | required | Dialog visibility        |
  | `mode`           | `"create" \| "edit"`              | required | Form mode                |
  | `initialOffer`   | `AdminUpsellOfferDto \| null`     | optional | Prefill when editing     |
  | `courseOptions`  | `AdminUpsellCourseOptionDto[]`    | required | Course select options    |
  | `categoryOptions`| `AdminUpsellCategoryOptionDto[]`  | required | Category select options  |
  | `onClose`        | `() => void`                      | required | Dismiss                  |
  | `onSave`         | `(offer) => void`                 | required | Persist handler          |
- Slots / composition: `Modal`, `Button`.
- Used in: `AdminUpsellOffersView`

### AdminPromoCodeManagementView

- Path: `src/features/admin/components/AdminPromoCodeManagementView.tsx`
- Type: feature
- Purpose: Admin Promo Code Management — header + Create Promo Code CTA, search + status & expiry filters + Reset (matches Instructor/Affiliate filter bar), common `DataTable` roster (Code / Discount Type / Discount Value / Status / Expiry Date / Action) with Active/Disabled/Expired badges, ⋮ action menu (See Details / Edit / Delete + Status switch), common `<Pagination />` (7/page).
- LAYOUT SIGNATURE: Full-width stack (`flex flex-col gap-6 sm:gap-7`) on `#F7F7F5`: (1) header row — Manrope `text-xl sm:text-2xl` title + subtitle, orange `#FD640F` Create Promo Code CTA (`h-11`, inset shadow); (2) filter bar matching Instructor Management — search (`flex-1`, code/name/category) + status select + expiry select (`sm:w-[166px]` each) + Reset, with `border-b border-[#E8E9ED] pb-4`; (3) `DataTable` with `#FFF2EB` header; (4) `#F2F0ED` footer with showing-results + common `<Pagination />`.
- Props / variants:
  | Prop        | Type                            | Default                      | Description             |
  | :---------- | :------------------------------ | :--------------------------- | :---------------------- |
  | `data`      | `AdminPromoCodeManagementDto`   | `ADMIN_PROMO_CODES_MOCK_DATA` | Promo code roster      |
  | `className` | `string`                        | `undefined`                  | Outer styling overrides |
- Slots / composition: common `DataTable`, common `Pagination`, common `AnchoredMenu` (row menu panel, portalled so the table never shows a scrollbar), `Badge` (`success`/`danger`/grey `default`), SweetAlert2 delete confirm, Lucide `Plus`/`MoreVertical`/`Ticket`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/promo-codes/page.tsx`

### AdminPromoCodeDetailsModal

- Path: `src/features/admin/components/AdminPromoCodeDetailsModal.tsx`
- Type: feature
- Purpose: Promo Code Details modal opened from the list's "See Details" — name, discount type/value, expiry (numeric date), applicable category, applicable course chips, and "Update Order Status" toggles (Active / Disabled / Expiry) that update the promo's status in the parent list.
- LAYOUT SIGNATURE: Fixed blur overlay (`bg-[rgba(17,24,39,0.64)] backdrop-blur-[3px]`) → white card (`max-w-md rounded-[8px]`): (1) header — Manrope title + close X; (2) name block with Tag icon label and bold Manrope name; (3) `dl` rows (label left grey, value right dark); (4) course chips (`rounded-full bg-[#EEF0F3]`); (5) "Update Order Status" with three toggles — selected `#FD640F` filled, others `#FFF2EB`.
- Props / variants:
  | Prop             | Type                                   | Default  | Description                       |
  | :--------------- | :------------------------------------- | :------- | :-------------------------------- |
  | `promo`          | `AdminManagedPromoCodeDto \| null`     | required | Promo to show; renders nothing when null |
  | `onClose`        | `() => void`                           | required | Dismiss (X, overlay, Escape)      |
  | `onStatusChange` | `(id, status) => void`                 | required | Status toggle handler             |
  | `className`      | `string`                               | `undefined` | Overlay overrides              |
- Slots / composition: Lucide `Tag`/`X`; no shared modal primitive exists, so the overlay/dialog pattern mirrors `AdminAddInstructorModal`.
- Used in: `AdminPromoCodeManagementView`

### AdminCreatePromoCodeView

- Path: `src/features/admin/components/AdminCreatePromoCodeView.tsx`
- Type: feature
- Purpose: Create Promo Code form — back link, Promo Code input, Discount Type toggle (Percentage / Fixed), Expiry Date (shared `DatePicker`) + Discount Value with `%`/`$` suffix, Applicable Category select, Applicable Course select that adds removable chips.
- LAYOUT SIGNATURE: Full-width stack (`flex flex-col gap-6 sm:gap-7`) on `#F7F7F5`: (1) orange `#FD640F` back link with ArrowLeft; (2) Manrope `text-xl sm:text-2xl` heading; (3) field stack (`gap-5`) — full-width code input, 2-column discount type toggle (`grid-cols-2`, selected `border-[#FD640F] bg-[#FFF2EB]`), `sm:grid-cols-2` expiry/value row, full-width category select, course select + chip list (`rounded-full bg-[#EEF0F3]`).
- Props / variants:
  | Prop        | Type     | Default     | Description             |
  | :---------- | :------- | :---------- | :---------------------- |
  | `className` | `string` | `undefined` | Outer styling overrides |
- Slots / composition: `DatePicker` (ui), `Link`, Lucide `ArrowLeft`/`X`. No save action yet (not in design); state is local.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/promo-codes/new/page.tsx`

### AdminCategoryManagementView

- Path: `src/features/admin/components/AdminCategoryManagementView.tsx`
- Type: feature
- Purpose: Admin Categories settings — page heading/subtitle and a "Category" card with an "Add Category" CTA and removable course category chips (trash icon confirms via SweetAlert2 before removal).
- LAYOUT SIGNATURE: Stack (`flex flex-col gap-6 sm:gap-7`): (1) heading block — Manrope `text-xl sm:text-2xl` h1 + subtitle; (2) bordered white card (`rounded-[13px] border-[#E8E9ED] p-4 sm:p-5`) — title row `justify-between` (h2 left, orange `h-9` CTA right) → wrapping chip list (`flex flex-wrap gap-2`, `rounded-[6px] bg-[#EEF0F3]`).
- Props / variants:
  | Prop        | Type                             | Default                       | Description             |
  | :---------- | :------------------------------- | :---------------------------- | :---------------------- |
  | `data`      | `AdminCategoryManagementDto`     | `ADMIN_CATEGORIES_MOCK_DATA`  | Category list           |
  | `className` | `string`                         | `undefined`                   | Outer styling overrides |
- Slots / composition: Lucide `Trash2`; SweetAlert2 confirm/success dialogs (same as promo list); "Add Category" opens `AdminAddCategoryModal`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/categories/page.tsx`

### AdminAddCategoryModal

- Path: `src/features/admin/components/AdminAddCategoryModal.tsx`
- Type: feature
- Purpose: "Add Category" modal — one required Category Name field (duplicates blocked, case-insensitive) with Cancel / Add actions. Closes via X, overlay click, Escape. Form resets on every reopen.
- LAYOUT SIGNATURE: Fixed blur overlay (`bg-[rgba(17,24,39,0.64)] backdrop-blur-[3px]`) → white card (`max-w-md rounded-[8px]`): (1) header — Manrope title + close X, bottom border; (2) form — labelled text input (`h-10 rounded-[8px] border-[#C0C0C0]`, red border + alert text on duplicate); (3) footer — right-aligned Cancel (outlined) + Add (orange `#FD640F`, disabled until valid). Same shell as `AdminAddInstructorModal`.
- Props / variants:
  | Prop            | Type                   | Default     | Description                              |
  | :-------------- | :--------------------- | :---------- | :--------------------------------------- |
  | `isOpen`        | `boolean`              | required    | Renders nothing when false               |
  | `onClose`       | `() => void`           | required    | Dismiss handler                          |
  | `onSave`        | `(name: string) => void` | required  | Called with the trimmed name             |
  | `existingNames` | `string[]`             | `[]`        | Names to reject as duplicates            |
  | `className`     | `string`               | `undefined` | Overlay overrides                        |
- Used in: `AdminCategoryManagementView`

### StatTile

- Path: `src/components/common/StatTile.tsx`
- Type: common
- Purpose: Admin KPI tile — small label above a bold number. Optional `icon` renders top-right in brand orange.
- LAYOUT SIGNATURE: Fixed `h-20` white card (`rounded-[13px] border-[#E8E9ED] p-3.75`), vertical `justify-between`: label (`text-xs sm:text-sm font-semibold text-[#697386]`) → value (`font-manrope text-lg sm:text-[21px] font-extrabold`). With `icon`, label and icon share a top row (`justify-between`). Sits in a `grid-cols-2 sm:grid-cols-4` row (or `2xl:grid-cols-7` on analytics).
- Props / variants:
  | Prop        | Type        | Default     | Description                                   |
  | :---------- | :---------- | :---------- | :-------------------------------------------- |
  | `label`     | `string`    | required    | Caption above the value                       |
  | `value`     | `string`    | required    | Pre-formatted value                           |
  | `icon`      | `ReactNode` | `undefined` | Optional top-right icon (orange, `aria-hidden`) |
  | `className` | `string`    | `undefined` | Outer styling overrides                       |
- Used in: `AdminAffiliateManagementView`, `AdminEbookStoreView`, `AdminAnalyticsView` (with icons)

### AdminRevenueOverviewCard

- Path: `src/features/admin/components/AdminRevenueOverviewCard.tsx`
- Type: feature
- Purpose: "Revenue Overview" card — period select (This year / This month), monthly course vs store revenue Recharts `LineChart`, sticky Y-axis price labels, and legend. Optional heading/legend props allow affiliate Overview to reuse as “Commission Earnings”.
- LAYOUT SIGNATURE: White `rounded-[14px]` card (`p-4 sm:p-5 lg:p-6`) → header row (heading + period select) → chart block (`h-55 sm:h-60 lg:h-65`) with sticky left price column and horizontally scrollable plot (`w-150 sm:w-170` below xl, fluid `xl:w-auto`) → centred legend row.
- Props / variants:
  | Prop              | Type                     | Default     | Description                                      |
  | :---------------- | :----------------------- | :---------- | :----------------------------------------------- |
  | `points`          | `AdminRevenuePointDto[]` | required    | Monthly course + store revenue                   |
  | `className`       | `string`                 | `undefined` | Outer styling (e.g. `xl:col-span-2`)             |
  | `heading`         | `string`                 | admin i18n  | Optional title override (affiliate Commission)   |
  | `chartAria`       | `string`                 | admin i18n  | Optional chart aria-label                        |
  | `courseLegend`    | `string`                 | admin i18n  | Optional Course Revenue legend                   |
  | `storeLegend`     | `string`                 | admin i18n  | Optional Store Revenue legend                    |
  | `thisYearLabel`   | `string`                 | admin i18n  | Optional period option                            |
  | `thisMonthLabel`  | `string`                 | admin i18n  | Optional period option                            |
  | `periodLabel`     | `string`                 | admin i18n  | Optional select sr-only label                    |
- Slots / composition: Recharts (`LineChart`, `Line`, `XAxis`, `YAxis`, `Tooltip`), `ChevronDown`; translations from `adminDashboard.revenue.*` (overridable).
- Used in: `AdminDashboardOverviewView` (`xl:col-span-2`), `AdminAnalyticsView` (`xl:col-span-2`), `AffiliateOverviewView`

### AdminCourseTypeCard

- Path: `src/features/admin/components/AdminCourseTypeCard.tsx`
- Type: feature
- Purpose: "Course type distribution" card — Recharts donut with a centre "Paid enrollments" value and a colour legend with percentages.
- LAYOUT SIGNATURE: White `rounded-[14px]` card → heading block with bottom border → donut (`h-42 max-w-50`, centred, centre overlay) → legend list (`size-2` colour dot · label · percent).
- Props / variants:
  | Prop                  | Type                          | Default     | Description                        |
  | :-------------------- | :---------------------------- | :---------- | :--------------------------------- |
  | `slices`              | `AdminCourseTypeSliceDto[]`   | required    | Course-type shares and colours     |
  | `paidEnrollmentsValue`| `string`                      | required    | Centre value, e.g. `"18.4K"`       |
  | `className`           | `string`                      | `undefined` | Outer styling overrides            |
- Slots / composition: Recharts (`PieChart`, `Pie`, `Cell`), translations from `adminDashboard.courseTypes.*`.
- Used in: `AdminDashboardOverviewView`, `AdminAnalyticsView`

### AdminAnalyticsView

- Path: `src/features/admin/components/AdminAnalyticsView.tsx`
- Type: feature
- Purpose: Admin analytics page — "Your business at a glance" heading, 7 headline stat tiles with icons, revenue line chart, course-type donut, top products, category performance, affiliate performance, and promo effectiveness.
- LAYOUT SIGNATURE: Stack on `#F7F7F5` (`flex flex-col gap-6 sm:gap-7`, Plus Jakarta base): (1) Manrope heading `text-xl sm:text-2xl font-bold` + subtitle `text-xs sm:text-sm` (matches Book Orders / Instructor Management); (2) 7 `StatTile`s in `grid-cols-2 sm:grid-cols-4 2xl:grid-cols-7`; (3) charts row `grid-cols-1 xl:grid-cols-3` — `AdminRevenueOverviewCard` (`xl:col-span-2`) + `AdminCourseTypeCard`; (4) `lg:grid-cols-2` — `AdminTopProductsCard` + `AdminCategoryPerformanceCard`; (5) `lg:grid-cols-2` — `AdminAffiliatePerformanceCard` + `AdminPromoEffectivenessCard`.
- Props / variants:
  | Prop        | Type                | Default                       | Description          |
  | :---------- | :------------------ | :---------------------------- | :------------------- |
  | `data`      | `AdminAnalyticsDto` | `ADMIN_ANALYTICS_MOCK_DATA`   | Analytics dataset    |
  | `className` | `string`            | `undefined`                   | Outer styling        |
- Slots / composition: `StatTile` (with icon), `AdminRevenueOverviewCard`, `AdminCourseTypeCard`, `AdminTopProductsCard`, `AdminCategoryPerformanceCard`, `AdminAffiliatePerformanceCard`, `AdminPromoEffectivenessCard`; `Intl.NumberFormat` (`bn-BD` / `en-US`) for values; translations from `adminAnalytics.*`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/analytics/page.tsx`

### AdminTopProductsCard

- Path: `src/features/admin/components/AdminTopProductsCard.tsx`
- Type: feature
- Purpose: Analytics "Top performing products" card — All/Courses/E-books pills, Top 5/10 select, ranked product rows with initials avatar, purchases, and revenue.
- LAYOUT SIGNATURE: White `rounded-[14px] border-[#E9E9EC]` card → header (Manrope title + subtitle + Top N select) → pill filter (`bg-[#F5F6F7]`) → ranked list rows (rank, orange/dark gradient avatar, name, kind · purchases, `৳` revenue).
- Props / variants:
  | Prop        | Type                   | Default     | Description        |
  | :---------- | :--------------------- | :---------- | :----------------- |
  | `products`  | `AdminTopProductDto[]` | required    | Rankable products  |
  | `className` | `string`               | `undefined` | Outer overrides    |
- Used in: `AdminAnalyticsView`

### AdminCategoryPerformanceCard

- Path: `src/features/admin/components/AdminCategoryPerformanceCard.tsx`
- Type: feature
- Purpose: Analytics "Category performance" card — Courses/E-books toggle and orange progress bars with sales · AOV + revenue.
- LAYOUT SIGNATURE: White `rounded-[14px] border-[#E9E9EC]` card → header (title/subtitle + kind pills) → rows (label + revenue, `#FD640F`→`#FF8A4C` progress bar on `#F0F1F3` track, sales · AOV meta).
- Props / variants:
  | Prop         | Type                              | Default     | Description           |
  | :----------- | :-------------------------------- | :---------- | :-------------------- |
  | `categories` | `AdminCategoryPerformanceDto[]`   | required    | Category rows by kind |
  | `className`  | `string`                          | `undefined` | Outer overrides       |
- Used in: `AdminAnalyticsView`

### AdminAffiliatePerformanceCard

- Path: `src/features/admin/components/AdminAffiliatePerformanceCard.tsx`
- Type: feature
- Purpose: Analytics "Affiliate performance" card — All/Active/New/Suspended pills, commission paid vs pending summary, Top 5/10 ranked affiliates by referred sales.
- LAYOUT SIGNATURE: White `rounded-[14px] border-[#E9E9EC]` card → header (title/subtitle + Top N) → status pills (`bg-[#F5F6F7]`) → 2-up paid (`#FFF3EB`) / pending (`#F5F6F7`) summary → ranked rows (rank, orange/dark gradient avatar, name + status dot, role · referred sales, commission).
- Props / variants:
  | Prop         | Type                               | Default     | Description             |
  | :----------- | :--------------------------------- | :---------- | :---------------------- |
  | `affiliates` | `AdminAffiliatePerformanceDto[]`   | required    | Rankable affiliate rows |
  | `className`  | `string`                           | `undefined` | Outer overrides         |
- Used in: `AdminAnalyticsView`

### AdminPromoEffectivenessCard

- Path: `src/features/admin/components/AdminPromoEffectivenessCard.tsx`
- Type: feature
- Purpose: Analytics "Promo code effectiveness" card — All/Active/Expired/Disabled pills, active vs expired count strip, Top 5/10 ranked codes by attributed revenue with discount given.
- LAYOUT SIGNATURE: White `rounded-[14px] border-[#E9E9EC]` card → header (title/subtitle + Top N) → status pills → 2-up active/expired summary → ranked rows (rank, peach code chip, code + name · redemptions, revenue + discount meta).
- Props / variants:
  | Prop        | Type                             | Default     | Description         |
  | :---------- | :------------------------------- | :---------- | :------------------ |
  | `promos`    | `AdminPromoEffectivenessDto[]`   | required    | Rankable promo rows |
  | `className` | `string`                         | `undefined` | Outer overrides     |
- Used in: `AdminAnalyticsView`

### AdminEbookStoreView

- Path: `src/features/admin/components/AdminEbookStoreView.tsx`
- Type: feature
- Purpose: Admin E-Book Store — heading/subtitle with "Add E-Book" CTA, four KPI tiles (total, published, orders, revenue), and a grid of `EBookCard` (admin mode) with edit / delete, 15 per page via common `Pagination`. Delete confirms via SweetAlert2.
- LAYOUT SIGNATURE: Stack (`flex flex-col gap-6 sm:gap-7`): (1) header row — h1 + subtitle left, orange `h-11` CTA right (stacks on mobile); (2) `grid-cols-2 sm:grid-cols-4` StatTile row; (3) card grid `grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5` of `EBookCard`; (4) Pagination.
- Props / variants:
  | Prop        | Type                               | Default                      | Description             |
  | :---------- | :--------------------------------- | :--------------------------- | :---------------------- |
  | `data`      | `AdminEbookStoreManagementDto`     | `ADMIN_EBOOK_STORE_MOCK_DATA`| Ebooks + order/revenue stats |
  | `className` | `string`                           | `undefined`                  | Outer styling overrides |
- Slots / composition: `StatTile`, `EBookCard` (admin mode), `Pagination`; SweetAlert2 confirm/success dialogs.
- Navigation: "Add E-Book" links to `/admin/dashboard/store/new`; each card's "View Details" links to `/admin/dashboard/store/[id]`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/store/page.tsx`

### AdminEbookFormView

- Path: `src/features/admin/components/AdminEbookFormView.tsx`
- Type: feature
- Purpose: Create New E-book form — book meta row (category select, language, length, written by, publisher name, price), title, three `RichTextEditor` blocks (short description, about this book, what you will learn), book file `FileDropzone` (`variant="file"`), cover image `FileDropzone` (`variant="image"`) with blob thumbnails + remove, and Draft / Upload footer. Local state only; Draft/Upload do not persist and show a demo notice.
- LAYOUT SIGNATURE: Stack on the page background, no card (`flex flex-col gap-5`): (1) h1 + subtitle; (2) meta row of 6 fields (`grid-cols-2 md:grid-cols-3 lg:grid-cols-6`): category select, language, length, written by, publisher name, price; (3) full-width title; (4) three full-width `RichTextEditor` blocks (`toolbar="full"`, same as course form); (5) book file `FileDropzone` (`variant="file"`); (6) image `FileDropzone` (`variant="image"`) + row of 80px thumbnails with a "Cover" badge on the first and a top-right remove icon; (7) right-aligned compact Draft (`#FFE3D3`) + Upload (`#FD640F`) buttons (`h-8`).
- Props / variants:
  | Prop        | Type     | Default     | Description                    |
  | :---------- | :------- | :---------- | :----------------------------- |
  | `className` | `string` | `undefined` | Custom outer styling overrides |
- Slots / composition: `RichTextEditor` ×3, `FileDropzone` ×2, native inputs/select (`h-10 rounded-[8px] border-[#C0C0C0]`), SweetAlert2 demo notice.
- Example usage:
  ```tsx
  <AdminEbookFormView />
  ```
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/store/new/page.tsx`

### AdminBookOrdersView

- Path: `src/features/admin/components/AdminBookOrdersView.tsx`
- Type: feature
- Purpose: Admin "Regular Customer Orders" table — heading + subtitle, then a common `DataTable` of book orders (Order ID, customer, email, category, book name, items, total, date) with a result summary and common numbered `Pagination` footer. Client-side paging, 10 per page.
- LAYOUT SIGNATURE: Stack (`flex flex-col gap-6 sm:gap-7`): (1) heading block — h1 + subtitle; (2) `DataTable` card with `#FFF2EB` header, 8 columns (`nowrap` on ID, name, email, items, total, date; book/category wrap), footer strip with summary left and common numbered `Pagination` (first / prev / pages / next / last) right.
- Props / variants:
  | Prop        | Type                           | Default                      | Description                    |
  | :---------- | :----------------------------- | :--------------------------- | :----------------------------- |
  | `data`      | `AdminBookOrderManagementDto`  | `ADMIN_BOOK_ORDERS_MOCK_DATA`| Order rows                     |
  | `className` | `string`                       | `undefined`                  | Outer styling overrides        |
- Slots / composition: `DataTable` (`footerActions`, `summaryClassName`); locale-aware number formatting; dates as `YYYY-MM-DD` (UTC).
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/book-orders/page.tsx`

### RowActionMenu

- Path: `src/components/common/RowActionMenu.tsx`
- Type: common
- Purpose: ⋮ row action menu for data tables. Owns its open state; closes on outside click or Escape. Items can be plain actions or radio-style options (check mark) for "change status".
- LAYOUT SIGNATURE: `size-8` round icon trigger (`MoreVertical`, `#6D6F78`, peach hover) → white `rounded-[8px]` menu (`min-w-37`, right-aligned to the trigger, shadow) rendered through `AnchoredMenu` (portal, `fixed`) so table overflow never clips it or adds a scrollbar; opens below and flips above automatically when there is no room (or with `opensUpward` as a preference); items `px-3 py-2 text-xs font-medium` — default items fill `#FD640F` with white text on hover, `tone="primary"` is filled orange.
- Props / variants:
  | Prop          | Type                 | Default     | Description                                                  |
  | :------------ | :------------------- | :---------- | :----------------------------------------------------------- |
  | `items`       | `RowActionMenuItem[]`| required    | `{ id, label, onSelect, tone?: "default" \| "primary", checked? }` — `checked` defined ⇒ `menuitemradio` + check mark |
  | `triggerLabel`| `string`             | required    | Accessible label of the ⋮ button                             |
  | `menuLabel`   | `string`             | `undefined` | Accessible label of the opened menu                          |
  | `opensUpward` | `boolean`            | `false`     | Prefer opening above the trigger (auto-flip already handles last rows) |
  | `className`   | `string`             | `undefined` | Wrapper overrides                                            |
- Used in: `AdminPayoutRequestsView` (status options with check), `AdminHelpCenterView` (See Details / Delete / Resolved / Rejected). Affiliate, Promo Code and Instructor tables still use their own inline menus.

### AnchoredMenu

- Path: `src/components/common/AnchoredMenu.tsx`
- Type: common
- Purpose: Floating menu panel for ⋮ triggers inside scrolling tables. Rendered in a portal with `position: fixed`, right-aligned to an anchor element; flips above the anchor when there is no room below. Closes on outside click, Escape, resize and scroll. The caller owns the trigger and open state.
- LAYOUT SIGNATURE: panel only (no trigger) — `fixed z-40`, `right` aligned to the anchor's right edge, `4px` gap, content/styling supplied via `className` + children.
- Props / variants:
  | Prop           | Type                          | Default  | Description                                    |
  | :------------- | :---------------------------- | :------- | :--------------------------------------------- |
  | `anchorRef`    | `RefObject<HTMLElement\|null>`| required | Element the panel attaches to (trigger wrapper) |
  | `onClose`      | `() => void`                  | required | Called on outside click / Escape / resize / scroll (keep it stable, e.g. `useCallback`) |
  | `preferUpward` | `boolean`                     | `false`  | Prefer opening above the anchor                |
  | `role` / `ariaLabel` | `string`                | `menu` / — | Accessibility                                |
  | `className`    | `string`                      | —        | Panel styling                                  |
- Used in: `RowActionMenu`, `AdminPromoCodeManagementView`. Affiliate and Instructor Management tables still use inline absolute menus (same scrollbar risk).

### TableSortSelect

- Path: `src/components/common/TableSortSelect.tsx`
- Type: common
- Purpose: Compact "SORT BY: [All …]" status filter shown above admin data tables.
- LAYOUT SIGNATURE: Inline wrapping row (`gap-2`) — uppercase `text-[11px] font-semibold text-[#6D6F78]` caption + `h-8` outlined select (`rounded-[6px] border-[#E8E9ED] text-xs`).
- Props / variants:
  | Prop        | Type                           | Default     | Description                    |
  | :---------- | :----------------------------- | :---------- | :----------------------------- |
  | `id`        | `string`                       | required    | Links label and select         |
  | `label`     | `string`                       | required    | Caption (e.g. "Sort by")       |
  | `value`     | `string`                       | required    | Selected option value          |
  | `onChange`  | `(value: string) => void`      | required    | Change handler                 |
  | `options`   | `{ value, label }[]`           | required    | Select options                 |
  | `className` | `string`                       | `undefined` | Wrapper overrides              |
- Used in: _(none currently; kept for compact status filters)_

### Modal

- Path: `src/components/ui/Modal.tsx`
- Type: ui
- Purpose: Shared dialog shell — blur overlay, white card with title + close X, body slot. Closes on overlay click, X or Escape; locks page scroll while open. Use this for new modals instead of copying the shell.
- LAYOUT SIGNATURE: Fixed `inset-0` overlay (`bg-[rgba(17,24,39,0.64)] backdrop-blur-[3px]`, centred, `p-4`) → white `rounded-[8px] border-[#E5E7EB]` card (`w-full max-w-md` by default) → header (`px-5 sm:px-6 pt-5 pb-4`, Manrope `text-lg font-bold` title left, 32px X right) → body (`px-5 sm:px-6 pb-6`).
- Props / variants:
  | Prop                | Type        | Default     | Description                                      |
  | :------------------ | :---------- | :---------- | :----------------------------------------------- |
  | `open`              | `boolean`   | required    | Renders nothing when false                       |
  | `onClose`           | `() => void`| required   | Overlay click, X and Escape call this (keep it stable with `useCallback`) |
  | `title`             | `ReactNode` | required    | Dialog heading                                   |
  | `closeLabel`        | `string`    | required    | Accessible label of the X button                 |
  | `children`          | `ReactNode` | required    | Body content                                     |
  | `maxWidthClassName` | `string`    | `max-w-md`  | Card width override                              |
  | `className`         | `string`    | `undefined` | Overlay overrides                                |
  | `eyebrow`           | `ReactNode` | `undefined` | Row rendered above the title (e.g. brand label + Badge); header switches to `items-start` |
  | `description`       | `ReactNode` | `undefined` | Supporting `text-sm` paragraph below the title   |
- Slots / composition: Lucide `X`; `useId` for `aria-labelledby`.
- Used in: `AdminHelpRequestDetailsModal`, `SaeRegistrationModal` (uses `eyebrow` + `description`). Existing modals (`AdminPromoCodeDetailsModal`, `AdminAddCategoryModal`, `AdminAddInstructorModal`, `AdminAssignCourseModal`, `CheckoutUpsellModal`) still carry their own copy of the shell and can be migrated to this component later.

### AdminHelpRequestDetailsModal

- Path: `src/features/admin/components/AdminHelpRequestDetailsModal.tsx`
- Type: feature
- Purpose: "Request Details" modal for a help request — name, email and phone, subject (uppercase), and message body. Read-only. Opened from the row menu "See Details".
- LAYOUT SIGNATURE: `Modal` shell (title "Request Details") → body stack (`flex flex-col gap-3`): name `text-sm font-bold`, email left / phone right row `text-xs text-[#6B7280]`, subject `text-xs font-bold uppercase`, message `text-sm leading-relaxed text-[#374151]`.
- Props / variants:
  | Prop      | Type                         | Default  | Description                              |
  | :-------- | :--------------------------- | :------- | :--------------------------------------- |
  | `request` | `AdminHelpRequestDto \| null`| required | Request to show; closed when `null`      |
  | `onClose` | `() => void`                 | required | Close handler                            |
- Slots / composition: `Modal`; translations from `adminHelpCenter.details.*`.
- Used in: `AdminHelpCenterView`

### AdminInstructorRequestsView

- Path: `src/features/admin/components/AdminInstructorRequestsView.tsx`
- Type: feature
- Purpose: Admin "Instructor Request" list — heading + subtitle, search + speciality filter + Reset (matches Help Center / Promo Codes filter bar), then a read-only common `DataTable` of instructor applicants (name, phone, email, address, speciality). No row actions. Client-side paging, 9 per page with common numbered `Pagination`.
- LAYOUT SIGNATURE: Stack (`flex flex-col gap-6 sm:gap-7`): (1) heading block — h1 + subtitle; (2) filter bar — search (`flex-1`) + speciality select (`sm:w-[220px]`) + Reset, with `border-b border-[#E8E9ED] pb-4`; (3) `DataTable` card with `#FFF2EB` header, 5 columns (name `emphasis: primary` + nowrap; phone/email nowrap; address and speciality wrap), footer strip with showing-results summary left and common numbered `Pagination` right (9/page).
- Props / variants:
  | Prop        | Type                                 | Default                              | Description            |
  | :---------- | :----------------------------------- | :----------------------------------- | :--------------------- |
  | `data`      | `AdminInstructorRequestManagementDto`| `ADMIN_INSTRUCTOR_REQUESTS_MOCK_DATA`| Applicant rows        |
  | `className` | `string`                             | `undefined`                          | Outer styling overrides |
- Slots / composition: `DataTable` (`summary` + `pagination`), Lucide `Search`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/instructor-requests/page.tsx`

### NotificationsListView

- Path: `src/components/common/NotificationsListView.tsx`
- Type: common
- Purpose: Shared notifications feed used by **student, instructor, admin, and affiliate** — student feature set for everyone: category icon + pill, message, unread dot, CTA link, delete, Mark all as read, toast, empty state, common Pagination (6/page). Page texts are passed as props so each role keeps its own translation namespace.
- LAYOUT SIGNATURE: Stack (`flex flex-col gap-6 sm:gap-7`): (1) header — title/subtitle left, outlined "Mark all as read" right; (2) white card (`rounded-[20px] sm:rounded-[24px]`, `#E8E6E2` outline) with rows (category icon box, category pill, message + unread dot, timestamp | CTA + delete); (3) common `<Pagination />` when > 6 items.
- Props / variants:
  | Prop                       | Type                       | Default     | Description                    |
  | :------------------------- | :------------------------- | :---------- | :----------------------------- |
  | `notifications`            | `NotificationFeedItem[]`   | required    | Feed rows                      |
  | `heading` / `subtitle`     | `string`                   | required    | Page header copy               |
  | `markAllAsReadLabel`       | `string`                   | required    | Mark-all button label          |
  | `allMarkedReadToast`       | `string`                   | required    | Toast after mark-all           |
  | `emptyTitle` / `emptyDescription` | `string`            | required    | Empty state copy               |
  | `deleteNotificationLabel`  | `string`                   | required    | Delete button a11y label       |
  | `deletedToast`             | `string`                   | required    | Toast after delete             |
  | `unreadLabel`              | `string`                   | required    | Unread dot a11y label          |
  | `className`                | `string`                   | `undefined` | Outer overrides                |
- Slots / composition: Lucide icons, `Link`, common `Pagination`.
- Used in: admin / instructor / student / affiliate `dashboard/notifications` pages

### AdminNotifications (route data)

- Path: `src/features/admin/mocks/adminNotificationsMockData.ts`
- Type: mock
- Purpose: Mock rows for the admin Notifications page (same content as the design). Rendered through `NotificationsListView`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/notifications/page.tsx`

### AffiliateNotifications (route data)

- Path: `src/features/affiliate/mocks/affiliateNotificationsMockData.ts`
- Type: mock
- Purpose: Mock rows for the affiliate Notifications page (referrals, commissions, payouts). Rendered through `NotificationsListView`.
- Used in: `src/app/[locale]/(dashboard)/affiliate/dashboard/notifications/page.tsx`

### AdminRolePermissionView

- Path: `src/features/admin/components/AdminRolePermissionView.tsx`
- Type: feature
- Purpose: Admin "Role & Permission Strategy" (Settings) — h1 + subtitle, the invite card, then a "Moderator Management" search + Reset bar and common `DataTable` (name, email, access, status badge, edit action) with 7 per page and common numbered `Pagination`. Edit opens `AdminModeratorAccessModal`. Send Invite shows a success toast and clears the form (no real invite yet). Client state only.
- LAYOUT SIGNATURE: Stack (`flex flex-col gap-6 sm:gap-7`): (1) h1 + subtitle; (2) `AdminRoleInviteCard`; (3) h2 + count line; (4) filter bar — search (`flex-1`) + Reset, with `border-b border-[#E8E9ED] pb-4`; (5) `DataTable` card (5 columns, summary left + common numbered `Pagination` right, 7/page).
- Props / variants:
  | Prop        | Type                                | Default                            | Description           |
  | :---------- | :---------------------------------- | :--------------------------------- | :-------------------- |
  | `data`      | `AdminRolePermissionManagementDto`  | `ADMIN_ROLE_PERMISSION_MOCK_DATA`  | Moderator rows        |
  | `className` | `string`                            | `undefined`                        | Outer styling overrides |
- Slots / composition: `AdminRoleInviteCard`, Lucide `Search`, `DataTable` (`summary` + `pagination`), `Badge` (`live` / `neutral`), `AdminModeratorAccessModal`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/role-permission/page.tsx`

### AdminRoleInviteCard

- Path: `src/features/admin/components/AdminRoleInviteCard.tsx`
- Type: feature
- Purpose: "Invite your team" card — orange title, description, Email and Password inputs, a Role select (single option: Moderator Access) and an orange Send Invite button. Submits only when both fields are filled; the password is not sent anywhere yet.
- LAYOUT SIGNATURE: Card (`rounded-[13px]`, white, bordered) → title + description → form `grid` (`sm:grid-cols-[1fr_1fr_auto_auto]`, stacked on mobile: email | password | role | button).
- Props / variants:
  | Prop        | Type                       | Default     | Description                       |
  | :---------- | :------------------------- | :---------- | :-------------------------------- |
  | `onInvite`  | `(email: string) => void`  | required    | Called with the trimmed email     |
  | `className` | `string`                   | `undefined` | Outer styling overrides           |
- Slots / composition: `Input` (ui) for email and password, native `select`, orange submit button.
- Used in: `AdminRolePermissionView`

### AdminModeratorAccessModal

- Path: `src/features/admin/components/AdminModeratorAccessModal.tsx`
- Type: feature
- Purpose: "Moderator access" dialog for one moderator — checkbox list of 9 access areas, an Active / Disabled status toggle (selected one is highlighted) and an orange Save. Built on the shared `Modal`; the form remounts per moderator so state resets.
- LAYOUT SIGNATURE: Modal (`max-w-xs`) → header (title + X) → checkbox list (`flex-col gap-2.5`) → footer row (status toggle left, Save right, top border).
- Props / variants:
  | Prop        | Type                                                                      | Default  | Description                          |
  | :---------- | :------------------------------------------------------------------------ | :------- | :----------------------------------- |
  | `moderator` | `AdminModeratorDto \| null`                                               | required | Moderator being edited; `null` closes |
  | `onClose`   | `() => void`                                                              | required | Close handler                        |
  | `onSave`    | `(id, accessIds, status) => void`                                         | required | Saves access and status              |
- Slots / composition: `Modal` (ui), native checkboxes (`accent-[#FD640F]`).
- Used in: `AdminRolePermissionView`

### AdminFaqManagementView

- Path: `src/features/admin/components/AdminFaqManagementView.tsx`
- Type: feature
- Purpose: Admin "FAQ Management" — h1, a horizontal category pill tablist (7 categories, first active), and a Question / Answer draft row with edit, clear and add icon buttons. Add appends the draft to the active category; saved FAQs list under the row (remove per item). Client state only; no persistence yet.
- LAYOUT SIGNATURE: Stack (`flex flex-col gap-6 sm:gap-7`): (1) h1; (2) scrollable pill tablist (`role="tablist"`, orange-filled active pill); (3) form row `grid` — `grid-cols-1` on mobile, `sm:grid-cols-[1fr_1fr_auto]` (Question input | Answer input | 3 icon buttons); (4) saved FAQ list (renders only when the active category has items).
- Props / variants:
  | Prop        | Type                           | Default                 | Description          |
  | :---------- | :----------------------------- | :---------------------- | :------------------- |
  | `data`      | `AdminFaqManagementDto`        | `ADMIN_FAQ_MOCK_DATA`   | FAQs per category    |
  | `className` | `string`                       | `undefined`             | Outer styling overrides |
- Slots / composition: `Input` (ui) for Question and Answer; lucide `Pencil`, `Trash2`, `Plus`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/faq/page.tsx`

### AdminHelpCenterView

- Path: `src/features/admin/components/AdminHelpCenterView.tsx`
- Type: feature
- Purpose: Admin "Help Center" table — heading + subtitle, search + status filter + Reset (matches Promo Code / Payout filter bar), then a common `DataTable` of help requests (name, email, phone, subject, status badge, row menu). Row menu: See Details (opens `AdminHelpRequestDetailsModal`), Delete (SweetAlert confirm), Resolved, Rejected. Client-side paging, 9 per page.
- LAYOUT SIGNATURE: Stack (`flex flex-col gap-6 sm:gap-7`): (1) heading block — h1 + subtitle; (2) filter bar — search (`flex-1`) + status select (`sm:w-[166px]`) + Reset, with `border-b border-[#E8E9ED] pb-4`; (3) `DataTable` card with `#FFF2EB` header, 6 columns (`status` uses `Badge` — New `info`, Resolved `success`, Rejected `danger`; `action` is a `RowActionMenu`), footer strip with summary left and common numbered `Pagination` right (9/page).
- Props / variants:
  | Prop        | Type                           | Default                       | Description              |
  | :---------- | :----------------------------- | :---------------------------- | :----------------------- |
  | `data`      | `AdminHelpCenterManagementDto` | `ADMIN_HELP_CENTER_MOCK_DATA` | Help request rows        |
  | `className` | `string`                       | `undefined`                   | Outer styling overrides  |
- Slots / composition: `DataTable` (`pagination`), `RowActionMenu`, `Badge`, Lucide `Search`, `AdminHelpRequestDetailsModal`; SweetAlert2 confirm/success dialogs.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/help-center/page.tsx`

### AdminPayoutRequestsView

- Path: `src/features/admin/components/AdminPayoutRequestsView.tsx`
- Type: feature
- Purpose: Admin "Payout Requests" table — heading + subtitle, search + status/role filters + Reset (matches Promo Code Management), then a common `DataTable` of payout requests (name + role, email, total earnings, requested, pending, account number, request date, status badge, row action). Client-side paging, 8 per page.
- LAYOUT SIGNATURE: Stack (`flex flex-col gap-6 sm:gap-7`): (1) heading block — h1 + subtitle; (2) filter bar matching Promo Codes — search (`flex-1`) + status select + role select (`sm:w-[166px]` each) + Reset, with `border-b border-[#E8E9ED] pb-4`; (3) `DataTable` card with `#FFF2EB` header, 9 columns (`name` shows name + `(Instructor|Affiliate)` like Affiliates; separate `email` column; `status` uses `Badge` — Paid `success`, Rejected `danger`, Approved `info`, Pending `pending`; `action` is a centred `RowActionMenu` with four radio-style status items, current status checked; menu flips upward when there is no room below), footer strip with summary left and common numbered `Pagination` right (8/page).
- Props / variants:
  | Prop        | Type                             | Default                         | Description                 |
  | :---------- | :------------------------------- | :------------------------------ | :-------------------------- |
  | `data`      | `AdminPayoutRequestManagementDto`| `ADMIN_PAYOUT_REQUESTS_MOCK_DATA`| Payout request rows         |
  | `className` | `string`                         | `undefined`                     | Outer styling overrides     |
- Slots / composition: `DataTable` (`pagination`), `RowActionMenu`, `Badge`, Lucide `Search`; `Intl.NumberFormat` (`bn-BD` / `en-US`) for amounts; dates as `M/D/YYYY` (UTC).
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/payouts/page.tsx`

### EBookCard

- Path: `src/features/products/components/EBookCard.tsx`
- Type: feature
- Purpose: E-book product card (cover, category, title, author, price). Student/store use the link card; the admin store uses admin mode.
- LAYOUT SIGNATURE: `#F2F0ED` rounded-[14px] card, `aspect-[4/3]` cover, category → title → author, then either: (a) price row + optional orange View button (student/store, wrapped in a link); or (b) admin mode — not a link — price row, then a dark `h-9` CTA (flex-1) beside `size-9` edit / delete tiles (`#E9D5BB`).
- Props / variants:
  | Prop             | Type                        | Default      | Description                                         |
  | :--------------- | :-------------------------- | :----------- | :-------------------------------------------------- |
  | `product`        | `ProductDto`                | required     | Book data                                           |
  | `locale`         | `string`                    | required     | Title language                                      |
  | `hidePrice`      | `boolean`                   | `false`      | Hides the price row                                 |
  | `showViewButton` | `boolean`                   | `false`      | Orange View button instead of price (non-admin)     |
  | `viewButtonLabel`| `string`                    | `undefined`  | CTA label (admin dark CTA and View button)          |
  | `viewHref`       | `string`                    | `/store/[slug]` | Link target                                      |
  | `onView`         | `(p: ProductDto) => void`   | `undefined`  | Intercepts card / View clicks (non-admin)           |
  | `onEdit`         | `(p: ProductDto) => void`   | `undefined`  | **Admin mode** — shows edit tile                    |
  | `onDelete`       | `(p: ProductDto) => void`   | `undefined`  | **Admin mode** — shows delete tile                  |
  | `editAriaLabel` / `deleteAriaLabel` | `string` | `"Edit e-book"` / `"Delete e-book"` | Admin tile labels |
- Used in: `StudentEBooksView`, `src/app/[locale]/(marketing)/store/page.tsx`, `AdminEbookStoreView`

### AdminAddInstructorModal

- Path: `src/features/admin/components/AdminAddInstructorModal.tsx`
- Type: feature
- Purpose: Modal to create a new instructor from Instructor Management (name, image file, phone, email, speciality).
- LAYOUT SIGNATURE: Fixed overlay (`bg-[rgba(17,24,39,0.64)] backdrop-blur-[3px]`) → white card `max-w-[800px] rounded-[8px] border-[#E5E7EB]`: (1) header — uppercase Manrope title + close; (2) required Name text input; (3) Instructor Image — native Choose File + filename label; (4) Phone + Email side-by-side (`sm:grid-cols-2`); (5) Speciality text input; (6) footer Cancel (outline) + Save (`#FD640F`).
- Props / variants:
  | Prop        | Type                                      | Default  | Description              |
  | :---------- | :---------------------------------------- | :------- | :----------------------- |
  | `isOpen`    | `boolean`                                 | required | Visibility               |
  | `onClose`   | `() => void`                              | required | Dismiss handler          |
  | `onSave`    | `(values: AdminAddInstructorFormValues) => void` | required | Persist new instructor |
  | `className` | `string`                                  | `undefined` | Outer overlay overrides |
- Used in: `AdminInstructorManagementView`

### AdminInstructorDetailsView

- Path: `src/features/admin/components/AdminInstructorDetailsView.tsx`
- Type: feature
- Purpose: Admin Instructor Details — profile header, 4 KPI cards with tinted icon tiles, Assigned Courses table with indigo progress bars and In Progress/Completed badges, common `<Pagination />` (6/page), Assign New Course modal.
- LAYOUT SIGNATURE: Full-width stack (`flex flex-col gap-6 sm:gap-7`) on `#F7F7F5`: (1) Manrope `text-xl sm:text-2xl` heading + subtitle; (2) profile row — `112px` rounded-2xl avatar + name (`text-lg sm:text-xl`) + title + email/phone/joined with Lucide icons; (3) 4 white KPI cards (`rounded-[12px]`, colored icon box) — Assigned Courses / Total Students / Total Classes / Completed Classes (+%); (4) Assigned Courses row — section title + Assign New Course CTA; (5) peach-header table (Name / Category / Total Classes / Progress / Students / Status / Action eye); (6) `#F2F0ED` footer with showing-results + common `<Pagination />`; (7) Assign New Course modal via CTA.
- Props / variants:
  | Prop        | Type                         | Default     | Description             |
  | :---------- | :--------------------------- | :---------- | :---------------------- |
  | `data`      | `AdminInstructorDetailsDto`  | required    | Profile + stats + courses |
  | `className` | `string`                     | `undefined` | Outer styling overrides |
- Slots / composition: `AdminAssignCourseModal`, common `Pagination`, Extended `Badge` (`info` / `success`), Lucide icons, `next/image`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/instructors/[id]/page.tsx`

### AdminAssignCourseModal

- Path: `src/features/admin/components/AdminAssignCourseModal.tsx`
- Type: feature
- Purpose: Modal to search and assign a course to an instructor from Instructor Details.
- LAYOUT SIGNATURE: Fixed overlay (`bg-[rgba(17,24,39,0.64)] backdrop-blur-[3px]`) → white card `max-w-[670px] rounded-[12px] border-[#E2E8F0]`: (1) header — Manrope `text-lg sm:text-xl font-bold` title + close; (2) search field with Lucide Search; (3) scrollable course list (`max-h-[295px]`) rows — name + classes/enrolled meta + Select course CTA; (4) footer Cancel + Confirm Assign.
- Props / variants:
  | Prop        | Type                              | Default                          | Description                |
  | :---------- | :-------------------------------- | :------------------------------- | :------------------------- |
  | `isOpen`    | `boolean`                         | required                         | Visibility                 |
  | `onClose`   | `() => void`                      | required                         | Dismiss handler            |
  | `onConfirm` | `(course) => void`                | required                         | Confirm selected course    |
  | `courses`   | `AdminAssignableCourseDto[]`      | `ADMIN_ASSIGNABLE_COURSES_MOCK`  | Optional course catalog    |
  | `className` | `string`                          | `undefined`                      | Outer overlay overrides    |
- Used in: `AdminInstructorDetailsView`

### AdminCourseManagementView

- Path: `src/features/admin/components/AdminCourseManagementView.tsx`
- Type: feature
- Purpose: Admin Course Management page — KPI strip, search/period/status filters, and a 3-column grid of managed courses with status pills plus edit/delete actions.
- LAYOUT SIGNATURE: Full-width stack (`flex flex-col gap-6 sm:gap-7`) on `#F7F7F5`: (1) header row — Manrope `text-xl sm:text-2xl font-bold` title + Plus Jakarta subtitle + orange Create Course CTA; (2) 6 white KPI cards (`grid-cols-2 sm:grid-cols-3 xl:grid-cols-6`, `rounded-[13px] border-[#E8E9ED]`); (3) filter bar — search input + period select + status select + Reset; (4) responsive course grid (`grid-cols-1 md:grid-cols-2 xl:grid-cols-3`) of extended `ProductCard` (`variant="live"`) with `statusLabel`/`statusTone`, `seatLabel`, and `onEdit`/`onDelete` (SweetAlert2 confirm then remove); (5) centered common `<Pagination />` when filtered count exceeds 6 (2 rows × 3).
- Props / variants:
  | Prop        | Type                        | Default                     | Description             |
  | :---------- | :-------------------------- | :-------------------------- | :---------------------- |
  | `data`      | `AdminCourseManagementDto`  | `ADMIN_COURSES_MOCK_DATA`   | Stats + course list     |
  | `className` | `string`                    | `undefined`                 | Outer styling overrides |
- Slots / composition: Extended `ProductCard`, SweetAlert2 delete confirm, common `Pagination`, Lucide `Plus`/`Search`. Create Course links to `/admin/dashboard/courses/new`; Edit navigates to `/admin/dashboard/courses/[slug]/edit`.
- Used in: `src/app/[locale]/(dashboard)/admin/dashboard/courses/page.tsx`

### InstructorDashboardOverviewView

- Path: `src/features/instructor/components/InstructorDashboardOverviewView.tsx`
- Type: feature
- Purpose: Comprehensive faculty desk overview displaying metrics, assigned courses, upcoming teaching classes, recent student activity, weekly teaching schedule timeline, and course performance bars.
- LAYOUT SIGNATURE: Full-width dashboard overview container on `#F7F7F5` (`flex flex-col gap-7 sm:gap-8`):
  1. Top Page Greeting: `font-manrope text-2xl sm:text-3xl font-bold` + subtitle in `font-plus-jakarta-sans text-xs sm:text-sm text-neutral-500`.
  2. Metrics Strip: 5-column responsive grid (`grid-cols-2 sm:grid-cols-3 lg:grid-cols-5`) of white rounded-[14px] cards with peach icon tiles (`bg-[#FFF3EB] text-[#FD640F]`) and large bold metric values.
  3. Assigned Courses Section: Section header with "View all" link + 3-column responsive grid of reused `ProductCard` (variant="enrolled") with lesson progress bars, badges, and black CTA buttons.
  4. Middle Row: 2:1 column grid on desktop: Left card "Upcoming classes" with calendar date tiles, live indicator with pulsing dot, and "Join class" / "Details" action links; Right card "Recent student activity" with dark avatar initials and activity feeds.
  5. Bottom Row: 2:1 column grid on desktop: Left card "Weekly teaching schedule" with month label, Manage all link, horizontal scrollable day columns, and color-coded event chips (`peach`, `lime`, `mint`) each with inline `Edit`/`Delete` (or `Past` lock) matching My Classes behavior; Right card "Course performance" with completion percentage badges and orange progress bars.
- Props / variants:
  | Prop                 | Type                               | Default                             | Description                                      |
  | :------------------- | :--------------------------------- | :---------------------------------- | :----------------------------------------------- |
  | `initialMetrics`     | `InstructorMetricDto[]`            | `INSTRUCTOR_DASHBOARD_MOCK_DATA...` | 5 metrics summary items                          |
  | `initialCourses`     | `InstructorAssignedCourseDto[]`    | `INSTRUCTOR_DASHBOARD_MOCK_DATA...` | Assigned active teaching courses                 |
  | `initialClasses`     | `InstructorUpcomingClassDto[]`     | `INSTRUCTOR_DASHBOARD_MOCK_DATA...` | Upcoming scheduled teaching sessions             |
  | `initialActivities`  | `InstructorStudentActivityDto[]`   | `INSTRUCTOR_DASHBOARD_MOCK_DATA...` | Recent student interactions feed                 |
  | `initialSchedule`    | `InstructorScheduleDayDto[]`       | `INSTRUCTOR_DASHBOARD_MOCK_DATA...` | Daily schedule columns with events               |
  | `initialPerformance` | `InstructorCoursePerformanceDto[]` | `INSTRUCTOR_DASHBOARD_MOCK_DATA...` | Course completion percentage bars                |
- Slots / composition: ProductCard, Lucide icons, Link from `@/i18n/navigation`.
- Used in: `src/app/[locale]/(dashboard)/instructor/dashboard/page.tsx`

### InstructorCoursesView

- Path: `src/features/instructor/components/InstructorCoursesView.tsx`
- Type: feature
- Purpose: Dedicated Instructor "My Courses" management view displaying course counts, category filter pills (`All Courses`, `Live Online`, `Offline`), and a responsive 3-column grid of assigned teaching courses reusing `ProductCard` with `variant="enrolled"`.
- LAYOUT SIGNATURE: Container layout on `#F7F7F5` (`flex flex-col gap-6 sm:gap-7 font-plus-jakarta-sans`):
  1. Header Row: Manrope title (`font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl`) + description (`font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm`).
  2. Filter Pills Row: Horizontal scrollable container with rounded-full pill buttons showing label and dynamic count (Active: `bg-[#121212] text-white`, Inactive: `bg-white text-[#777777] border border-[#E9E9EC]`).
  3. Courses Grid: Responsive 3-column grid (`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6`) of reused `ProductCard` with `variant="enrolled"`, peach badges, lesson progress bars, and black action button.
  4. Empty State: Dashed border card with icon and fallback notification if no courses match selected filter.
- Props / variants:
  | Prop             | Type                            | Default                          | Description                       |
  | :--------------- | :------------------------------ | :------------------------------- | :-------------------------------- |
  | `initialCourses` | `InstructorAssignedCourseDto[]` | `INSTRUCTOR_MY_COURSES_MOCK_DATA`| Array of assigned course items    |
  | `className`      | `string`                        | `undefined`                      | Custom styling overrides          |
- Slots / composition: Reuses `ProductCard` (`variant="enrolled"`).
- Used in: `src/app/[locale]/(dashboard)/instructor/dashboard/courses/page.tsx`

### InstructorCourseModulesView

- Path: `src/features/instructor/components/InstructorCourseModulesView.tsx`
- Type: feature
- Purpose: Course modules & curriculum accordion — instructor manage mode (upload/share) or admin Class Overview (`variant="admin"`, View CTAs, no back link / upload modals).
- LAYOUT SIGNATURE: Container layout on `#F7F7F5` (`flex flex-col gap-6 sm:gap-7 font-plus-jakarta-sans`):
  1. Top Navigation: Back button (instructor only; hidden for `variant="admin"`) linking to `/instructor/dashboard/courses`.
  2. Summary Header: Bold title showing modules and classes count + subtitle with projects and resources count.
  3. Modules Stack (Accordion Cards): Single-expanded module accordion matching Figma frame:
     - Expanded Card (`bg-[#F3F0EC] border border-[#E6E9EE] rounded-[20px] sm:rounded-[22px] p-4 sm:p-6 shadow-xs`): Header with dark number box (`bg-[#121417] size-11 sm:size-12 rounded-[12px] text-white font-bold`), module title, class/project/resource/quiz meta, and ChevronUp toggle. Inside: list of items separated by `#DEDEDE` dividers.
     - Item Row: Green checkmark badge (`bg-[#009E1D] size-5 sm:size-6 rounded-full`), content type graphic icon (red `LIVE` camera badge, document icon, folder icon, medal icon), badges row (peach type pill, dark date pill, green completed pill), item title (`font-manrope font-semibold text-sm sm:text-base text-[#101828]`), and right-aligned black action CTA button (`Upload Record`, `Share Link`, `Upload`).
     - Collapsed Card (`bg-[#F3F0EC] border border-[#E6E9EE] rounded-[16px] sm:rounded-[18px] p-3.5 sm:p-5 shadow-2xs`): Light cream number box (`bg-[#FAF8F5] size-10 sm:size-11 rounded-[10px]`), module title, summary meta, and ChevronRight.
  4. Interactive Modals:
     - Upload Class Recording Modal (`media_1794645633616_fa9f1506.png`): Dedicated modal triggered by "Upload Record" with circular light gray close button (`bg-[#E8E8E8] text-[#4C4C4C]`), video title input (`bg-[#F9FAFB] border border-[#D0D5DD]`), dashed dropzone with cloud icon (`UploadCloud`), format tags (`MP4, MOV`, `Max 2GB`), pill button (`Browse Video`), and left-aligned `Upload Record` CTA with upload icon.
     - Share Live Class Link Modal (`media_1794645642067_d99b18d6.png`): Dedicated modal triggered by "Share Link" with circular close button, dashed-border meeting link input (`border-2 border-dashed border-[#D0D5DD] bg-[#F9FAFB]`), and left-aligned `Save` CTA.
     - Share Learning Resources Modal (`media_1794645650018_a037e378.png`): Dedicated modal triggered by "Upload" with circular close button, resources title input (`bg-[#F9FAFB] border border-[#D0D5DD]`), dashed dropzone with cloud icon (`UploadCloud`), format tags (`PDF, DOCX, PPTX, XLSX, ZIP`, `Max 2GB`), pill button (`Browse Files`), and left-aligned `Share` CTA.
- Props / variants:
  | Prop           | Type                                  | Default                          | Description                                      |
  | :------------- | :------------------------------------ | :------------------------------- | :----------------------------------------------- |
  | `initialData`  | `InstructorCourseModulesPageDataDto`  | `MOCK_INSTRUCTOR_COURSE_MODULES` | Full course modules data object                  |
  | `variant`      | `"instructor" \| "admin"`             | `"instructor"`                   | Manage CTAs vs read-only View CTAs               |
  | `showBackLink` | `boolean`                             | `variant !== "admin"`            | Toggle back navigation                           |
  | `className`    | `string`                              | `undefined`                      | Custom styling overrides                         |
- Slots / composition: Lucide icons, Link from `@/i18n/navigation`.
- Used in: `src/app/[locale]/(dashboard)/instructor/dashboard/courses/[slug]/page.tsx`, `src/features/admin/components/AdminCourseDetailsView.tsx` (Classes tab)

### QuizQuestionsBuilder

- Path: `src/components/common/QuizQuestionsBuilder.tsx`
- Type: common
- Purpose: Shared Quiz Questions authoring card (title/marks/time + MCQ A–D with correct-answer radio + Add Another Question). Used by instructor create-quiz page and admin free/recorded module quizzes.
- LAYOUT SIGNATURE: Optional card chrome (`#FAFAFA` rounded-[12px]) → header (`Quiz Questions` + progress pill) → 4-col meta inputs → question stack (mark badge, textarea, A–D radios) → full-width black Add Another Question.
- Props / variants:
  | Prop       | Type                          | Default | Description                          |
  | :--------- | :---------------------------- | :------ | :----------------------------------- |
  | `value`    | `QuizBuilderValue`            | —       | Controlled quiz draft                |
  | `onChange` | `(value) => void`             | —       | Draft updater                        |
  | `embedded` | `boolean`                     | `false` | Skip outer card padding when nested  |
  | `className`| `string`                      | —       | Outer styling                        |
- Used in: `InstructorCreateQuizView`, `AdminCourseModulesStep`

### InstructorCreateQuizView

- Path: `src/features/instructor/components/InstructorCreateQuizView.tsx`
- Type: feature
- Purpose: Instructor Create Final Quiz page — back link, heading, shared `QuizQuestionsBuilder`, Save & Publish.
- LAYOUT SIGNATURE: Page chrome + `QuizQuestionsBuilder` + orange Save CTA.
- Props / variants:
  | Prop          | Type                          | Default                      | Description                     |
  | :------------ | :---------------------------- | :--------------------------- | :------------------------------ |
  | `initialData` | `InstructorCreateQuizDataDto` | `MOCK_INSTRUCTOR_QUIZ_DATA`  | Initial quiz parameters & questions |
  | `courseSlug`  | `string`                      | `undefined`                  | Associated course slug          |
  | `className`   | `string`                      | `undefined`                  | Custom styling overrides        |
- Slots / composition: `QuizQuestionsBuilder`, Lucide `ChevronLeft`/`CheckCircle2`, Link from `@/i18n/navigation`.
- Used in: `src/app/[locale]/(dashboard)/instructor/dashboard/courses/[slug]/quiz/page.tsx`, `src/app/[locale]/(dashboard)/instructor/dashboard/exams/page.tsx`

### InstructorCreateAssignmentView

- Path: `src/features/instructor/components/InstructorCreateAssignmentView.tsx`
- Type: feature
- Purpose: Dedicated Instructor Create & Upload Assignment Requirements authoring page where instructors define assignment title, greeting, overview description, orange-highlighted core expectations box, checklist of deliverables/requirements, numbered submission steps (1-4+), and upload reference starter kits / resource materials (PDF, DOCX, ZIP, JSON, XLSX), with a real-time live preview tab matching the student portal view.
- LAYOUT SIGNATURE: Container layout on `#F7F7F5` (`flex flex-col gap-6 font-plus-jakarta-sans`):
  1. Top Navigation: Back button (`font-manrope text-sm font-medium text-neutral-700 hover:text-[#FD640F]`) linking back to `/instructor/dashboard/courses/${slug}`.
  2. Page Header: Harmonized heading (`font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl`) + subtitle (`font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm`).
  3. View Toggle Tabs: "Edit Requirements" and "Preview Student View".
  4. Edit Mode Card (`bg-[#FAFAFA] rounded-[12px] shadow-xs outline outline-1 outline-[#F3F4F6] p-6 sm:p-8 lg:p-10 flex flex-col gap-8`):
     - Section A (Basic Details): Title, Total Marks, Passing Score, Due Date.
     - Section B (Salutation & Overview): Greeting, Overview textarea, Highlighted Callout Box (`border border-[#FD640F]/30 bg-[#FFF9F5]`).
     - Section C (Requirements): Dynamic checklist with green file icons, inputs, remove buttons, and "+ Add Another Requirement".
     - Section D (Submission Steps): Dynamic numbered steps (1, 2, 3...) with badge, input, remove buttons, and "+ Add Submission Step".
     - Section E (Reference Materials): Drag-and-drop file upload zone + list of attached files with size and remove actions.
     - Section F (Actions): Save Draft & Publish and Assign to Students buttons.
  5. Preview Mode: Student View matching `media_1794650121653_c497ef4c.jpg` (black top bar, white card with salutation, overview, callout, requirements, numbered steps, reference downloads, due date, and action CTAs).
- Props:
  | Prop          | Type                                | Default                             | Description                                      |
  | :------------ | :---------------------------------- | :---------------------------------- | :----------------------------------------------- |
  | `initialData` | `InstructorCreateAssignmentDataDto` | `MOCK_INSTRUCTOR_ASSIGNMENT_DATA`   | Initial assignment configuration & deliverables  |
  | `courseSlug`  | `string`                            | `undefined`                         | Associated course slug                           |
  | `className`   | `string`                            | `undefined`                         | Custom styling overrides                         |
- Slots / composition: Lucide icons (`ChevronLeft`, `Plus`, `Trash2`, `CheckCircle2`, `Eye`, `PenSquare`, `UploadCloud`, `FileCheck`, `FileText`, `Bookmark`, `Download`, `Paperclip`), Link from `@/i18n/navigation`.
- Used in: `src/app/[locale]/(dashboard)/instructor/dashboard/courses/[slug]/assignment/page.tsx`

### InstructorStudentsView

- Path: `src/features/instructor/components/InstructorStudentsView.tsx`
- Type: feature
- Purpose: Instructor "My Students" directory displaying enrolled learners across assigned courses with course filtering (`All courses` dropdown), CSV list export (`Export list` CTA), 7-column student progress/attendance table, status/delivery badges, paginated footer (`Showing X to Y of Z results` with Previous/Next), and a student detail modal triggered by the row `View` CTA.
- LAYOUT SIGNATURE: Full-width dashboard view on `#F7F7F5` (`flex flex-col gap-6 sm:gap-7 font-plus-jakarta-sans`):
  1. Header Row: Left title (`font-manrope text-xl sm:text-2xl font-bold tracking-tight text-[#121212]`) + subtitle (`text-[#6D6F78] text-xs sm:text-sm`); Right controls with orange `Button` (`Export list` + `Download` icon) and `All courses` dropdown selector (`h-9 rounded-[9px] border-[#E9E9EC] bg-white`).
  2. Search Bar + Data Table Card (`flex flex-col gap-3 sm:gap-3.5`):
     - Top Search Bar (`h-10 sm:h-[42px] rounded-[10px] border-[#E9E9EC] bg-white focus-within:border-[#FD640F]`): Left `Search` icon (`#6D6F78` -> `#FD640F`), live query filter (name, email, course), and conditional `#FFF2EB`/`#FD640F` clear `X` pill button.
     - Data Table Card (`rounded-[12px] bg-white overflow-hidden`):
       - Header Strip (`bg-[#FFF2EB]`): 7 columns (`Student`, `Course`, `Enrolled`, `Progress`, `Attendance`, `Status`, `Action`) at crisp `text-xs font-medium`.
       - Body Rows (`divide-y divide-[#E4E4E4]`): Student name (`#0C0C0C`, wraps long names naturally across 2 lines, `text-[13px] sm:text-sm font-medium`), course title (`text-xs sm:text-[13px]`) + `Badge` (`live` / `offline`, `text-[11px]`), enrolled date, `w-14` orange progress bar (`bg-[#FD640F]` on `#EEEEEE`) + %, attendance %, status `Badge` (`success` / `danger`, `text-[11px]`), and orange `View` CTA (`rounded-[4px] bg-[#FD640F] text-xs font-bold`) with `Eye` icon.
       - Footer Strip (`bg-[#F2F0ED]`): Stacked centered layout on mobile (`flex-col items-center text-center gap-3 py-4`) transitioning to split row on `sm:` (`sm:flex-row sm:justify-between sm:text-left`), showing results summary + shared common `<Pagination />` (`« < 1 2 > »`).
  3. Detail Modal: Opens on row `View` click displaying student contact info, enrolled course, progress bar, lesson completion ratio, and attendance.
- Props / variants:
  | Prop          | Type                            | Default                        | Description                                 |
  | :------------ | :------------------------------ | :----------------------------- | :------------------------------------------ |
  | `initialData` | `InstructorStudentsPageDataDto` | `INSTRUCTOR_STUDENTS_MOCK_DATA`| Student directory rows & course options     |
  | `pageSize`    | `number`                        | `9`                            | Rows rendered per page                      |
  | `className`   | `string`                        | `undefined`                    | Custom outer container classes              |
- Slots / composition: `Badge`, `Button`, Lucide icons (`Download`, `ChevronDown`, `Eye`, `Check`, `CheckCircle2`, `Mail`, `Phone`, `Users`, `X`).
- Used in: `src/app/[locale]/(dashboard)/instructor/dashboard/students/page.tsx`

### InstructorClassesView

- Path: `src/features/instructor/components/InstructorClassesView.tsx`
- Type: feature
- Purpose: Instructor "My Classes" teaching calendar view for scheduling and reviewing assigned live/offline class sessions.
- LAYOUT SIGNATURE: Full-width dashboard view on `#F7F7F5` (`flex flex-col gap-6 sm:gap-7 font-plus-jakarta-sans`):
  1. Header Row: Left title (`font-manrope text-xl sm:text-2xl font-bold tracking-tight text-[#121212]`) + subtitle (`text-[#6D6F78] text-xs sm:text-sm`); Right primary orange `Button` (`+ Schedule class`, `self-end sm:self-auto` on mobile).
  2. Weekly Schedule Calendar Card (`rounded-[14px] border border-[#E9E9EC] bg-white p-4 sm:p-[22px]`):
     - Header Strip: Left "Weekly teaching schedule" (`font-manrope text-base sm:text-lg font-medium`) + month subtitle (`November 2026`, `text-xs text-[#6D6F78]`); Right square/rounded `<` and `>` period navigation buttons (`rounded-[9px] border-[#E9E9EC]`).
     - Desktop/Tablet Calendar Strip (`hidden sm:block overflow-x-auto`): Non-overlapping 7-day pages from a flattened timeline (no duplicate dates across pages), day columns divided by `1px #E9E9EC` left borders (`min-h-[520px] lg:min-h-[600px]`), pastel class chips with inline `Edit` / `Delete` (or `Past` lock).
     - Mobile Agenda View (`sm:hidden divide-y divide-[#E9E9EC]`): Derived stacked day rows with day label on left and full-width pastel session cards on right, each with `Edit` / `Delete` buttons.
  3. Modals: Interactive "Schedule a class" / "Edit class" modal (`Assigned course`, `Class type`, `Class Name`, `Date` (`MM/DD/YY`), `Start time` / `End time`, 10-swatch `Card Color Theme` selector, `Cancel` & `Save schedule` / `Save changes`); clickable "Session Details" modal with live/offline `Badge` plus `Edit` and `Delete` actions; delete confirmation dialog.
- Props / variants:
  | Prop          | Type                            | Default                        | Description                              |
  | :------------ | :------------------------------ | :----------------------------- | :--------------------------------------- |
  | `initialData` | `InstructorClassesPageDataDto`  | `INSTRUCTOR_CLASSES_MOCK_DATA` | Periods, daily columns, and course list  |
  | `className`   | `string`                        | `undefined`                    | Custom outer wrapper CSS classes         |
- Slots / composition: `Button` (`@/components/ui/Button`), `Badge` (`@/components/ui/Badge`), Lucide icons, Session modals.
- Used in: `src/app/[locale]/(dashboard)/instructor/dashboard/classes/page.tsx`

### InstructorExamsView

- Path: `src/features/instructor/components/InstructorExamsView.tsx`
- Type: feature
- Purpose: Instructor "Exams & Assessments" portal page with term KPI cards, search & course filtering beside each other, 7-column submissions evaluation table matching `InstructorStudentsView` typography, shared `<Pagination />`, evaluation modal, and assessment creator launcher modal.
- LAYOUT SIGNATURE: Full-width dashboard view on `#F7F7F5` (`flex flex-col gap-6 sm:gap-7 font-plus-jakarta-sans`):
  1. Header Row: Left title (`font-manrope text-xl sm:text-2xl font-bold tracking-tight text-[#121212]`) + subtitle (`text-[#6D6F78] text-xs sm:text-sm`); Right primary orange `Button` (`+ Create assessment`).
  2. 4-Card Metrics Row (`grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5`): White cards (`rounded-[14px] border-[#E9E9EC] p-3.5 sm:p-[18px]`, stacked `flex-col` on mobile so full labels remain visible without truncation, switching to `sm:flex-row`) with `#FFF3EB`/`#FD640F` icon tile, full metric label (`text-xs text-[#6D6F78]`), bold value (`text-xl sm:text-2xl font-extrabold text-[#121212]`), and `"This term"` caption (`text-[11px]`).
  3. Search Bar Beside Course Filter + Table Card:
     - Top Filter Row (`flex flex-col sm:flex-row gap-3`): Expanded white search input (`h-10 sm:h-[42px] rounded-[10px] border-[#E9E9EC] shrink-0 sm:flex-1`) beside `All courses` dropdown selector (`h-10 sm:h-[42px] rounded-[10px] sm:w-[220px]`).
     - Table Card (`rounded-[12px] bg-white overflow-hidden`): `#FFF2EB` header (`Student`, `Assessment`, `Module`, `Marks`, `Submitted`, `Status`, `Action` at `text-xs font-medium`), `#E4E4E4` dividers, `text-[13px] sm:text-sm` student name, `text-xs sm:text-[13px]` cells (`#16845B`/`#373737` marks or `--`), `Badge` (`success` / `pending`, `text-[11px]`), orange `View` CTA (`rounded-[4px] bg-[#FD640F] text-xs font-bold`), and `#F2F0ED` responsive footer with shared `<Pagination />`.
  4. Modals: Submission Details & Evaluation form modal + Create Assessment format/course launcher modal.
- Props / variants:
  | Prop          | Type                         | Default                     | Description                               |
  | :------------ | :--------------------------- | :-------------------------- | :---------------------------------------- |
  | `initialData` | `InstructorExamsPageDataDto` | `INSTRUCTOR_EXAMS_MOCK_DATA`| Metrics, course options, and submissions  |
  | `pageSize`    | `number`                     | `8`                         | Rows per page                             |
  | `className`   | `string`                     | `undefined`                 | Custom outer wrapper CSS classes          |
- Slots / composition: `Button`, `Badge`, `Pagination`, Lucide icons, interactive modals.
- Used in: `src/app/[locale]/(dashboard)/instructor/dashboard/exams/page.tsx`

### InstructorAffiliateView

- Path: `src/features/instructor/components/InstructorAffiliateView.tsx`
- Type: feature
- Purpose: Instructor "Affiliate & Promo" portal page showing the admin-assigned promo code, share/copy actions, nested performance stats, and a usage-history purchases table matching `InstructorStudentsView` typography.
- LAYOUT SIGNATURE: Full-width dashboard view on `#F7F7F5` (`flex flex-col gap-6 sm:gap-7 font-plus-jakarta-sans`):
  1. Header: Title (`font-manrope text-xl sm:text-2xl font-bold text-[#121212]`) + subtitle (`text-[#6D6F78] text-xs sm:text-sm`).
  2. Promo Card (`rounded-[14px] border-[#E9E9EC] bg-white p-5 sm:p-6 lg:p-7`): Responsive split (`flex-col` → `lg:flex-row`):
     - Left: `Badge` (`success` Active), "Your promo code" label, extrabold Manrope code (`tracking-[2px]`) + `#FFF3EB` copy icon button, rich discount description, dual CTAs (`Copy share link` primary + `Share code` outline).
     - Right: 2×2 stats grid (`rounded-[10px] border-[#E9E9EC] bg-[#FAFAFA] p-[15px]`) for Total uses / Referred students / Sales generated / Commission Rate.
  3. Usage History section: Title + subtitle, then table card (`rounded-[12px] bg-white`) with `#FFF2EB` header (`Student`, `Course`, `Order Amount`, `Student Discount`, `Purchase Date` at `text-xs`), `#E4E4E4` row dividers, My Students-matched body sizes (`text-[13px] sm:text-sm` name; `text-xs sm:text-[13px]` cells), and `#F2F0ED` footer with results summary + shared `<Pagination />` when multi-page.
- Props / variants:
  | Prop          | Type                             | Default                          | Description                          |
  | :------------ | :------------------------------- | :------------------------------- | :----------------------------------- |
  | `initialData` | `InstructorAffiliatePageDataDto` | `INSTRUCTOR_AFFILIATE_MOCK_DATA` | Promo details + usage history rows   |
  | `pageSize`    | `number`                         | `7`                              | Rows per page                        |
  | `className`   | `string`                         | `undefined`                      | Custom outer wrapper CSS classes     |
- Slots / composition: `Badge`, `Button`, `Pagination`, Lucide icons (`Copy`, `Share2`, `CheckCircle2`, `Tag`).
- Used in: `src/app/[locale]/(dashboard)/instructor/dashboard/affiliate/page.tsx`

### AffiliateOverviewView

- Path: `src/features/affiliate/components/AffiliateOverviewView.tsx`
- Type: feature
- Purpose: Affiliate Overview dashboard — 4 KPI cards, Commission Earnings line chart (shared `AdminRevenueOverviewCard`), and embedded purchases table.
- LAYOUT SIGNATURE: Full-width stack on `#F7F7F5` (`flex flex-col gap-6 sm:gap-7`):
  1. Header: Title (`font-manrope text-xl sm:text-2xl font-bold`, matches purchases-commissions) + subtitle (`text-xs sm:text-sm`).
  2. KPI strip (`grid-cols-2` → `lg:grid-cols-4`): white `rounded-[14px] border-[#E9E9EC]` cards with peach `#FFF3EC` icon tiles + extrabold values (`text-xl sm:text-2xl`).
  3. `AdminRevenueOverviewCard` with affiliate copy overrides (“Commission Earnings”, Course/Store legends).
  4. `AffiliatePurchasesCommissionsView` `variant="section"` (card embed + common Pagination).
- Props / variants:
  | Prop        | Type                           | Default                        | Description |
  | :---------- | :----------------------------- | :----------------------------- | :---------- |
  | `data`      | `AffiliateOverviewPageDataDto` | `AFFILIATE_OVERVIEW_MOCK_DATA` | Overview dataset |
  | `className` | `string`                       | `undefined`                    | Outer overrides |
- Slots / composition: `AdminRevenueOverviewCard`, `AffiliatePurchasesCommissionsView`, Lucide icons.
- Used in: `src/app/[locale]/(dashboard)/affiliate/dashboard/page.tsx`

### AffiliatePurchasesCommissionsView

- Path: `src/features/affiliate/components/AffiliatePurchasesCommissionsView.tsx`
- Type: feature
- Purpose: Affiliate "Student Purchases & Commissions" — Export CSV CTA and attributed purchases table via common `DataTable` + numbered `Pagination` (7/page). Also embeds on Overview via `variant="section"`.
- LAYOUT SIGNATURE: Full-width stack on `#F7F7F5` (`flex flex-col gap-6 sm:gap-7`) for `page`; white card for `section`:
  1. Header: Title + subtitle (+ count subtitle in section) left; outlined Export `Button` + `Download` icon right.
  2. Common `DataTable`: columns Name / Course / Category / Type pills (`#D8E4FD` Live / `#F4E4FE` Recorded / `#CEFFD9` Offline) / Course Price (+ “Paid amount”) / Discount / Commission (green); footer summary + common numbered `Pagination` (7/page).
- Props / variants:
  | Prop        | Type                                       | Default                                     | Description                         |
  | :---------- | :----------------------------------------- | :------------------------------------------ | :---------------------------------- |
  | `data`      | `AffiliatePurchasesCommissionsPageDataDto` | `AFFILIATE_PURCHASES_COMMISSIONS_MOCK_DATA` | Purchase rows                       |
  | `variant`   | `"page" \| "section"`                      | `"page"`                                    | Page header vs Overview card embed  |
  | `className` | `string`                                   | `undefined`                                 | Outer wrapper overrides             |
- Slots / composition: `Button`, common `DataTable` (+ `Pagination`), Lucide `Download` / `CheckCircle2`.
- Used in: `src/app/[locale]/(dashboard)/affiliate/dashboard/purchases-commissions/page.tsx`, `AffiliateOverviewView`

### AffiliatePaymentsEarningsView

- Path: `src/features/affiliate/components/AffiliatePaymentsEarningsView.tsx`
- Type: feature
- Purpose: Affiliate "Payments & Earnings" page — promo-code chip + Withdraw CTA, 5 KPI metric cards, and Withdrawal History via common `DataTable` (7/page). Typography matches admin instructor-requests / portal dashboard scale (not raw Figma 40/20/32).
- LAYOUT SIGNATURE: Full-width stack on `#F7F7F5` (`flex flex-col gap-6 sm:gap-7`):
  1. Header: Title (`font-manrope text-xl sm:text-2xl font-bold`) + subtitle (`text-xs sm:text-sm`) left; peach promo chip (`#FFF1E8` / `#FFD8C1`, copy button) + orange `Withdraw now` `Button` right.
  2. KPI strip (`grid` 2 → 3 → 5 cols): White `rounded-[16px] border-[#E9E7E3] p-4 sm:p-[19px]` cards with uppercase label, extrabold value (`text-xl sm:text-2xl`), absolute tinted icon tile (Wallet / Available / Clock / Withdrawn / Referrals).
  3. Withdrawal History card: heading + subtitle, then common `DataTable` (Withdrawal ID, Payment method with bKash/Nagad glyph, Account number, Amount, Date, Status pill Paid/Rejected/Pending) + summary + numbered `Pagination` (7/page).
- Props / variants:
  | Prop        | Type                                   | Default                                 | Description                |
  | :---------- | :------------------------------------- | :-------------------------------------- | :------------------------- |
  | `data`      | `AffiliatePaymentsEarningsPageDataDto` | `AFFILIATE_PAYMENTS_EARNINGS_MOCK_DATA` | Metrics + withdrawal rows  |
  | `className` | `string`                               | `undefined`                             | Outer wrapper overrides    |
- Slots / composition: `Button`, common `DataTable` (+ `Pagination`), `AffiliateWithdrawModal`, Lucide icons (`Copy`, `Wallet`, `HandCoins`, `Clock`, `CheckCircle2`, `UserPlus`).
- Used in: `src/app/[locale]/(dashboard)/affiliate/dashboard/payments-earnings/page.tsx`

### AffiliateWithdrawModal

- Path: `src/features/affiliate/components/AffiliateWithdrawModal.tsx`
- Type: feature
- Purpose: Affiliate “Withdraw now” dialog — Payment method (bKash / Nagad), Account number, Requested amount; Cancel / Submit. Valid submit prepends a Pending row to Withdrawal History.
- LAYOUT SIGNATURE: Shared `Modal` (`max-w-[420px]`) → form stack (`gap-4`): payment method select, account number input, requested amount input → footer Cancel (orange outline) + Submit (primary).
- Props / variants:
  | Prop        | Type                                           | Default | Description                |
  | :---------- | :--------------------------------------------- | :------ | :------------------------- |
  | `open`      | `boolean`                                      | required | Dialog visibility          |
  | `onClose`   | `() => void`                                   | required | Close handler              |
  | `onSubmit`  | `(values: AffiliateWithdrawFormValues) => void`| required | Validated form submit      |
- Slots / composition: shared `Modal`, `Button`.
- Used in: `AffiliatePaymentsEarningsView`

### InstructorEarningsView

- Path: `src/features/instructor/components/InstructorEarningsView.tsx`
- Type: feature
- Purpose: Instructor "Earnings" portal page with KPI metric cards, course-wise orange bar chart with period filter, next-payout progress card, and alternating-row payment history table matching My Students typography.
- LAYOUT SIGNATURE: Full-width dashboard view on `#F7F7F5` (`flex flex-col gap-6 sm:gap-7 font-plus-jakarta-sans`):
  1. Header: Title + subtitle left; orange `Withdraw` `Button` right (`h-[39px] rounded-[9px] text-[13px] font-bold`).
  2. 4 KPI cards (`grid` 1→2→4 cols): White `rounded-[14px] border-[#E9E9EC] p-[18px]` with `#FFF3EB`/`#FD640F` icon tile (`Wallet` / `Clock` / `CircleCheck` / `Share2`), label (`text-xs text-[#6D6F78]`), extrabold value (`text-xl sm:text-2xl`).
  3. Chart + Next payout (`xl:grid-cols-12`):
     - Chart (`xl:col-span-8`): Course-wise orange bars (`bg-[#FD640F] rounded-t-[7px]`), period caption, `Last 30 days` dropdown.
     - Next payout (`xl:col-span-4`): Pending pill (`#FFF3EB`/`#DF5000`), estimated amount, expected date, orange progress bar on `#EEEEEE`, admin note.
  4. Payment History table: Alternating `#FEF5E7` / white rows, columns Date/Type/Account Type/Account Number/Amount/Status (`#22BB33` approved), My Students font scale, `#F2F0ED` footer + `<Pagination />`.
  5. Withdraw Funds modal (opened by header `Withdraw` CTA): Centered white card (`max-w-[420px] rounded-[16px]`) with title + circular close `X`, Amount + Bkash Number inputs (`h-11 rounded-[10px] border-[#E0E0E0]`), footer `Cancel` (orange outline) + `Submit` (primary). Valid submit prepends a Pending row to payment history.
- Props / variants:
  | Prop          | Type                            | Default                         | Description                         |
  | :------------ | :------------------------------ | :------------------------------ | :---------------------------------- |
  | `initialData` | `InstructorEarningsPageDataDto` | `INSTRUCTOR_EARNINGS_MOCK_DATA` | Metrics, chart, payout, history     |
  | `pageSize`    | `number`                        | `7`                             | Payment history rows per page       |
  | `className`   | `string`                        | `undefined`                     | Custom outer wrapper CSS classes    |
- Slots / composition: `Button`, `Pagination`, Lucide icons.
- Used in: `src/app/[locale]/(dashboard)/instructor/dashboard/earnings/page.tsx`









### SaeLandingView

- Path: `src/features/sae-landing/components/SaeLandingView.tsx`
- Type: feature (client orchestrator)
- Purpose: SAE admission landing page shell; owns registration-modal mode, finder department, urgency popup (6s timer + exit-intent, `sessionStorage` key `maktech_18dec_popup_seen`) and the shared countdown.
- LAYOUT SIGNATURE: Sticky top stack (`sticky top-0 z-40`: urgency bar + header together) → `main` [hero, circular board, pain points, system, curriculum, mentors, FAQ, admission] → footer; registration modal and urgency popup rendered last.
- Props: `data: SaeLandingPageDataDto`. Registrations are submitted client-side through `getSaeLandingService()`; when `NEXT_PUBLIC_EMAILJS_SERVICE_ID` / `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID` / `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY` are set they are emailed via EmailJS (`SaeLandingEmailJsRepository`), otherwise the mock/API repository is used.
- Used in: `src/app/[locale]/(landing)/sae-admission/page.tsx` (route `/sae-admission`, no site Header/Footer).

### SaeUrgencyBar

- Path: `src/features/sae-landing/components/SaeUrgencyBar.tsx`
- Type: feature
- Purpose: Sticky top strip with batch alert, live countdown chip and "confirm seat" CTA.
- LAYOUT SIGNATURE: Full-width dark bar (sticks via the wrapper in `SaeLandingView`, together with the header) → Container row: [pulse dot + badge text] [countdown chip d:h:m:s] [circulars link + primary CTA]; wraps on mobile.
- Used in: `SaeLandingView`.

### SaeLandingHeader

- Path: `src/features/sae-landing/components/SaeLandingHeader.tsx`
- Type: feature
- Purpose: Landing-only header without site navigation.
- LAYOUT SIGNATURE: Dark bar → Container row: [BrandLogo + brand + tagline] [anchor nav, lg+] [demo outline button (sm+)] [admission primary button].
- Used in: `SaeLandingView`.

### SaeHeroSection

- Path: `src/features/sae-landing/components/SaeHeroSection.tsx`
- Type: feature
- Purpose: Landing hero with status pill, h1, countdown card, CTAs, trust list and pattern strip, plus the admission finder card.
- LAYOUT SIGNATURE: Dark `Section` with dot-grid + glow decor → 12-col grid: left 7 cols (status pill, h1, text, countdown card, 2 CTAs, trust list, pattern strip) · right 5 cols (`SaeAdmissionFinder`); stacks on mobile.
- Used in: `SaeLandingView`.

### SaeAdmissionFinder

- Path: `src/features/sae-landing/components/SaeAdmissionFinder.tsx`
- Type: feature (client)
- Purpose: Hero side card — locked track + department select. CTA opens name/phone lead modal; on confirm saves via the same `submitRegistration` path as the admission form (`source: "syllabus"`), then downloads the SAE syllabus PDF from `data.syllabusPdfHref`.
- LAYOUT SIGNATURE: White rounded card → header (eyebrow + title left, Badge right) → read-only track box → department select + hint → full-width CTA → footnote; `SaeSyllabusLeadModal` overlays on CTA.
- Props: `data`, `departments`, `department`, `onDepartmentChange`, `onSubmitRegistration`, optional `onSubmit`.
- Used in: `SaeHeroSection`.

### SaeSyllabusLeadModal

- Path: `src/features/sae-landing/components/SaeSyllabusLeadModal.tsx`
- Type: feature (client)
- Purpose: Name + phone gate before finder syllabus PDF download; persists lead through parent `onConfirm` (registration submit) before download. Phone accepts digits only (`01XXXXXXXXX`).
- LAYOUT SIGNATURE: Shared `Modal` (`max-w-md`) → name/phone inputs → primary “Submit & download” CTA; stays open on submit error.
- Props: `open`, `data` (`SaeFinderLeadModalDto`), `onClose`, `onConfirm({ fullName, phoneNumber }) => Promise<SaeRegistrationResponseDto>`.
- Used in: `SaeAdmissionFinder`.

### SaeCountdownCells

- Path: `src/features/sae-landing/components/SaeCountdownCells.tsx`
- Type: feature
- Purpose: Four-unit countdown display (hooks: `useCountdown` — `useSyncExternalStore`, zeros on the server).
- LAYOUT SIGNATURE: `grid grid-cols-4`; `hero` = separate dark tiles, `popup` = one soft-orange strip.
- Props: `parts`, `variant: "hero" | "popup"`, `dayLabel/hourLabel/minLabel/secLabel`.
- Used in: `SaeHeroSection`, `SaeUrgencyPopup`.

### SaeSectionHeading

- Path: `src/features/sae-landing/components/SaeSectionHeading.tsx`
- Type: feature
- Purpose: Eyebrow badge + h2 + description block for landing sections.
- LAYOUT SIGNATURE: Stack — optional `Badge` (`soft` / `inverse`) → h2 → optional description; `align: "left" | "center"`.
- Used in: `SaeCircularBoard`, `SaePainPointsSection`, `SaeSystemSection`, `SaeCurriculumSection`, `SaeMentorsSection`.

### SaeRichText

- Path: `src/features/sae-landing/components/SaeRichText.tsx`
- Type: feature
- Purpose: Renders `{text, tone?: strong | accent | link, href?}` segments instead of raw HTML.
- LAYOUT SIGNATURE: Inline fragments only; inherits typography from the parent.
- Used in: hero, finder, board, FAQ, popup.

### SaeCircularBoard

- Path: `src/features/sae-landing/components/SaeCircularBoard.tsx`
- Type: feature (client — tab filter)
- Purpose: Running government circulars with ALL / SAE / AE / LEC tabs.
- LAYOUT SIGNATURE: Section → header row (heading left, tab pills right) → 1/2/3-col card grid; card = org + category Badge + meta rows + footer (status label + CTA).
- Used in: `SaeLandingView`.

### SaePainPointsSection

- Path: `src/features/sae-landing/components/SaePainPointsSection.tsx`
- Type: feature
- Purpose: Numbered pain-point cards and a dark callout with CTA.
- LAYOUT SIGNATURE: White section → centered heading → 1/2/3-col cards (number tile left, text right) → dark callout with orange left border (text left, CTA right).
- Used in: `SaeLandingView`.

### SaeSystemSection

- Path: `src/features/sae-landing/components/SaeSystemSection.tsx`
- Type: feature
- Purpose: Three-step system cards; a step with `badge` is highlighted.
- LAYOUT SIGNATURE: Section → centered heading → 1/3-col cards (number tile, title, text, check-list); highlighted card has orange border + floating badge.
- Used in: `SaeLandingView`.

### SaeCurriculumSection

- Path: `src/features/sae-landing/components/SaeCurriculumSection.tsx`
- Type: feature (client — department tabs)
- Purpose: Electrical / Electronics syllabus modules plus the enrollment card.
- LAYOUT SIGNATURE: Section → header row (heading left, tabs right) → 12-col grid: 8 cols syllabus panel (2-col module list) · 4 cols dark enroll card (badge, title, text, highlights, 2 CTAs).
- Used in: `SaeLandingView`.

### SaeMentorsSection

- Path: `src/features/sae-landing/components/SaeMentorsSection.tsx`
- Type: feature
- Purpose: Mentor cards and alumni feedback.
- LAYOUT SIGNATURE: Section → centered heading → 3-col mentor cards (code tile + title/role, description) → 2-col feedback cards (stars + badge, quote, author).
- Used in: `SaeLandingView`.

### SaeFaqSection

- Path: `src/features/sae-landing/components/SaeFaqSection.tsx`
- Type: feature (client — accordion, one open at a time)
- Purpose: Guarantee banner + FAQ accordion.
- LAYOUT SIGNATURE: White section → narrow column: soft-orange banner (icon tile + text) → centered heading → stacked bordered accordion rows (question button + plus/minus, answer panel).
- Used in: `SaeLandingView`.

### SaeAdmissionSection

- Path: `src/features/sae-landing/components/SaeAdmissionSection.tsx`
- Type: feature
- Purpose: Final admission CTA with contact card and inline registration form.
- LAYOUT SIGNATURE: Dark section → narrow 12-col grid: left 6 cols (badge pill, h2, text, contact card) · right 6 cols white form card; stacks on mobile.
- Used in: `SaeLandingView`.

### SaeRegistrationForm

- Path: `src/features/sae-landing/components/SaeRegistrationForm.tsx`
- Type: feature (client)
- Purpose: Name, phone, locked track, department, optional goal radios, submit + success state.
- LAYOUT SIGNATURE: Vertical stack; `inline` mode = track + department 2-col row + goal radios, success box below the form; `admission` / `demo` modes = compact stack, success box replaces the form.
- Used in: `SaeAdmissionSection`, `SaeRegistrationModal`.

### SaeRegistrationModal

- Path: `src/features/sae-landing/components/SaeRegistrationModal.tsx`
- Type: feature (client)
- Purpose: Admission / demo registration dialog built on the shared `Modal`.
- LAYOUT SIGNATURE: `Modal` with eyebrow (brand • soft Badge), title, subtitle → modal-mode `SaeRegistrationForm`.
- Used in: `SaeLandingView`.

### SaeUrgencyPopup

- Path: `src/features/sae-landing/components/SaeUrgencyPopup.tsx`
- Type: feature (client)
- Purpose: Timed / exit-intent launch alert.
- LAYOUT SIGNATURE: Blur overlay → white `max-w-lg` card: dark header (close X, flame Badge, h2 with orange days) → body (text, soft countdown strip, check-list, 2 stacked CTAs).
- Used in: `SaeLandingView`.

### SaeLandingFooter

- Path: `src/features/sae-landing/components/SaeLandingFooter.tsx`
- Type: feature
- Purpose: Landing footer with copyright and circular reference line.
- LAYOUT SIGNATURE: Darkest bar → Container row: ["M" tile + copyright] · [reference line]; stacks centered on mobile.
- Used in: `SaeLandingView`.
