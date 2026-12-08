"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect } from "react";

function scrollWindowToTop() {
  if (typeof window === "undefined") return;

  try {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  } catch {
    // ignore
  }

  // Prefer "auto" — "instant" is unsupported in some browsers and can throw
  window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
}

/**
 * Marketing layout keeps Header/Footer mounted across soft navigations (e.g. cart → checkout).
 * That preserves scroll offset, so pages like /checkout?from=cart can open mid/footer view.
 * Force the window to the top on every pathname / search change.
 */
function ScrollToTopOnRouteChangeInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams.toString();

  useEffect(() => {
    scrollWindowToTop();

    const frame = window.requestAnimationFrame(() => {
      scrollWindowToTop();
    });
    const t0 = window.setTimeout(scrollWindowToTop, 0);
    const t1 = window.setTimeout(scrollWindowToTop, 50);
    const t2 = window.setTimeout(scrollWindowToTop, 150);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(t0);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname, search]);

  return null;
}

export function ScrollToTopOnRouteChange() {
  return (
    <Suspense fallback={null}>
      <ScrollToTopOnRouteChangeInner />
    </Suspense>
  );
}
