"use client";

import {
  Check,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Play,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import {
  InstructorApplicationSubmissionDto,
  InstructorFormDataDto,
  InstructorSubmissionResponseDto,
} from "../types";

export interface InstructorApplicationFormProps {
  data: InstructorFormDataDto;
  onSubmitAction?: (
    values: InstructorApplicationSubmissionDto,
  ) => Promise<InstructorSubmissionResponseDto>;
  className?: string;
}

export function InstructorApplicationForm({
  data,
  onSubmitAction,
  className,
}: InstructorApplicationFormProps) {
  const t = useTranslations("instructorPage.form");

  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");
  const [areaOfSpeciality, setAreaOfSpeciality] = useState("");
  const [otherSpeciality, setOtherSpeciality] = useState("");
  const [address, setAddress] = useState("");

  const [isSpecialityOpen, setIsSpecialityOpen] = useState(false);
  const specialityDropdownRef = useRef<HTMLDivElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Close dropdown on click outside or Escape key
  useEffect(() => {
    if (!isSpecialityOpen) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        specialityDropdownRef.current &&
        !specialityDropdownRef.current.contains(e.target as Node)
      ) {
        setIsSpecialityOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsSpecialityOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isSpecialityOpen]);

  const selectedSpecialityObj = data.specialityOptions.find(
    (opt) => opt.value === areaOfSpeciality,
  );
  const selectedSpecialityLabel = selectedSpecialityObj
    ? selectedSpecialityObj.label
    : "";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (
      !fullName.trim() ||
      !phoneNumber.trim() ||
      !emailAddress.trim() ||
      !areaOfSpeciality ||
      (areaOfSpeciality === "other" && !otherSpeciality.trim()) ||
      !address.trim()
    ) {
      setErrorMessage("Please complete all fields before submitting.");
      return;
    }

    setIsSubmitting(true);

    try {
      if (onSubmitAction) {
        await onSubmitAction({
          fullName: fullName.trim(),
          phoneNumber: phoneNumber.trim(),
          emailAddress: emailAddress.trim(),
          areaOfSpeciality,
          otherSpeciality:
            areaOfSpeciality === "other" ? otherSpeciality.trim() : undefined,
          address: address.trim(),
        });
      } else {
        await new Promise((resolve) => setTimeout(resolve, 600));
      }
      setIsSubmitted(true);
    } catch {
      setErrorMessage(
        "Failed to submit your application. Please check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName("");
    setPhoneNumber("");
    setEmailAddress("");
    setAreaOfSpeciality("");
    setOtherSpeciality("");
    setAddress("");
    setIsSubmitted(false);
    setErrorMessage(null);
  };

  return (
    <Section
      as="section"
      id="instructor-form"
      className={cn("bg-[#FAF8F5] pb-16 sm:pb-24 pt-4 sm:pt-8", className)}
    >
      <Container>
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          {/* Heading */}
          <h2 className="font-manrope text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#1B1C1A] tracking-tight leading-tight">
            {data.title || t("title")}
          </h2>

          {/* Subtitle */}
          <p className="font-plus-jakarta-sans text-xs sm:text-sm text-neutral-600 mt-2.5 max-w-xl leading-relaxed">
            {data.description || t("subtitle")}
          </p>
        </div>

        {/* Form Card */}
        <div className="max-w-4xl mx-auto mt-8 sm:mt-10 rounded-[20px] sm:rounded-[24px] bg-white p-6 sm:p-10 border border-neutral-200/80 shadow-[0px_4px_25px_rgba(0,0,0,0.03)] font-plus-jakarta-sans">
          {isSubmitted ? (
            /* Success State */
            <div className="py-6 sm:py-8 text-center animate-in fade-in zoom-in-95 duration-200">
              <div className="size-14 rounded-full bg-[#D1FADF] flex items-center justify-center mx-auto text-[#027A48]">
                <CheckCircle2 className="size-8" aria-hidden="true" />
              </div>
              <h3 className="font-manrope text-xl sm:text-2xl font-bold text-[#054F31] mt-4">
                {t("successTitle")}
              </h3>
              <p className="text-xs sm:text-sm text-[#05603A] mt-2 max-w-md mx-auto leading-relaxed">
                {t("successDesc")}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex items-center justify-center rounded-[10px] bg-[#FD640F] hover:bg-[#e05609] text-white px-5 py-2.5 text-xs font-semibold shadow-sm transition-all cursor-pointer"
              >
                {t("submitAnother")}
              </button>
            </div>
          ) : (
            /* Application Form */
            <form onSubmit={handleSubmit} noValidate>
              {errorMessage && (
                <div className="mb-5 rounded-[10px] bg-red-50 border border-red-200 p-3 text-xs font-medium text-red-700">
                  {errorMessage}
                </div>
              )}

              {/* Row 1: Full Name & Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="instructor-full-name"
                    className="block text-xs font-semibold text-[#1B1C1A] mb-1.5"
                  >
                    {t("nameLabel")}
                  </label>
                  <div className="flex items-center h-12 rounded-[10px] bg-white border border-neutral-200/90 px-3.5 focus-within:border-[#FD640F] focus-within:ring-2 focus-within:ring-[#FD640F]/10 transition-all">
                    <input
                      id="instructor-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t("namePlaceholder")}
                      className="w-full bg-transparent text-xs sm:text-sm text-[#1B1C1A] placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="instructor-phone-number"
                    className="block text-xs font-semibold text-[#1B1C1A] mb-1.5"
                  >
                    {t("phoneLabel")}
                  </label>
                  <div className="flex items-center h-12 rounded-[10px] bg-white border border-neutral-200/90 px-3.5 focus-within:border-[#FD640F] focus-within:ring-2 focus-within:ring-[#FD640F]/10 transition-all">
                    <input
                      id="instructor-phone-number"
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder={t("phonePlaceholder")}
                      className="w-full bg-transparent text-xs sm:text-sm text-[#1B1C1A] placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Email Address & Area of Speciality */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 mt-4 sm:mt-5">
                {/* Email Address */}
                <div>
                  <label
                    htmlFor="instructor-email-address"
                    className="block text-xs font-semibold text-[#1B1C1A] mb-1.5"
                  >
                    {t("emailLabel")}
                  </label>
                  <div className="flex items-center h-12 rounded-[10px] bg-white border border-neutral-200/90 px-3.5 focus-within:border-[#FD640F] focus-within:ring-2 focus-within:ring-[#FD640F]/10 transition-all">
                    <input
                      id="instructor-email-address"
                      type="email"
                      required
                      value={emailAddress}
                      onChange={(e) => setEmailAddress(e.target.value)}
                      placeholder={t("emailPlaceholder")}
                      className="w-full bg-transparent text-xs sm:text-sm text-[#1B1C1A] placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Custom Styled Area of Speciality Dropdown */}
                <div ref={specialityDropdownRef} className="relative">
                  <label
                    id="instructor-speciality-label"
                    className="block text-xs font-semibold text-[#1B1C1A] mb-1.5"
                  >
                    {t("specialityLabel")}
                  </label>

                  {/* Trigger Button */}
                  <button
                    id="instructor-speciality-trigger"
                    type="button"
                    onClick={() => setIsSpecialityOpen((prev) => !prev)}
                    aria-haspopup="listbox"
                    aria-expanded={isSpecialityOpen}
                    aria-labelledby="instructor-speciality-label"
                    className={cn(
                      "w-full h-12 rounded-[10px] bg-white border px-3.5 flex items-center justify-between transition-all cursor-pointer text-left",
                      isSpecialityOpen
                        ? "border-[#FD640F] ring-2 ring-[#FD640F]/15"
                        : "border-neutral-200/90 hover:border-neutral-300",
                    )}
                  >
                    <span
                      className={cn(
                        "text-xs sm:text-sm truncate mr-2",
                        areaOfSpeciality
                          ? "text-[#1B1C1A] font-medium"
                          : "text-neutral-400",
                      )}
                    >
                      {selectedSpecialityLabel || t("specialityPlaceholder")}
                    </span>
                    <ChevronDown
                      className={cn(
                        "size-4 text-neutral-400 transition-transform duration-200 shrink-0",
                        isSpecialityOpen && "rotate-180 text-[#FD640F]",
                      )}
                      aria-hidden="true"
                    />
                  </button>

                  {/* Floating Custom Dropdown Menu */}
                  {isSpecialityOpen && (
                    <div
                      role="listbox"
                      aria-labelledby="instructor-speciality-label"
                      className="absolute left-0 right-0 top-full mt-1.5 z-50 rounded-[12px] bg-white border border-neutral-200 shadow-[0px_12px_32px_rgba(0,0,0,0.12)] p-1.5 max-h-60 overflow-y-auto font-plus-jakarta-sans animate-in fade-in-50 zoom-in-98 duration-150"
                    >
                      {data.specialityOptions.map((opt) => {
                        const isSelected = areaOfSpeciality === opt.value;
                        return (
                          <div
                            key={opt.value}
                            role="option"
                            aria-selected={isSelected}
                            onClick={() => {
                              setAreaOfSpeciality(opt.value);
                              setIsSpecialityOpen(false);
                            }}
                            className={cn(
                              "px-3.5 py-2.5 rounded-[8px] text-xs sm:text-sm font-medium transition-colors flex items-center justify-between cursor-pointer",
                              isSelected
                                ? "bg-[#FFF4ED] text-[#FD640F] font-semibold"
                                : "text-[#1B1C1A] hover:bg-[#F8F7F5] hover:text-[#FD640F]",
                            )}
                          >
                            <span className="truncate pr-2">{opt.label}</span>
                            {isSelected && (
                              <Check
                                className="size-4 text-[#FD640F] shrink-0"
                                aria-hidden="true"
                              />
                            )}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Conditional Field: Other Technical Domain */}
              {areaOfSpeciality === "other" && (
                <div className="mt-4 sm:mt-5 animate-in fade-in-50 duration-200">
                  <label
                    htmlFor="instructor-other-speciality"
                    className="block text-xs font-semibold text-[#1B1C1A] mb-1.5"
                  >
                    {t("otherSpecialityLabel")} <span className="text-[#FD640F]">*</span>
                  </label>
                  <div className="flex items-center h-12 rounded-[10px] bg-white border border-neutral-200/90 px-3.5 focus-within:border-[#FD640F] focus-within:ring-2 focus-within:ring-[#FD640F]/10 transition-all">
                    <input
                      id="instructor-other-speciality"
                      type="text"
                      required
                      value={otherSpeciality}
                      onChange={(e) => setOtherSpeciality(e.target.value)}
                      placeholder={t("otherSpecialityPlaceholder")}
                      className="w-full bg-transparent text-xs sm:text-sm text-[#1B1C1A] placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Row 3: Address (Full Width) */}
              <div className="mt-4 sm:mt-5">
                <label
                  htmlFor="instructor-address"
                  className="block text-xs font-semibold text-[#1B1C1A] mb-1.5"
                >
                  {t("addressLabel")}
                </label>
                <div className="flex items-center h-12 rounded-[10px] bg-white border border-neutral-200/90 px-3.5 focus-within:border-[#FD640F] focus-within:ring-2 focus-within:ring-[#FD640F]/10 transition-all">
                  <input
                    id="instructor-address"
                    type="text"
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder={t("addressPlaceholder")}
                    className="w-full bg-transparent text-xs sm:text-sm text-[#1B1C1A] placeholder:text-neutral-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 w-full flex items-center justify-center gap-2 h-12 sm:h-13 rounded-[12px] bg-[#FD640F] hover:bg-[#e05609] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold text-xs sm:text-sm shadow-[0px_8px_22px_rgba(253,100,15,0.20)] transition-all cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>{data.submitButtonText || t("submitButton")}</span>
                    <Play className="size-3.5 fill-current ml-1" aria-hidden="true" />
                  </>
                )}
              </button>

              {/* Disclaimer */}
              <p className="text-[11px] sm:text-xs text-neutral-500 text-center mt-4 sm:mt-5 leading-relaxed max-w-2xl mx-auto">
                {data.disclaimer || t("disclaimer")}
              </p>
            </form>
          )}
        </div>
      </Container>
    </Section>
  );
}


