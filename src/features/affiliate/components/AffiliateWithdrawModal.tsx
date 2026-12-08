"use client";

import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";

import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";

import type { AffiliatePaymentMethod } from "../types/paymentsEarnings";

export interface AffiliateWithdrawFormValues {
  paymentMethod: AffiliatePaymentMethod;
  accountNumber: string;
  amount: number;
}

export interface AffiliateWithdrawModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (values: AffiliateWithdrawFormValues) => void;
}

/**
 * Affiliate withdraw dialog — Payment method, Account number, Requested amount.
 * Built on the shared `Modal`.
 * LAYOUT: Modal → form fields → Cancel / Submit footer.
 */
export function AffiliateWithdrawModal({
  open,
  onClose,
  onSubmit,
}: AffiliateWithdrawModalProps) {
  const t = useTranslations("affiliatePaymentsEarnings.withdrawModal");

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={t("title")}
      closeLabel={t("closeAria")}
      maxWidthClassName="max-w-[420px]"
    >
      {open ? (
        <WithdrawForm key="withdraw-form" onClose={onClose} onSubmit={onSubmit} />
      ) : null}
    </Modal>
  );
}

interface WithdrawFormProps {
  onClose: () => void;
  onSubmit: (values: AffiliateWithdrawFormValues) => void;
}

function WithdrawForm({ onClose, onSubmit }: WithdrawFormProps) {
  const t = useTranslations("affiliatePaymentsEarnings.withdrawModal");
  const [paymentMethod, setPaymentMethod] =
    useState<AffiliatePaymentMethod>("bkash");
  const [accountNumber, setAccountNumber] = useState("");
  const [amount, setAmount] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const trimmedAccount = accountNumber.trim();
    const numericAmount = Number(amount.trim().replace(/[^0-9.]/g, ""));

    if (!trimmedAccount || trimmedAccount.replace(/\D/g, "").length < 11) {
      setError(t("invalidAccountToast"));
      return;
    }

    if (!amount.trim() || Number.isNaN(numericAmount) || numericAmount <= 0) {
      setError(t("invalidAmountToast"));
      return;
    }

    onSubmit({
      paymentMethod,
      accountNumber: trimmedAccount,
      amount: numericAmount,
    });
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-2.5 font-plus-jakarta-sans text-xs font-medium text-red-600">
          {error}
        </div>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="affiliate-withdraw-method"
          className="font-plus-jakarta-sans text-xs font-semibold text-[#121212] sm:text-sm"
        >
          {t("paymentMethodLabel")}
        </label>
        <select
          id="affiliate-withdraw-method"
          value={paymentMethod}
          onChange={(e) =>
            setPaymentMethod(e.target.value as AffiliatePaymentMethod)
          }
          className="h-11 w-full rounded-[10px] border border-[#E0E0E0] bg-white px-3.5 font-plus-jakarta-sans text-sm text-[#121212] focus:border-[#FD640F] focus:outline-none focus:ring-2 focus:ring-[#FD640F]/15"
        >
          <option value="bkash">{t("methods.bkash")}</option>
          <option value="nagad">{t("methods.nagad")}</option>
        </select>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="affiliate-withdraw-account"
          className="font-plus-jakarta-sans text-xs font-semibold text-[#121212] sm:text-sm"
        >
          {t("accountNumberLabel")}
        </label>
        <input
          id="affiliate-withdraw-account"
          type="text"
          inputMode="tel"
          value={accountNumber}
          onChange={(e) => setAccountNumber(e.target.value)}
          placeholder={t("accountNumberPlaceholder")}
          autoComplete="off"
          className="h-11 w-full rounded-[10px] border border-[#E0E0E0] bg-white px-3.5 font-plus-jakarta-sans text-sm text-[#121212] placeholder:text-[#9B9B9F] focus:border-[#FD640F] focus:outline-none focus:ring-2 focus:ring-[#FD640F]/15"
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="affiliate-withdraw-amount"
          className="font-plus-jakarta-sans text-xs font-semibold text-[#121212] sm:text-sm"
        >
          {t("amountLabel")}
        </label>
        <input
          id="affiliate-withdraw-amount"
          type="text"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder={t("amountPlaceholder")}
          autoComplete="off"
          className="h-11 w-full rounded-[10px] border border-[#E0E0E0] bg-white px-3.5 font-plus-jakarta-sans text-sm text-[#121212] placeholder:text-[#9B9B9F] focus:border-[#FD640F] focus:outline-none focus:ring-2 focus:ring-[#FD640F]/15"
        />
      </div>

      <div className="mt-1 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-10 min-w-[110px] cursor-pointer items-center justify-center rounded-[10px] border border-[#FD640F] bg-white px-5 font-plus-jakarta-sans text-sm font-semibold text-[#121212] transition-colors hover:bg-[#FFF2EB]"
        >
          {t("cancel")}
        </button>
        <Button
          type="submit"
          variant="primary"
          className="h-10 min-w-[110px] rounded-[10px] px-5 font-plus-jakarta-sans text-sm font-bold shadow-none"
        >
          {t("submit")}
        </Button>
      </div>
    </form>
  );
}
