"use client";

import {
  CheckCircle2,
  Copy,
  Eye,
  EyeOff,
  Info,
  LogOut,
  ShieldCheck,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import { useAuth } from "@/features/auth/context/AuthContext";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface ProfileSettingsDto {
  fullName: string;
  email: string;
  phoneNumber: string;
  registrationDate: string;
  registrationDateBn: string;
}

/** Optional read-only affiliate metrics shown only on the affiliate profile. */
export interface AffiliateProfileDetailsDto {
  promoCode: string;
  discountPercent: number;
  commissionPercent: number;
}

export interface ProfileSettingsViewProps {
  initialProfile: ProfileSettingsDto;
  /** When set, renders the read-only Affiliate Details card between personal/security and logout. */
  affiliateDetails?: AffiliateProfileDetailsDto;
  className?: string;
}

/**
 * Shared "Profile Settings" — Personal information (form + read-only registration date) and
 * Security settings (password form) side by side, optional Affiliate Details (affiliate only),
 * then a "Log out of your account" banner.
 * LAYOUT: Sr-only h1 → 2-col grid on lg (Personal | Security) → optional Affiliate Details → logout.
 */
export function ProfileSettingsView({
  initialProfile,
  affiliateDetails,
  className,
}: ProfileSettingsViewProps) {
  const t = useTranslations("profile");
  const locale = useLocale();
  const isBangla = locale === "bn";
  const router = useRouter();
  const { user, logout } = useAuth();

  // Personal Info Form State
  const [fullName, setFullName] = useState(user?.name || initialProfile.fullName);
  const [email, setEmail] = useState(user?.email || initialProfile.email);
  const [phoneNumber, setPhoneNumber] = useState(initialProfile.phoneNumber);

  // Security Form State
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [securityError, setSecurityError] = useState<string | null>(null);

  // Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleSavePersonalInfo = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(t("personalInfo.savedToast"));
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setSecurityError(null);

    if (!currentPassword) {
      setSecurityError(t("security.currentPasswordRequiredError"));
      return;
    }

    if (newPassword.length < 8) {
      setSecurityError(t("security.passwordTooShortError"));
      return;
    }

    if (newPassword !== confirmPassword) {
      setSecurityError(t("security.passwordMismatchError"));
      return;
    }

    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    showToast(t("security.passwordChangedToast"));
  };

  const handleCopyPromoCode = async () => {
    if (!affiliateDetails) return;
    try {
      await navigator.clipboard.writeText(affiliateDetails.promoCode);
      showToast(t("affiliateDetails.copiedToast"));
    } catch {
      showToast(t("affiliateDetails.copyFailedToast"));
    }
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      // Ignored
    }
    router.push("/login");
  };

  return (
    <div className={cn("flex w-full flex-col gap-5 sm:gap-6 font-plus-jakarta-sans relative", className)}>
      <h1 className="sr-only">{t("heading")}</h1>

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="size-4 text-[#00A74B] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Top 2 Cards: Personal Information & Security Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
        {/* Left Card: Personal Information */}
        <div className="flex flex-col justify-between rounded-[18px] sm:rounded-[20px] bg-white p-5 sm:p-7 outline-1 outline-[#E8E6E2] -outline-offset-1 shadow-2xs">
          <div>
            {/* Header */}
            <div className="flex flex-col gap-0.5">
              <h2 className="font-manrope text-base sm:text-lg font-bold text-neutral-900">
                {t("personalInfo.title")}
              </h2>
              <p className="font-plus-jakarta-sans text-xs text-neutral-500 mt-0.5">
                {t("personalInfo.subtitle")}
              </p>
            </div>

            {/* Form Fields (2x2 Grid) */}
            <form onSubmit={handleSavePersonalInfo} id="personal-info-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 my-5 sm:my-6">
                {/* 1. Full name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="profile-full-name"
                    className="font-plus-jakarta-sans text-xs font-semibold text-neutral-800"
                  >
                    {t("personalInfo.fullName")}
                  </label>
                  <input
                    id="profile-full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    className="h-10.5 w-full rounded-[10px] outline-1 outline-[#E8E6E2] -outline-offset-1 px-3 font-plus-jakarta-sans text-sm text-[#121212] transition-colors focus:outline-[#FD640F] focus:outline-2"
                  />
                </div>

                {/* 2. Email address */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="profile-email"
                    className="font-plus-jakarta-sans text-xs font-semibold text-neutral-800"
                  >
                    {t("personalInfo.email")}
                  </label>
                  <input
                    id="profile-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="h-10.5 w-full rounded-[10px] outline-1 outline-[#E8E6E2] -outline-offset-1 px-3 font-plus-jakarta-sans text-sm text-[#121212] transition-colors focus:outline-[#FD640F] focus:outline-2"
                  />
                </div>

                {/* 3. Phone number */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="profile-phone"
                    className="font-plus-jakarta-sans text-xs font-semibold text-neutral-800"
                  >
                    {t("personalInfo.phone")}
                  </label>
                  <input
                    id="profile-phone"
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    required
                    className="h-10.5 w-full rounded-[10px] outline-1 outline-[#E8E6E2] -outline-offset-1 px-3 font-plus-jakarta-sans text-sm text-[#121212] transition-colors focus:outline-[#FD640F] focus:outline-2"
                  />
                </div>

                {/* 4. Registration date (Read-only matching Figma #F4F4F2) */}
                <div className="flex flex-col gap-1.5">
                  <span className="font-plus-jakarta-sans text-xs font-semibold text-neutral-800">
                    {t("personalInfo.registrationDate")}
                  </span>
                  <div className="flex h-10.5 w-full items-center rounded-[10px] bg-[#F4F4F2] px-3 outline-1 outline-[#E8E6E2] -outline-offset-1 font-plus-jakarta-sans text-sm font-bold text-neutral-500 select-none cursor-not-allowed">
                    {isBangla ? initialProfile.registrationDateBn : initialProfile.registrationDate}
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              form="personal-info-form"
              className="inline-flex h-10 cursor-pointer items-center justify-center rounded-[10px] bg-[#FD640F] px-4 font-plus-jakarta-sans text-xs font-bold text-white shadow-2xs transition-colors hover:bg-[#e05508] active:scale-[0.98]"
            >
              {t("personalInfo.saveChanges")}
            </button>
          </div>
        </div>

        {/* Right Card: Security Settings */}
        <div className="flex flex-col justify-between rounded-[18px] sm:rounded-[20px] bg-white p-5 sm:p-7 outline-1 outline-[#E8E6E2] -outline-offset-1 shadow-2xs">
          <div>
            {/* Header with Security Shield Icon matching Figma */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex flex-col gap-0.5">
                <h2 className="font-manrope text-base sm:text-lg font-bold text-neutral-900">
                  {t("security.title")}
                </h2>
                <p className="font-plus-jakarta-sans text-xs text-neutral-500 mt-0.5">
                  {t("security.subtitle")}
                </p>
              </div>

              {/* Shield Vector Badge */}
              <div className="flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-lg bg-[#FFF4ED] text-[#FD640F]">
                <ShieldCheck className="size-4.5 sm:size-5" />
              </div>
            </div>

            {/* Password Error Alert */}
            {securityError && (
              <div className="mt-3 rounded-lg bg-red-50 p-2.5 text-xs font-medium text-red-600 border border-red-200">
                {securityError}
              </div>
            )}

            {/* Password Form Fields */}
            <form onSubmit={handleChangePassword} id="security-form">
              <div className="flex flex-col gap-3.5 sm:gap-4 my-5 sm:my-6">
                {/* 1. Current Password */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="current-password"
                    className="font-plus-jakarta-sans text-xs font-semibold text-neutral-800"
                  >
                    {t("security.currentPassword")}
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="current-password"
                      type={showCurrentPassword ? "text" : "password"}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder={t("security.currentPasswordPlaceholder")}
                      required
                      className="h-10.5 w-full rounded-[10px] outline-1 outline-[#E8E6E2] -outline-offset-1 pl-3 pr-10 font-plus-jakarta-sans text-sm text-[#121212] placeholder:text-neutral-400 placeholder:font-bold placeholder:text-xs transition-colors focus:outline-[#FD640F] focus:outline-2"
                    />
                    <button
                      type="button"
                      onClick={() => setShowCurrentPassword((prev) => !prev)}
                      className="absolute right-3 text-neutral-400 hover:text-neutral-700 cursor-pointer"
                      aria-label="Toggle current password visibility"
                    >
                      {showCurrentPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* 2. New Password */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="new-password"
                    className="font-plus-jakarta-sans text-xs font-semibold text-neutral-800"
                  >
                    {t("security.newPassword")}
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="new-password"
                      type={showNewPassword ? "text" : "password"}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder={t("security.newPasswordPlaceholder")}
                      required
                      className="h-10.5 w-full rounded-[10px] outline-1 outline-[#E8E6E2] -outline-offset-1 pl-3 pr-10 font-plus-jakarta-sans text-sm text-[#121212] placeholder:text-neutral-400 placeholder:font-bold placeholder:text-xs transition-colors focus:outline-[#FD640F] focus:outline-2"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword((prev) => !prev)}
                      className="absolute right-3 text-neutral-400 hover:text-neutral-700 cursor-pointer"
                      aria-label="Toggle new password visibility"
                    >
                      {showNewPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* 3. Confirm New Password */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="confirm-password"
                    className="font-plus-jakarta-sans text-xs font-semibold text-neutral-800"
                  >
                    {t("security.confirmPassword")}
                  </label>
                  <div className="relative flex items-center">
                    <input
                      id="confirm-password"
                      type={showConfirmPassword ? "text" : "password"}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder={t("security.confirmPasswordPlaceholder")}
                      required
                      className="h-10.5 w-full rounded-[10px] outline-1 outline-[#E8E6E2] -outline-offset-1 pl-3 pr-10 font-plus-jakarta-sans text-sm text-[#121212] placeholder:text-neutral-400 placeholder:font-bold placeholder:text-xs transition-colors focus:outline-[#FD640F] focus:outline-2"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      className="absolute right-3 text-neutral-400 hover:text-neutral-700 cursor-pointer"
                      aria-label="Toggle confirm password visibility"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="size-4" />
                      ) : (
                        <Eye className="size-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              form="security-form"
              className="inline-flex h-10 cursor-pointer items-center justify-center rounded-[10px] bg-[#FD640F] px-4 font-plus-jakarta-sans text-xs font-bold text-white shadow-2xs transition-colors hover:bg-[#e05508] active:scale-[0.98]"
            >
              {t("security.changePassword")}
            </button>
          </div>
        </div>
      </div>

      {/* Affiliate Details — read-only, affiliate role only */}
      {affiliateDetails ? (
        <div className="flex w-full flex-col gap-5 sm:gap-6 rounded-[18px] sm:rounded-[20px] bg-white p-5 sm:p-7 outline-1 outline-[#E8E6E2] -outline-offset-1 shadow-2xs">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex flex-col gap-0.5">
              <h2 className="font-manrope text-base sm:text-lg font-bold text-neutral-900">
                {t("affiliateDetails.title")}
              </h2>
              <p className="font-plus-jakarta-sans text-xs text-neutral-500 mt-0.5">
                {t("affiliateDetails.subtitle")}
              </p>
            </div>
            <span className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#FFF4ED] px-2.5 py-1 font-plus-jakarta-sans text-[11px] font-semibold text-[#A83800]">
              <Info className="size-3.5" aria-hidden />
              {t("affiliateDetails.readOnlyBadge")}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
            {/* Promo code — highlighted */}
            <div className="flex flex-col gap-3 rounded-[14px] bg-[#FFF4ED] p-4 sm:p-5 outline-1 outline-[#FD640F]/25 -outline-offset-1">
              <span className="font-plus-jakarta-sans text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-[#A83800]">
                {t("affiliateDetails.promoCodeLabel")}
              </span>
              <p className="font-manrope text-xl sm:text-2xl font-bold text-[#FD640F] break-all">
                {affiliateDetails.promoCode}
              </p>
              <button
                type="button"
                onClick={handleCopyPromoCode}
                className="inline-flex h-9 w-fit cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-[#FD640F] px-3 font-plus-jakarta-sans text-xs font-bold text-white shadow-2xs transition-colors hover:bg-[#e05508] active:scale-[0.98]"
              >
                <Copy className="size-3.5" aria-hidden />
                {t("affiliateDetails.copyCode")}
              </button>
              <p className="font-plus-jakarta-sans text-[11px] sm:text-xs text-neutral-500">
                {t("affiliateDetails.promoCodeHint")}
              </p>
            </div>

            {/* Discount */}
            <div className="flex flex-col gap-3 rounded-[14px] bg-[#F7F7F5] p-4 sm:p-5 outline-1 outline-[#E8E6E2] -outline-offset-1">
              <span className="font-plus-jakarta-sans text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-neutral-500">
                {t("affiliateDetails.discountLabel")}
              </span>
              <p className="font-manrope text-xl sm:text-2xl font-bold text-neutral-900">
                {affiliateDetails.discountPercent}%
              </p>
              <p className="mt-auto font-plus-jakarta-sans text-[11px] sm:text-xs text-neutral-500">
                {t("affiliateDetails.discountHint")}
              </p>
            </div>

            {/* Commission */}
            <div className="flex flex-col gap-3 rounded-[14px] bg-[#F7F7F5] p-4 sm:p-5 outline-1 outline-[#E8E6E2] -outline-offset-1">
              <span className="font-plus-jakarta-sans text-[10px] sm:text-[11px] font-bold uppercase tracking-wide text-neutral-500">
                {t("affiliateDetails.commissionLabel")}
              </span>
              <p className="font-manrope text-xl sm:text-2xl font-bold text-neutral-900">
                {affiliateDetails.commissionPercent}%
              </p>
              <p className="mt-auto font-plus-jakarta-sans text-[11px] sm:text-xs text-neutral-500">
                {t("affiliateDetails.commissionHint")}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded-[12px] bg-[#FFF4ED] px-3.5 py-3 outline-1 outline-[#FD640F]/20 -outline-offset-1">
            <Info className="mt-0.5 size-4 shrink-0 text-[#FD640F]" aria-hidden />
            <p className="font-plus-jakarta-sans text-xs text-neutral-700 leading-relaxed">
              {t("affiliateDetails.adminNotice")}
            </p>
          </div>
        </div>
      ) : null}

      {/* Bottom Card: Log out of your account Banner (Figma #FFF8F7, outline #F1C5C1) */}
      <div className="flex w-full flex-col sm:flex-row sm:items-center sm:justify-between gap-4 rounded-[15px] bg-[#FFF8F7] p-4 sm:p-5 outline-1 outline-[#F1C5C1] -outline-offset-1 shadow-2xs">
        <div className="flex flex-col gap-0.5">
          <h3 className="font-manrope text-sm sm:text-base font-bold text-neutral-900">
            {t("logoutSection.title")}
          </h3>
          <p className="font-plus-jakarta-sans text-xs text-neutral-500">
            {t("logoutSection.subtitle")}
          </p>
        </div>

        <button
          type="button"
          onClick={handleLogout}
          className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-white px-4 font-plus-jakarta-sans text-xs font-bold text-neutral-800 outline-1 outline-[#E8E6E2] -outline-offset-1 shadow-2xs transition-colors hover:bg-neutral-50 hover:text-red-600 hover:outline-red-200 shrink-0 self-start sm:self-center"
        >
          <LogOut className="size-4" />
          <span>{t("logoutSection.logoutButton")}</span>
        </button>
      </div>
    </div>
  );
}

