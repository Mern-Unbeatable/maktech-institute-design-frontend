import { ScrollToTopButton } from "@/components/common";
import { Footer, Header } from "@/components/layout";

interface MarketingLayoutProps {
  children: React.ReactNode;
}

export default function MarketingLayout({ children }: MarketingLayoutProps) {
  return (
    <>
      <Header />
      <div className="flex flex-1 flex-col">{children}</div>
      <Footer />
      <ScrollToTopButton />
    </>
  );
}

