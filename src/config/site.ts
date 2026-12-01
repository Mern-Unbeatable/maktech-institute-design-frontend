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
  },
} as const;

export type SiteConfig = typeof siteConfig;
