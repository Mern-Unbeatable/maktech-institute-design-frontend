import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("common");

  return (
    <main data-demo="true">
      <h1>{t("notFoundTitle")}</h1>
      <p>{t("notFoundMessage")}</p>
      <Link href="/">{t("backToHome")}</Link>
    </main>
  );
}
