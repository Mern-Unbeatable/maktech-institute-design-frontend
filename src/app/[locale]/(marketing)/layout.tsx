import { MarketingFloatingActions } from "@/components/common/MarketingFloatingActions";
import { ScrollToTopOnRouteChange } from "@/components/common/ScrollToTopOnRouteChange";
import { Footer, Header } from "@/components/layout";

interface MarketingLayoutProps {
  children: React.ReactNode;
}

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <>
      <ScrollToTopOnRouteChange />
      <Header />
      {/*
        Do not wrap children in flex-1: that sticky-footer stretch leaves a tall empty
        band under short pages (e.g. checkout success). Footer should follow content.
      */}
      {children}
      <Footer />
      <MarketingFloatingActions />
    </>
  );
}
