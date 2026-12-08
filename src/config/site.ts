import { env } from "./env";

export const siteConfig = {
  name: "MAKTECH Institute",
  shortName: "MAKTECH",
  description: "Premier Technology & Vocational Training Institute",
  url: env.NEXT_PUBLIC_APP_URL,
  ogImage: `${env.NEXT_PUBLIC_APP_URL}/og.png`,
  defaultLocale: env.NEXT_PUBLIC_DEFAULT_LOCALE,
  locales: ["en", "bn"] as const,
  links: {
    twitter: "https://twitter.com/maktech",
    github: "https://github.com/maktech",
    /** Public WhatsApp chat (digits only after country code for wa.me). */
    whatsapp: "https://wa.me/8801897669232",
  },
  /** Meta (Facebook) Pixel ID — base PageView snippet in root layout `<head>`. */
  metaPixelId: "2387373068334658",
} as const;

export type SiteConfig = typeof siteConfig;
