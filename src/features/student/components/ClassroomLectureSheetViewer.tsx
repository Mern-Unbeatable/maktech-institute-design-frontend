"use client";

import type { PptxViewer, SlideHandle } from "@aiden0z/pptx-renderer";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

const LECTURE_FONTS = [
  {
    family: "Noto Sans Bengali",
    source: 'url("/fonts/noto-sans-bengali-400.ttf")',
    descriptors: { weight: "400" },
  },
  {
    family: "Noto Sans Bengali",
    source: 'url("/fonts/noto-sans-bengali-700.ttf")',
    descriptors: { weight: "700" },
  },
  { family: "Calibri", source: 'local("Calibri")' },
  { family: "Arial", source: 'local("Arial")' },
] as const;

const CLASS_LABEL = /^(ক্লাস|CLASS)\s*[0-9০-৯]+(\s*•|$)/i;
const PAGE_LABEL = /^[0-9]{1,2}\s*•\s*[0-9]{1,2}$/;

function shapeText(node: { nodeType: string }) {
  if (node.nodeType !== "shape") return "";
  const shape = node as {
    textBody?: { paragraphs: { runs: { text: string }[] }[] };
  };
  return (shape.textBody?.paragraphs ?? [])
    .map((paragraph) => paragraph.runs.map((run) => run.text).join(""))
    .join(" ")
    .trim();
}

/** Hide the MakTech logo, class number badge, and footer class/slide number on every slide. */
function hideSlideChrome(viewer: PptxViewer) {
  const width = viewer.slideWidth;
  const height = viewer.slideHeight;
  for (const slide of viewer.presentationData?.slides ?? []) {
    const labels = slide.nodes.filter((node) => CLASS_LABEL.test(shapeText(node)));
    for (const node of slide.nodes) {
      const text = shapeText(node);
      const inBadge =
        !text &&
        node.position.y < height * 0.12 &&
        labels.some(
          (label) =>
            node.position.x <= label.position.x &&
            node.position.y <= label.position.y &&
            node.position.x + node.size.w >= label.position.x + label.size.w &&
            node.position.y + node.size.h >= label.position.y + label.size.h,
        );
      if (
        (node.nodeType === "picture" &&
          node.position.x > width * 0.8 &&
          node.position.y < height * 0.1) ||
        labels.includes(node) ||
        inBadge ||
        (PAGE_LABEL.test(text) && node.position.y > height * 0.9)
      ) {
        node.hidden = true;
      }
    }
  }
}

