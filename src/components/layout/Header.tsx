import { useTranslations } from "next-intl";

import { BrandLogo } from "@/components/common/BrandLogo";
import { Container } from "@/components/common/Container";
import { Image } from "@/components/common/Image";
import { LanguageSwitcher } from "@/components/common/LanguageSwitcher";
import { Button } from "@/components/ui/Button";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { HeaderCartButton } from "./HeaderCartButton";
import { MobileMenu } from "./MobileMenu";
import { Navbar } from "./Navbar";
import { SearchBar } from "./SearchBar";

export interface HeaderProps {
  className?: string;
  logoSrc?: string;
}

/**
 * Production Header component translated directly from Figma specification.
 *
 * LAYOUT ANATOMY:
 * - Left: Brand Logo (Vector SVG or 90x94 Image) + Navbar ("All Courses" with ChevronDown + "Store")
 * - Center: SearchBar (Pill with Search icon and Plus Jakarta Sans placeholder, max-w-[726px])
 * - Right: Action controls (LanguageSwitcher pill + ShoppingCart) + Auth buttons ("Log In" + "Sign Up Free" CTA)
 * - Mobile: Responsive hamburger drawer via MobileMenu
 */
export function Header({ className, logoSrc }: HeaderProps) {
  const t = useTranslations("header");

  return (
    <header
      className={cn(
        "border-brand-border-header bg-brand-header sticky top-0 z-50 w-full border-b py-2.5 transition-colors sm:py-3 lg:py-4",
        className,
      )}
    >
      <Container className="flex min-w-0 items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Left: Brand Logo & Navigation */}
        <div className="flex shrink-0 items-center gap-4 lg:gap-10">
          <Link href="/" className="flex items-center" aria-label="MAKTECH Institute Home">
            {logoSrc ? (
              <Image
                src={logoSrc}
                alt="MAKTECH Institute"
                width={90}
                height={94}
                priority
                className="h-11 w-auto object-contain sm:h-13 md:h-16 lg:h-20"
              />
            ) : (
              <BrandLogo className="h-11 w-auto sm:h-13 md:h-16 lg:h-20" priority />
            )}
          </Link>

          <Navbar className="hidden lg:flex" />
        </div>

        {/* Center: Search Bar (Mobile, Tablet, Desktop) */}
        <div className="flex min-w-0 flex-1 justify-center px-1 sm:px-2 md:px-4">
          <SearchBar className="min-w-0" />
        </div>

        {/* Right: Controls & Auth (Desktop) */}
        <div className="hidden shrink-0 items-center gap-6 lg:flex xl:gap-7">
          <div className="flex items-center gap-5">
            <LanguageSwitcher variant="pill" />
            <HeaderCartButton
              ariaLabel={t("cart")}
              className="size-7"
              iconClassName="size-6"
            />
          </div>

          <div className="flex items-center gap-5">
            <Link
              href="/login"
              className="font-manrope text-brand-primary text-base font-semibold transition-opacity hover:opacity-80"
            >
              {t("login")}
            </Link>
            <Link href="/signup">
              <Button variant="primary">{t("signUp")}</Button>
            </Link>
          </div>
        </div>

        {/* Mobile & Tablet: Cart + Menu Toggle */}
        <div className="flex shrink-0 items-center gap-1 sm:gap-2 lg:hidden">
          <HeaderCartButton
            ariaLabel={t("cart")}
            className="size-9 sm:size-10"
            iconClassName="size-5"
          />
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
