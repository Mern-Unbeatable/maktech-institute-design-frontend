"use client";

import { useTranslations } from "next-intl";
import { type FormEvent,useMemo, useState } from "react";

import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";

import type {
  AdminUpsellCategoryOptionDto,
  AdminUpsellCourseOptionDto,
  AdminUpsellOfferDto,
  AdminUpsellStatus,
  AdminUpsellTriggerType,
} from "../types";

export interface AdminUpsellOfferFormModalProps {
  open: boolean;
  mode: "create" | "edit";
  initialOffer?: AdminUpsellOfferDto | null;
  courseOptions: AdminUpsellCourseOptionDto[];
  categoryOptions: AdminUpsellCategoryOptionDto[];
  onClose: () => void;
  onSave: (offer: AdminUpsellOfferDto) => void;
}

/**
 * Create / Edit checkout upsell rule dialog.
 * LAYOUT: Shared `Modal` → trigger type + trigger select → offer course → prices → status → Save.
 */
export function AdminUpsellOfferFormModal({
  open,
  mode,
  initialOffer,
  courseOptions,
  categoryOptions,
  onClose,
  onSave,
}: AdminUpsellOfferFormModalProps) {
  const t = useTranslations("adminUpsellOffers");

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={mode === "create" ? t("form.createTitle") : t("form.editTitle")}
      closeLabel={t("form.closeAria")}
      description={t("form.description")}
      maxWidthClassName="max-w-lg"
    >
      {open ? (
        <UpsellOfferForm
          key={initialOffer?.id ?? "create"}
          mode={mode}
          initialOffer={initialOffer}
          courseOptions={courseOptions}
          categoryOptions={categoryOptions}
          onClose={onClose}
          onSave={onSave}
        />
      ) : null}
    </Modal>
  );
}

interface UpsellOfferFormProps {
  mode: "create" | "edit";
  initialOffer?: AdminUpsellOfferDto | null;
  courseOptions: AdminUpsellCourseOptionDto[];
  categoryOptions: AdminUpsellCategoryOptionDto[];
  onClose: () => void;
  onSave: (offer: AdminUpsellOfferDto) => void;
}

