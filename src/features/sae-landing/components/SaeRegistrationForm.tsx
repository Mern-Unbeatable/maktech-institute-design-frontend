"use client";

import { Check } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

import type {
  SaeDepartment,
  SaeDepartmentOptionDto,
  SaeRegistrationFormDto,
  SaeRegistrationGoal,
  SaeRegistrationMode,
  SaeRegistrationResponseDto,
  SaeRegistrationSubmissionDto,
} from "../types";

export interface SaeRegistrationFormProps {
  /** `inline` = admission section card (goal radios, form stays after success); otherwise modal modes (form is replaced by the success box) */
  mode: "inline" | SaeRegistrationMode;
  data: SaeRegistrationFormDto;
  departments: SaeDepartmentOptionDto[];
  defaultDepartment: SaeDepartment;
  onSubmit: (
    values: SaeRegistrationSubmissionDto,
  ) => Promise<SaeRegistrationResponseDto>;
}

const INPUT_CLASS =
  "border-brand-border-subtle focus:ring-brand-action text-brand-hero-dark w-full rounded-xl border bg-white text-sm focus:ring-2 focus:outline-none";

/**
 * Registration form (name, phone, locked track, department, optional goal radios, submit) with success state.
 * LAYOUT: Vertical stack (`space-y-4`); inline variant puts track + department in a 2-col row and adds a 2-col goal radio grid;
 * success = soft-orange bordered box (inline: below the form, modal: replaces the form).
 */
export function SaeRegistrationForm({
  mode,
  data,
  departments,
  defaultDepartment,
  onSubmit,
}: SaeRegistrationFormProps) {
  const isInline = mode === "inline";
  const defaultGoal: SaeRegistrationGoal =
    mode === "demo" ? "Free Demo Class" : "Direct Admission";
  const uid = useId();

  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("01");
  const [department, setDepartment] = useState<SaeDepartment>(defaultDepartment);
  const [goal, setGoal] = useState<SaeRegistrationGoal>(defaultGoal);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [hasError, setHasError] = useState(false);
  const t = useTranslations("saeAdmissionPage");

  const normalizeBdMobileInput = (value: string) => {
    let digits = value.replace(/\D/g, "");
    if (digits.startsWith("01")) {
      return digits.slice(0, 11);
    }
    if (digits.startsWith("0")) {
      digits = digits.slice(1);
    }
    return `01${digits}`.slice(0, 11);
  };

  const [phoneError, setPhoneError] = useState<string | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const phone = phoneNumber.trim();
    if (phone.length !== 11 || !/^01\d{9}$/.test(phone)) {
      setPhoneError(t("phoneInvalid"));
      return;
    }

    setPhoneError(null);
    setIsSubmitting(true);
    setHasError(false);
    try {
      const response = await onSubmit({
        fullName: fullName.trim(),
        phoneNumber: phone,
        department,
        track: data.trackValue,
        goal,
        source: mode,
      });
      if (!response.success) {
        setHasError(true);
        return;
      }
      setIsSubmitted(true);
      if (isInline) {
        setFullName("");
        setPhoneNumber("01");
        setGoal(defaultGoal);
      }
    } catch {
      setHasError(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const successBox = (
    <div
      role="status"
      className={cn(
        "border-brand-action/40 bg-brand-table-header text-brand-hero-dark space-y-1 rounded-xl border p-4 text-sm",
        isInline && "mt-4",
      )}
    >
      <p className="text-brand-action flex items-center gap-1.5 text-base font-bold">
        <Check className="size-5 shrink-0" aria-hidden="true" />
        {data.successTitle}
      </p>
      <p>{data.successDescription}</p>
    </div>
  );

  if (!isInline && isSubmitted) return successBox;

  const fieldPadding = isInline ? "px-4 py-3" : "px-3.5 py-2.5";
  const labelClass =
    "text-brand-hero-text mb-1 block text-xs font-bold";

  const trackField = (
    <div>
      <label htmlFor={`${uid}-track`} className={labelClass}>
        {data.trackLabel}
      </label>
      <input
        id={`${uid}-track`}
        type="text"
        readOnly
        value={data.trackValue}
        className={cn(
          "border-brand-border-subtle bg-brand-table-footer text-brand-hero-dark w-full cursor-not-allowed rounded-xl border text-sm font-bold",
          isInline ? "px-3.5 py-3" : fieldPadding,
        )}
      />
    </div>
  );

  const departmentField = (
    <div>
      <label htmlFor={`${uid}-department`} className={labelClass}>
        {data.departmentLabel} *
      </label>
      <select
        id={`${uid}-department`}
        value={department}
        onChange={(event) =>
          setDepartment(event.target.value as SaeDepartment)
        }
        className={cn(
          INPUT_CLASS,
          "font-medium",
          isInline ? "px-3.5 py-3" : fieldPadding,
        )}
      >
        {departments.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="font-plus-jakarta-sans">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor={`${uid}-name`} className={labelClass}>
            {data.nameLabel} *
          </label>
          <input
            id={`${uid}-name`}
            type="text"
            required
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder={data.namePlaceholder}
            className={cn(INPUT_CLASS, fieldPadding)}
          />
        </div>

        <div>
          <label htmlFor={`${uid}-phone`} className={labelClass}>
            {data.phoneLabel} *
          </label>
          <input
            id={`${uid}-phone`}
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            required
            minLength={11}
            maxLength={11}
            value={phoneNumber}
            onChange={(event) => {
              setPhoneNumber(normalizeBdMobileInput(event.target.value));
              setPhoneError(null);
            }}
            placeholder={data.phonePlaceholder}
            className={cn(INPUT_CLASS, fieldPadding)}
          />
          {phoneError ? (
            <p role="alert" className="text-brand-action mt-1 text-xs font-semibold">
              {phoneError}
            </p>
          ) : null}
        </div>

        {isInline ? (
          <div className="grid gap-4 sm:grid-cols-2">
            {trackField}
            {departmentField}
          </div>
        ) : (
          <>
            {trackField}
            {departmentField}
          </>
        )}

        {isInline && data.goals ? (
          <fieldset>
            <legend className={labelClass}>{data.goalLabel}</legend>
            <div className="grid grid-cols-2 gap-2.5">
              {data.goals.map((option) => (
                <label
                  key={option.value}
                  className="border-brand-border-subtle has-[:checked]:border-brand-action has-[:checked]:bg-brand-table-header flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-xs font-semibold sm:text-sm"
                >
                  <input
                    type="radio"
                    name={`${uid}-goal`}
                    value={option.value}
                    checked={goal === option.value}
                    onChange={() => setGoal(option.value)}
                    className="accent-brand-action"
                  />
                  <span>{option.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : null}

        {hasError ? (
          <p role="alert" className="text-brand-action text-sm font-semibold">
            {t("submitError")}
          </p>
        ) : null}

        <Button
          type="submit"
          disabled={isSubmitting || phoneNumber.length !== 11}
          className="w-full rounded-xl px-6 py-3.5 text-base font-bold"
        >
          {data.submit}
        </Button>
      </form>

      {isInline && isSubmitted ? successBox : null}
    </div>
  );
}
