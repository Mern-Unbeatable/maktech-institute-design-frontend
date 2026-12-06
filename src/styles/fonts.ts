import { Hind_Siliguri, Inter, Manrope, Plus_Jakarta_Sans } from "next/font/google";

export const englishFont = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-english",
});

export const banglaFont = Hind_Siliguri({
  weight: ["400", "500", "600", "700"],
  subsets: ["bengali"],
  display: "swap",
  variable: "--font-bangla",
});

export const manropeFont = Manrope({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-manrope",
});

export const plusJakartaSansFont = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta-sans",
});

export function getLocaleFontClass(locale: string): string {
  return locale === "bn" ? banglaFont.className : englishFont.className;
}

export function getLocaleFontVariables(): string {
  return `${englishFont.variable} ${banglaFont.variable} ${manropeFont.variable} ${plusJakartaSansFont.variable}`;
}
