"use client";

import { type FormEvent, useId, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

import type {
  SaeFinderLeadModalDto,
  SaeRegistrationResponseDto,
} from "../types";

export interface SaeSyllabusLeadModalProps {
  open: boolean;
  data: SaeFinderLeadModalDto;
  onClose: () => void;
  /**
   * Persist the lead (same path as SAE registration), then parent may download.
   * Return the registration response so the modal can show errors without closing.
   */
  onConfirm: (lead: {
    fullName: string;
    phoneNumber: string;
  }) => Promise<SaeRegistrationResponseDto>;
}

const INPUT_CLASS =
  "border-brand-border-subtle focus:ring-brand-action text-brand-hero-dark h-11 w-full rounded-xl border bg-white px-3.5 text-sm focus:ring-2 focus:outline-none";

/** Digits only — BD mobile shape `01XXXXXXXXX` (11 digits). */
const BD_MOBILE_PREFIX = "01";
const BD_MOBILE_PATTERN = /^01\d{9}$/;

/** Keeps the `01` prefix locked; strips non-digits; caps at 11. */
function normalizeBdMobileInput(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith(BD_MOBILE_PREFIX)) {
    return digits.slice(0, 11);
  }
  if (digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return `${BD_MOBILE_PREFIX}${digits}`.slice(0, 11);
}

/**
 * Name + phone gate before finder syllabus PDF download.
 * LAYOUT: Shared `Modal` → name/phone fields → primary submit CTA.
 */
export function SaeSyllabusLeadModal({
  open,
  data,
  onClose,
  onConfirm,
}: SaeSyllabusLeadModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={data.title}
      description={data.description}
      closeLabel={data.closeLabel}
      maxWidthClassName="max-w-md"
    >
      {open ? (
        <SaeSyllabusLeadForm
          key="lead-form"
          data={data}
          onConfirm={onConfirm}
        />
      ) : null}
    </Modal>
  );
}

interface SaeSyllabusLeadFormProps {
  data: SaeFinderLeadModalDto;
  onConfirm: (lead: {
    fullName: string;
    phoneNumber: string;
  }) => Promise<SaeRegistrationResponseDto>;
}

function SaeSyllabusLeadForm({ data, onConfirm }: SaeSyllabusLeadFormProps) {
  const nameId = useId();
  const phoneId = useId();
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState(BD_MOBILE_PREFIX);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = fullName.trim();
    const phone = phoneNumber.trim();

    if (!name) {
      setError(data.nameRequired);
      return;
    }
    if (phone === BD_MOBILE_PREFIX) {
      setError(data.phoneRequired);
      return;
    }
    // Exactly 11 digits — not fewer, not more (input also caps at 11).
    if (phone.length !== 11 || !BD_MOBILE_PATTERN.test(phone)) {
      setError(data.phoneInvalid);
      return;
    }

    setError(null);
    setIsSubmitting(true);
    try {
      const response = await onConfirm({
        fullName: name,
        phoneNumber: phone,
      });
      if (!response.success) {
        setError(data.submitError);
      }
    } catch {
      setError(data.submitError);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      {error ? (
        <p
          role="alert"
          className="font-plus-jakarta-sans rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600"
        >
          {error}
        </p>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={nameId}
          className="font-plus-jakarta-sans text-brand-hero-dark text-sm font-bold"
        >
          {data.nameLabel}
        </label>
        <input
          id={nameId}
          type="text"
          autoComplete="name"
          value={fullName}
          onChange={(event) => setFullName(event.target.value)}
          placeholder={data.namePlaceholder}
          disabled={isSubmitting}
          className={INPUT_CLASS}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={phoneId}
          className="font-plus-jakarta-sans text-brand-hero-dark text-sm font-bold"
        >
          {data.phoneLabel}
        </label>
        <input
          id={phoneId}
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          minLength={11}
          maxLength={11}
          value={phoneNumber}
          onChange={(event) =>
            setPhoneNumber(normalizeBdMobileInput(event.target.value))
          }
          placeholder={data.phonePlaceholder}
          disabled={isSubmitting}
          className={INPUT_CLASS}
        />
      </div>

      <Button
        type="submit"
        disabled={isSubmitting || phoneNumber.length !== 11}
        className="mt-1 w-full rounded-xl py-3.5 text-sm font-bold"
      >
        {data.submitLabel}
      </Button>
    </form>
  );
}
