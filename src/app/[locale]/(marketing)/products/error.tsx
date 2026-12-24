"use client";

import { useEffect } from "react";

interface ProductsErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ProductsError({ error, reset }: ProductsErrorProps) {
  useEffect(() => {
    console.error("Products domain error encountered:", error);
  }, [error]);

  return (
    <main role="alert">
      <h2>Failed to load products</h2>
      <p>{error.message || "An error occurred while fetching the catalog."}</p>
      <button type="button" onClick={() => reset()}>
        Retry loading
      </button>
    </main>
  );
}
