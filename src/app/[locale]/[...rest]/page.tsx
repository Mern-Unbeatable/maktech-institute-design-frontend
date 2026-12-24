import { notFound } from "next/navigation";

/**
 * Catch-all route inside [locale].
 * Catches any unmatched route within the localized application tree and triggers
 * the localized not-found boundary (src/app/[locale]/not-found.tsx).
 *
 * This ensures the application layout and client-side SPA router remain mounted,
 * allowing instant client-side SPA navigation without full page refreshes.
 */
export default function CatchAllPage() {
  notFound();
}
