"use client";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type FormEvent } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

import { FileDropzone } from "@/components/ui/FileDropzone";
import { RichTextEditor } from "@/components/ui/RichTextEditor";
import { cn } from "@/lib/utils/cn";

import { ADMIN_CATEGORIES_MOCK_DATA } from "../mocks/adminCategoriesMockData";

export interface AdminEbookFormViewProps {
  className?: string;
}

interface EbookImageDraft {
  id: string;
  name: string;
  url: string;
}

const INPUT_CLASS =
  "font-plus-jakarta-sans h-9 w-full rounded-[6px] border border-[#C0C0C0] bg-white px-3 text-xs text-[#374151] outline-none placeholder:text-[#9CA3AF] focus:border-[#FD640F]";

const LABEL_TEXT_CLASS = "font-plus-jakarta-sans text-xs font-medium text-[#1F2937]";

/**
 * Create New E-book form — book meta row (category, language, length, author, publisher, price),
 * title, three rich-text descriptions, book file + cover-image uploads with thumbnail preview,
 * and Draft / Upload footer. Local state only (no API yet).
 * LAYOUT: Header → meta grid (6-up on lg) → title → rich text blocks → file dropzone →
 * image dropzone + thumbnails → footer actions.
 */
export function AdminEbookFormView({ className }: AdminEbookFormViewProps) {
  const t = useTranslations("adminStore.form");

  const [category, setCategory] = useState("");
  const [language, setLanguage] = useState("");
  const [length, setLength] = useState("");
  const [writtenBy, setWrittenBy] = useState("");
  const [publisher, setPublisher] = useState("");
  const [price, setPrice] = useState("");
  const [title, setTitle] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [aboutBook, setAboutBook] = useState("");
  const [whatYouWillLearn, setWhatYouWillLearn] = useState("");
  const [bookFileName, setBookFileName] = useState<string | null>(null);
  const [images, setImages] = useState<EbookImageDraft[]>([]);
  // Changing the key remounts the image dropzone so it returns to its empty state after each pick.
  const [imageDropKey, setImageDropKey] = useState(0);

  // Keep the latest thumbnails in a ref so unmount can release their object URLs exactly once.
  const imagesRef = useRef<EbookImageDraft[]>([]);
  useEffect(() => {
    imagesRef.current = images;
  }, [images]);
  useEffect(() => {
    return () => {
      imagesRef.current.forEach((image) => URL.revokeObjectURL(image.url));
    };
  }, []);

  const handleImageSelect = (file: File | null) => {
    if (file) {
      setImages((prev) => [
        ...prev,
        {
          id: `img-${Date.now()}-${prev.length}`,
          name: file.name,
          url: URL.createObjectURL(file),
        },
      ]);
    }
    setImageDropKey((key) => key + 1);
  };

  const handleRemoveImage = (id: string) => {
    setImages((prev) => {
      const target = prev.find((image) => image.id === id);
      if (target) URL.revokeObjectURL(target.url);
      return prev.filter((image) => image.id !== id);
    });
  };

  // No persistence layer yet: confirm the action without pretending the book was stored.
  const handleSave = async () => {
    await Swal.fire({
      title: t("mockSavedTitle"),
      text: t("mockSavedText"),
      icon: "success",
      confirmButtonColor: "#FD640F",
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div className={cn("flex w-full flex-col gap-6 sm:gap-7", className)}>
      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans max-w-3xl text-xs text-neutral-500 sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-5"
      >
        <div className="grid grid-cols-2 gap-x-4 gap-y-4 md:grid-cols-3 lg:grid-cols-6">
          <label className="flex flex-col gap-1.5">
            <span className={LABEL_TEXT_CLASS}>{t("categoryLabel")}</span>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className={cn(INPUT_CLASS, "cursor-pointer")}
            >
              <option value="" disabled>
                {t("categoryPlaceholder")}
              </option>
              {ADMIN_CATEGORIES_MOCK_DATA.categories.map((item) => (
                <option key={item.id} value={item.name}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className={LABEL_TEXT_CLASS}>{t("languageLabel")}</span>
            <input
              type="text"
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
              placeholder={t("languagePlaceholder")}
              className={INPUT_CLASS}
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className={LABEL_TEXT_CLASS}>{t("lengthLabel")}</span>
            <input
              type="text"
              value={length}
              onChange={(event) => setLength(event.target.value)}
              placeholder={t("lengthPlaceholder")}
              className={INPUT_CLASS}
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className={LABEL_TEXT_CLASS}>{t("writtenByLabel")}</span>
            <input
              type="text"
              value={writtenBy}
              onChange={(event) => setWrittenBy(event.target.value)}
              placeholder={t("writtenByPlaceholder")}
              className={INPUT_CLASS}
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className={LABEL_TEXT_CLASS}>{t("publisherLabel")}</span>
            <input
              type="text"
              value={publisher}
              onChange={(event) => setPublisher(event.target.value)}
              placeholder={t("publisherPlaceholder")}
              className={INPUT_CLASS}
            />
          </label>

          <label className="flex flex-col gap-1.5">
            <span className={LABEL_TEXT_CLASS}>{t("priceLabel")}</span>
            <input
              type="text"
              inputMode="decimal"
              value={price}
              onChange={(event) => setPrice(event.target.value)}
              placeholder={t("pricePlaceholder")}
              className={INPUT_CLASS}
            />
          </label>
        </div>

        <label className="flex flex-col gap-1.5">
          <span className={LABEL_TEXT_CLASS}>{t("titleLabel")}</span>
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder={t("titlePlaceholder")}
            className={INPUT_CLASS}
          />
        </label>

        <div className="flex flex-col gap-1.5">
          <span className={LABEL_TEXT_CLASS}>{t("shortDescriptionLabel")}</span>
          <RichTextEditor
            value={shortDescription}
            onChange={setShortDescription}
            placeholder={t("richTextPlaceholder")}
            aria-label={t("shortDescriptionLabel")}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className={LABEL_TEXT_CLASS}>{t("aboutBookLabel")}</span>
          <RichTextEditor
            value={aboutBook}
            onChange={setAboutBook}
            placeholder={t("richTextPlaceholder")}
            aria-label={t("aboutBookLabel")}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className={LABEL_TEXT_CLASS}>{t("whatYouWillLearnLabel")}</span>
          <RichTextEditor
            value={whatYouWillLearn}
            onChange={setWhatYouWillLearn}
            placeholder={t("richTextPlaceholder")}
            aria-label={t("whatYouWillLearnLabel")}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className={LABEL_TEXT_CLASS}>{t("uploadBookLabel")}</span>
          <FileDropzone
            variant="file"
            accept=".pdf,.epub,application/pdf,application/epub+zip"
            label={t("uploadBookLabelDrop")}
            hint={t("dropHint")}
            formatsLabel={t("bookFormats")}
            sizeLabel={t("bookSizeHint")}
            fileName={bookFileName}
            changeLabel={t("change")}
            removeLabel={t("remove")}
            onFileSelect={(file) => setBookFileName(file?.name ?? null)}
          />
        </div>

        <div className="flex flex-col gap-3">
          <span className={LABEL_TEXT_CLASS}>{t("imagesLabel")}</span>
          <FileDropzone
            key={imageDropKey}
            variant="image"
            accept="image/*"
            label={t("imagesDropLabel")}
            hint={t("dropHint")}
            formatsLabel={t("imageFormats")}
            sizeLabel={t("imageSizeHint")}
            changeLabel={t("change")}
            removeLabel={t("remove")}
            onFileSelect={handleImageSelect}
          />

          {images.length > 0 ? (
              <ul className="flex flex-wrap gap-2.5">
              {images.map((image, index) => (
                <li
                  key={image.id}
                  className="relative size-20 shrink-0 overflow-hidden rounded-[8px] bg-[#F7F7F5]"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
                  <img src={image.url} alt={image.name} className="size-full object-cover" />
                  {index === 0 ? (
                    <span className="font-plus-jakarta-sans absolute top-1 left-1 rounded-[4px] bg-[#110D0D]/80 px-1.5 py-0.5 text-[10px] font-medium text-white">
                      {t("cover")}
                    </span>
                  ) : null}
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(image.id)}
                    aria-label={t("removeImage", { name: image.name })}
                    className="absolute top-1 right-1 inline-flex size-5 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[#CD0000] shadow-xs transition-opacity hover:opacity-90"
                  >
                    <X className="size-3" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={handleSave}
            className="font-plus-jakarta-sans inline-flex h-8 cursor-pointer items-center justify-center rounded-[6px] bg-[#FFE3D3] px-4 text-xs font-medium text-[#110D0D] shadow-[inset_0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95"
          >
            {t("draft")}
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="font-plus-jakarta-sans inline-flex h-8 cursor-pointer items-center justify-center rounded-[6px] bg-[#FD640F] px-4 text-xs font-medium text-white shadow-[inset_0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95"
          >
            {t("upload")}
          </button>
        </div>
      </form>
    </div>
  );
}
