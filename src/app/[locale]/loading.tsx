import { useTranslations } from "next-intl";

export default function Loading() {
  const t = useTranslations("common");

  return (
    <div aria-live="polite" aria-busy="true" data-demo="true">
      <p>{t("loading")}</p>
    </div>
  );
}
