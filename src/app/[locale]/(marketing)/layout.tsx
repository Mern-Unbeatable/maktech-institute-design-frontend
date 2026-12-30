import { getLocale } from "next-intl/server";

import { MarketingFloatingActions } from "@/components/common/MarketingFloatingActions";
import { ScrollToTopOnRouteChange } from "@/components/common/ScrollToTopOnRouteChange";
import { Footer, Header } from "@/components/layout";
import type { CoursesMegaMenuData } from "@/features/courses/types";
import { EeeOfferModal } from "@/features/eee-mcq-landing/components/EeeOfferModal";
import { container } from "@/lib/container";

interface MarketingLayoutProps {
  children: React.ReactNode;
}

export default async function MarketingLayout({ children }: MarketingLayoutProps) {
  const locale = await getLocale();
  let megaMenuData: CoursesMegaMenuData = { categories: [], coursesByCategory: {} };
  try {
    megaMenuData = await container.getCourseService().getMegaMenuData(locale);
  } catch {
    megaMenuData = { categories: [], coursesByCategory: {} };
  }

  return (
    <>
      <ScrollToTopOnRouteChange />
      <Header megaMenuData={megaMenuData} />
      {/*
        Do not wrap children in flex-1: that sticky-footer stretch leaves a tall empty
        band under short pages (e.g. checkout success). Footer should follow content.
      */}
      {children}
      <Footer />
      <MarketingFloatingActions />
      <EeeOfferModal />
    </>
  );
}