export function ClassroomLectureSheetViewer({ src, title }: { src: string; title: string }) {
  const t = useTranslations("studentLearning.player");
  const stageRef = useRef<HTMLDivElement | null>(null);
  const thumbRefs = useRef<Array<HTMLDivElement | null>>([]);
  const viewerRef = useRef<PptxViewer | null>(null);
  const [slideCount, setSlideCount] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    let cancelled = false;

    async function openDeck() {
      const stage = stageRef.current;
      if (!stage) return;
      const response = await fetch(src);
      if (!response.ok) throw new Error("lecture sheet missing");
      const bytes = await response.arrayBuffer();
      if (cancelled) return;
      const { PptxViewer } = await import("@aiden0z/pptx-renderer");
      const viewer = await PptxViewer.open(bytes, stage, {
        renderMode: "slide",
        fitMode: "contain",
        fontFaces: LECTURE_FONTS,
      });
      hideSlideChrome(viewer);
      await viewer.renderSlide(0);
      if (cancelled) {
        viewer.destroy();
        return;
      }
      viewerRef.current = viewer;
      setSlideCount(viewer.slideCount);
      setStatus("ready");
    }

    void openDeck().catch(() => {
      if (!cancelled) setStatus("error");
    });

    return () => {
      cancelled = true;
      viewerRef.current?.destroy();
      viewerRef.current = null;
    };
  }, [src]);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (status !== "ready" || !viewer || slideCount === 0) return;
    let cancelled = false;
    const thumbs: SlideHandle[] = [];

    async function renderThumbs() {
      for (let index = 0; index < slideCount; index += 1) {
        const host = thumbRefs.current[index];
        if (!host || !viewer) continue;
        const thumb = viewer.renderThumbnailToContainer(index, host, {
          width: host.clientWidth || 72,
        });
        if (thumb) thumbs.push(thumb);
        await thumb?.ready;
        if (cancelled) return;
      }
    }

    void renderThumbs();
    return () => {
      cancelled = true;
      thumbs.forEach((thumb) => thumb.dispose());
    };
  }, [slideCount, status]);

  const showSlide = (index: number) => {
    const viewer = viewerRef.current;
    if (!viewer || index < 0 || index >= viewer.slideCount) return;
    setActiveSlide(index);
    void viewer.renderSlide(index);
  };

  const downloadSheet = async () => {
    const filename = `${title.replace(/[\\/:*?"<>|]+/g, " ").trim() || "lecture-sheet"}.pptx`;
    try {
      const response = await fetch(src);
      if (!response.ok) throw new Error("lecture sheet missing");
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
    } catch {
      window.open(src, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <div className="overflow-hidden rounded-[16px] border border-neutral-200/80 bg-white">
      <div className="flex bg-[#F4F5F7] sm:min-h-[280px]">
        <div className="relative hidden w-[92px] shrink-0 border-r border-neutral-200/80 bg-white sm:block sm:w-[132px]">
          {/* Absolute so the slide, not the thumbnail list, sets the height */}
          <div className="absolute inset-0 flex flex-col gap-2 overflow-y-auto p-2">
            {Array.from({ length: slideCount }, (_, index) => (
              <button
                key={index}
                type="button"
                aria-label={t("slideNumber", { number: index + 1 })}
                aria-current={index === activeSlide}
                onClick={() => showSlide(index)}
                className={`rounded-[8px] border p-1 text-left ${
                  index === activeSlide
                    ? "border-[#FD640F] bg-[#FFF6F0]"
                    : "border-neutral-200 bg-white hover:border-neutral-300"
                }`}
              >
                <span className="font-manrope mb-1 block text-[10px] font-semibold text-neutral-500">
                  {index + 1}
                </span>
                <div
                  ref={(node) => {
                    thumbRefs.current[index] = node;
                  }}
                  className="pointer-events-none overflow-hidden rounded-[4px] bg-white"
                />
              </button>
            ))}
          </div>
        </div>
        <div className="relative min-w-0 flex-1 bg-white">
          <div ref={stageRef} aria-label={title} className="aspect-video w-full" />
          {status !== "ready" ? (
            <div className="absolute inset-0 flex items-center justify-center bg-white px-4 text-center">
              <p className="font-plus-jakarta-sans text-sm text-neutral-500">
                {status === "error" ? t("lectureLoadError") : t("lectureLoading")}
              </p>
            </div>
          ) : null}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200/80 px-4 py-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={t("previousSlide")}
            disabled={activeSlide === 0 || status !== "ready"}
            onClick={() => showSlide(activeSlide - 1)}
            className="flex size-8 items-center justify-center rounded-[8px] border border-neutral-300 text-neutral-700 disabled:opacity-40"
          >
            <ChevronLeft className="size-4" />
          </button>
          <span className="font-manrope text-xs font-semibold text-neutral-700">
            {slideCount > 0
              ? t("slidePosition", { current: activeSlide + 1, total: slideCount })
              : t("lectureSheet")}
          </span>
          <button
            type="button"
            aria-label={t("nextSlide")}
            disabled={status !== "ready" || activeSlide >= slideCount - 1}
            onClick={() => showSlide(activeSlide + 1)}
            className="flex size-8 items-center justify-center rounded-[8px] border border-neutral-300 text-neutral-700 disabled:opacity-40"
          >
            <ChevronRight className="size-4" />
          </button>
        </div>
        <button
          type="button"
          onClick={() => void downloadSheet()}
          className="ml-auto inline-flex items-center gap-1.5 rounded-[8px] bg-[#121212] px-3 py-1.5 font-manrope text-xs font-semibold text-white sm:hidden"
        >
          <Download className="size-3.5" />
          {t("downloadLecture")}
        </button>
      </div>
    </div>
  );
}