function UpsellOfferForm({
  mode,
  initialOffer,
  courseOptions,
  categoryOptions,
  onClose,
  onSave,
}: UpsellOfferFormProps) {
  const t = useTranslations("adminUpsellOffers");

  const [triggerType, setTriggerType] = useState<AdminUpsellTriggerType>(
    initialOffer?.triggerType ?? "category",
  );
  const [triggerCategoryId, setTriggerCategoryId] = useState(
    initialOffer?.triggerCategoryId ?? categoryOptions[0]?.id ?? "",
  );
  const [triggerCourseId, setTriggerCourseId] = useState(
    initialOffer?.triggerCourseId ?? courseOptions[0]?.id ?? "",
  );
  const [offerCourseId, setOfferCourseId] = useState(
    initialOffer?.offerCourseId ?? courseOptions[1]?.id ?? courseOptions[0]?.id ?? "",
  );
  const [originalPrice, setOriginalPrice] = useState(
    String(initialOffer?.originalPrice ?? courseOptions[1]?.defaultPrice ?? 5000),
  );
  const [discountedPrice, setDiscountedPrice] = useState(
    String(initialOffer?.discountedPrice ?? 1500),
  );
  const [status, setStatus] = useState<AdminUpsellStatus>(
    initialOffer?.status ?? "active",
  );
  const [error, setError] = useState<string | null>(null);

  const offerCourse = useMemo(
    () => courseOptions.find((course) => course.id === offerCourseId),
    [courseOptions, offerCourseId],
  );

  const discountPercent = useMemo(() => {
    const original = Number(originalPrice);
    const discounted = Number(discountedPrice);
    if (!original || Number.isNaN(original) || Number.isNaN(discounted) || original <= 0) {
      return 0;
    }
    return Math.round(((original - discounted) / original) * 100);
  }, [originalPrice, discountedPrice]);

  const handleOfferCourseChange = (id: string) => {
    setOfferCourseId(id);
    const course = courseOptions.find((item) => item.id === id);
    if (course && mode === "create") {
      setOriginalPrice(String(course.defaultPrice));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const original = Number(originalPrice);
    const discounted = Number(discountedPrice);

    if (!offerCourse) {
      setError(t("form.errors.offerRequired"));
      return;
    }

    if (!original || original <= 0 || Number.isNaN(original)) {
      setError(t("form.errors.originalPrice"));
      return;
    }

    if (Number.isNaN(discounted) || discounted <= 0 || discounted >= original) {
      setError(t("form.errors.discountedPrice"));
      return;
    }

    if (triggerType === "course" && triggerCourseId === offerCourseId) {
      setError(t("form.errors.sameCourse"));
      return;
    }

    const category =
      triggerType === "category"
        ? categoryOptions.find((item) => item.id === triggerCategoryId)
        : undefined;
    const triggerCourse =
      triggerType === "course"
        ? courseOptions.find((item) => item.id === triggerCourseId)
        : undefined;

    if (triggerType === "category" && !category) {
      setError(t("form.errors.triggerRequired"));
      return;
    }

    if (triggerType === "course" && !triggerCourse) {
      setError(t("form.errors.triggerRequired"));
      return;
    }

    const next: AdminUpsellOfferDto = {
      id: initialOffer?.id ?? `upsell-${Date.now()}`,
      triggerType,
      triggerCategoryId: category?.id,
      triggerCategoryLabel:
        category?.label ?? triggerCourse?.categoryLabel ?? offerCourse.categoryLabel,
      triggerCategoryLabelBn:
        category?.labelBn ??
        triggerCourse?.categoryLabel ??
        offerCourse.categoryLabel,
      triggerCategoryKey:
        category?.categoryKey ??
        triggerCourse?.categoryKey ??
        offerCourse.categoryKey,
      triggerCourseId: triggerCourse?.id,
      triggerCourseTitle: triggerCourse?.title,
      triggerCourseTitleBn: triggerCourse?.titleBn,
      offerCourseId: offerCourse.id,
      offerCourseSlug: offerCourse.slug,
      offerCourseTitle: offerCourse.title,
      offerCourseTitleBn: offerCourse.titleBn,
      offerDescription:
        initialOffer?.offerDescription ??
        `Add ${offerCourse.title} to your learning journey at a special checkout price.`,
      offerDescriptionBn:
        initialOffer?.offerDescriptionBn ??
        `বিশেষ চেকআউট মূল্যে ${offerCourse.titleBn} আপনার লার্নিং জার্নিতে যোগ করুন।`,
      offerFeatures:
        initialOffer?.offerFeatures ?? "Live + Recorded · Projects · Certificate",
      offerFeaturesBn:
        initialOffer?.offerFeaturesBn ?? "লাইভ + রেকর্ডেড · প্রজেক্ট · সার্টিফিকেট",
      originalPrice: original,
      discountedPrice: discounted,
      status,
      thumbnail: offerCourse.thumbnail,
    };

    onSave(next);
  };

  const fieldClass =
    "h-11 w-full rounded-[10px] border border-[#E0E0E0] bg-white px-3.5 font-plus-jakarta-sans text-sm text-[#121212] focus:border-[#FD640F] focus:outline-none focus:ring-2 focus:ring-[#FD640F]/15";

  return (
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      {error ? (
        <div className="rounded-lg border border-red-200 bg-red-50 p-2.5 font-plus-jakarta-sans text-xs font-medium text-red-600">
          {error}
        </div>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <span className="font-plus-jakarta-sans text-xs font-semibold text-[#121212] sm:text-sm">
          {t("form.triggerType")}
        </span>
        <div className="grid grid-cols-2 gap-2">
          {(["category", "course"] as const).map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => setTriggerType(type)}
              className={
                triggerType === type
                  ? "h-10 rounded-[10px] bg-[#FD640F] font-plus-jakarta-sans text-sm font-bold text-white"
                  : "h-10 rounded-[10px] border border-[#E8E9ED] bg-white font-plus-jakarta-sans text-sm font-semibold text-[#121212] hover:bg-[#FFF2EB]"
              }
            >
              {t(`triggerType.${type}`)}
            </button>
          ))}
        </div>
      </div>

      {triggerType === "category" ? (
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="upsell-trigger-category"
            className="font-plus-jakarta-sans text-xs font-semibold text-[#121212] sm:text-sm"
          >
            {t("form.triggerCategory")}
          </label>
          <select
            id="upsell-trigger-category"
            value={triggerCategoryId}
            onChange={(e) => setTriggerCategoryId(e.target.value)}
            className={fieldClass}
          >
            {categoryOptions.map((category) => (
              <option key={category.id} value={category.id}>
                {category.label}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="upsell-trigger-course"
            className="font-plus-jakarta-sans text-xs font-semibold text-[#121212] sm:text-sm"
          >
            {t("form.triggerCourse")}
          </label>
          <select
            id="upsell-trigger-course"
            value={triggerCourseId}
            onChange={(e) => setTriggerCourseId(e.target.value)}
            className={fieldClass}
          >
            {courseOptions.map((course) => (
              <option key={course.id} value={course.id}>
                {course.title}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="upsell-offer-course"
          className="font-plus-jakarta-sans text-xs font-semibold text-[#121212] sm:text-sm"
        >
          {t("form.offerCourse")}
        </label>
        <select
          id="upsell-offer-course"
          value={offerCourseId}
          onChange={(e) => handleOfferCourseChange(e.target.value)}
          className={fieldClass}
        >
          {courseOptions.map((course) => (
            <option key={course.id} value={course.id}>
              {course.title}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="upsell-original-price"
            className="font-plus-jakarta-sans text-xs font-semibold text-[#121212] sm:text-sm"
          >
            {t("form.originalPrice")}
          </label>
          <input
            id="upsell-original-price"
            type="number"
            min={1}
            value={originalPrice}
            onChange={(e) => setOriginalPrice(e.target.value)}
            className={fieldClass}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="upsell-discounted-price"
            className="font-plus-jakarta-sans text-xs font-semibold text-[#121212] sm:text-sm"
          >
            {t("form.discountedPrice")}
          </label>
          <input
            id="upsell-discounted-price"
            type="number"
            min={1}
            value={discountedPrice}
            onChange={(e) => setDiscountedPrice(e.target.value)}
            className={fieldClass}
          />
        </div>
      </div>

      <p className="font-plus-jakarta-sans text-xs text-[#6D6F78]">
        {t("form.discountPreview", { percent: discountPercent })}
      </p>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="upsell-status"
          className="font-plus-jakarta-sans text-xs font-semibold text-[#121212] sm:text-sm"
        >
          {t("form.status")}
        </label>
        <select
          id="upsell-status"
          value={status}
          onChange={(e) => setStatus(e.target.value as AdminUpsellStatus)}
          className={fieldClass}
        >
          <option value="active">{t("status.active")}</option>
          <option value="disabled">{t("status.disabled")}</option>
        </select>
      </div>

      <div className="mt-1 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-10 min-w-[110px] cursor-pointer items-center justify-center rounded-[10px] border border-[#FD640F] bg-white px-5 font-plus-jakarta-sans text-sm font-semibold text-[#121212] transition-colors hover:bg-[#FFF2EB]"
        >
          {t("form.cancel")}
        </button>
        <Button
          type="submit"
          variant="primary"
          className="h-10 min-w-[110px] rounded-[10px] px-5 font-plus-jakarta-sans text-sm font-bold shadow-none"
        >
          {mode === "create" ? t("form.create") : t("form.save")}
        </Button>
      </div>
    </form>
  );
}
