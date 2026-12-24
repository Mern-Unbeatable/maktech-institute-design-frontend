import "@/styles/globals.css";

import { NextIntlClientProvider } from "next-intl";

import { NotFoundView } from "@/components/common/NotFoundView";
import enMessages from "@/messages/en.json";
import { getLocaleFontClass, getLocaleFontVariables } from "@/styles/fonts";

/**
 * Root 404 page fallback.
 * Catches unlocalized root paths (e.g. /random-url outside [locale]) and replaces
 * Next.js's default black 404 screen with MakTech's branded animated 404 view.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={getLocaleFontVariables()} suppressHydrationWarning>
      <body
        className={`${getLocaleFontClass("en")} bg-[#FAF8F5] text-neutral-900 min-h-screen flex flex-col antialiased`}
      >
        <NextIntlClientProvider locale="en" messages={enMessages}>
          <NotFoundView />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
