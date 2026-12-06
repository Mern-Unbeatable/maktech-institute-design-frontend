"use client";

import { useTranslations } from "next-intl";
import { useEffect } from "react";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorBoundary({ error, reset }: ErrorProps) {
  const t = useTranslations("common");

  useEffect(() => {
    console.error("Application error boundary triggered:", error);
  }, [error]);

  return (
    <main data-demo="true">
      <h1>{t("errorTitle")}</h1>
      <p>{error.message || t("errorMessage")}</p>
      <button type="button" onClick={() => reset()}>
        {t("retry")}
      </button>
    </main>
  );
}
