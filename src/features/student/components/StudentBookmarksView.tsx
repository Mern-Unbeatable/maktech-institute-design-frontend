"use client";

import { Bookmark } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { Link } from "@/i18n/navigation";

import {
  listStudentBookmarks,
  removeStudentBookmark,
  studentCourseApiErrorMessage,
  type StudentBookmarkDto,
} from "../api/studentCoursesApi";

function localized(locale: string, en: string, bn: string) {
  return locale === "bn" && bn.trim() ? bn : en;
}

export function StudentBookmarksView() {
  const t = useTranslations("studentBookmarks");
  const locale = useLocale();
  const [bookmarks, setBookmarks] = useState<StudentBookmarkDto[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    listStudentBookmarks()
      .then((rows) => {
        if (mounted) setBookmarks(rows);
      })
      .catch((error: unknown) => {
        if (mounted) setLoadError(studentCourseApiErrorMessage(error, t("loadError")));
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [t]);

  const remove = (bookmark: StudentBookmarkDto) => {
    setBookmarks((prev) => prev.filter((row) => row.lessonId !== bookmark.lessonId));
    void removeStudentBookmark(bookmark.courseSlug, bookmark.lessonId).catch(() => {
      setBookmarks((prev) => [bookmark, ...prev]);
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col gap-3" aria-busy="true" aria-label={t("loading")}>
        {["row-1", "row-2", "row-3"].map((id) => (
          <div
            key={id}
            aria-hidden="true"
            className="h-20 animate-pulse rounded-[14px] bg-white"
          />
        ))}
      </div>
    );
  }

  if (loadError) {
    return <p className="font-plus-jakarta-sans text-sm text-[#DC2626]">{loadError}</p>;
  }

  return (
    <div className="flex w-full flex-col gap-5">
      <div>
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
          {t("description")}
        </p>
      </div>

      {bookmarks.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[16px] border border-dashed border-neutral-300 bg-white/70 p-10 text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-[#FD640F]/10 text-[#FD640F]">
            <Bookmark className="size-7" />
          </div>
          <h2 className="font-manrope text-lg font-bold text-neutral-900">{t("emptyTitle")}</h2>
          <p className="font-plus-jakarta-sans mt-1.5 max-w-md text-xs text-neutral-500 sm:text-sm">
            {t("emptyDescription")}
          </p>
        </div>
      ) : (
        <ul className="flex flex-col gap-3">
          {bookmarks.map((bookmark) => {
            const lessonTitle = localized(locale, bookmark.lessonTitle, bookmark.lessonTitleBn);
            const courseTitle = localized(locale, bookmark.courseTitle, bookmark.courseTitleBn);
            const moduleTitle = localized(locale, bookmark.moduleTitle, bookmark.moduleTitleBn);
            return (
              <li
                key={`${bookmark.courseSlug}-${bookmark.lessonId}`}
                className="flex flex-col gap-3 rounded-[14px] border border-neutral-200/80 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="font-manrope text-sm font-semibold text-neutral-900 sm:text-base">
                    {lessonTitle}
                  </p>
                  <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500">
                    {courseTitle} · {moduleTitle}
                    {bookmark.dateText ? ` · ${bookmark.dateText}` : ""}
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  {bookmark.unlocked ? (
                    <Link
                      href={`/student/dashboard/learning/${bookmark.courseSlug}/watch?item=${bookmark.lessonId}`}
                      className="inline-flex h-9 items-center rounded-[8px] bg-[#121212] px-3 text-xs font-semibold text-white hover:bg-[#FD640F]"
                    >
                      {t("open")}
                    </Link>
                  ) : (
                    <span className="font-plus-jakarta-sans text-xs text-neutral-400">
                      {t("locked")}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => remove(bookmark)}
                    className="inline-flex h-9 cursor-pointer items-center rounded-[8px] border border-neutral-300 bg-white px-3 text-xs font-semibold text-neutral-700 hover:bg-neutral-50"
                  >
                    {t("remove")}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
