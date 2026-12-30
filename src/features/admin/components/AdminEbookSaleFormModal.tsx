"use client";

import { useTranslations } from "next-intl";
import { type FormEvent, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

import { type AdminEbookSale, resendAdminEbookSale } from "../api/adminEbookSalesApi";
import { studentApiErrorMessage } from "../api/adminStudentsApi";

export interface AdminEbookSaleFormModalProps {
  /** The sale to resend; `null` keeps the dialog closed. */
  sale: AdminEbookSale | null;
  onClose: () => void;
  onSent: (sale: AdminEbookSale) => void;
}

/**
 * Resend dialog for one EEE MCQ sale, with an editable buyer email.
 * LAYOUT: Shared `Modal` → email field → Cancel / Send.
 */
export function AdminEbookSaleFormModal({ sale, onClose, onSent }: AdminEbookSaleFormModalProps) {
  const t = useTranslations("adminEbookSales.form");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const close = () => {
    if (busy) return;
    setError(null);
    onClose();
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!sale) return;
    const email = String(new FormData(event.currentTarget).get("buyerEmail") ?? "").trim();

    setBusy(true);
    setError(null);
    try {
      onSent(await resendAdminEbookSale(sale.id, email));
    } catch (err) {
      setError(studentApiErrorMessage(err, t("error")));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Modal
      open={sale !== null}
      onClose={close}
      title={t("resendTitle")}
      description={t("resendDescription")}
      closeLabel={t("close")}
      maxWidthClassName="max-w-lg"
    >
      <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
        {error ? (
          <div
            role="alert"
            className="font-plus-jakarta-sans rounded-lg border border-red-200 bg-red-50 p-2.5 text-xs font-medium text-red-600"
          >
            {error}
          </div>
        ) : null}

        <label className="font-plus-jakarta-sans flex flex-col gap-1.5 text-xs font-semibold text-[#121212] sm:text-sm">
          {t("email")}
          <input
            key={sale?.id}
            name="buyerEmail"
            type="email"
            required
            maxLength={254}
            defaultValue={sale?.buyerEmail}
            placeholder="name@gmail.com"
            className="font-plus-jakarta-sans h-11 w-full rounded-[10px] border border-[#E0E0E0] bg-white px-3.5 text-sm font-normal text-[#121212] focus:border-[#FD640F] focus:ring-2 focus:ring-[#FD640F]/15 focus:outline-none"
          />
        </label>

        <div className="mt-1 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={close}
            disabled={busy}
            className="font-plus-jakarta-sans inline-flex h-10 min-w-[110px] cursor-pointer items-center justify-center rounded-[10px] border border-[#FD640F] bg-white px-5 text-sm font-semibold text-[#121212] transition-colors hover:bg-[#FFF2EB]"
          >
            {t("cancel")}
          </button>
          <Button
            type="submit"
            disabled={busy}
            className="font-plus-jakarta-sans h-10 min-w-[110px] rounded-[10px] px-5 text-sm font-bold shadow-none"
          >
            {t(busy ? "sending" : "send")}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
