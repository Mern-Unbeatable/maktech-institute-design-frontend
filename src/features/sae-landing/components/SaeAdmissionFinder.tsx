import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

import type {
  SaeDepartment,
  SaeDepartmentOptionDto,
  SaeFinderDto,
} from "../types";
import { SaeRichText } from "./SaeRichText";

export interface SaeAdmissionFinderProps {
  data: SaeFinderDto;
  departments: SaeDepartmentOptionDto[];
  department: SaeDepartment;
  onDepartmentChange: (department: SaeDepartment) => void;
  /** Optional callback after the syllabus PDF download is triggered. */
  onSubmit?: () => void;
}

/**
 * Hero side card — track + department picker.
 * LAYOUT: White rounded card → header (eyebrow + title left, Badge right) → read-only track box (label, name, Badge)
 * → department select + recommended batch hint → full-width CTA (downloads syllabus PDF) → footnote.
 */
export function SaeAdmissionFinder({
  data,
  departments,
  department,
  onDepartmentChange,
  onSubmit,
}: SaeAdmissionFinderProps) {
  const selected = departments.find((option) => option.value === department);

  const handleCtaClick = () => {
    const link = document.createElement("a");
    link.href = data.syllabusPdfHref;
    link.download = data.syllabusPdfFileName;
    link.rel = "noopener";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onSubmit?.();
  };

  return (
    <div className="font-plus-jakarta-sans border-brand-border-subtle text-brand-hero-dark rounded-2xl border bg-white p-5 shadow-2xl sm:p-6">
      <div className="mb-5 flex items-center justify-between gap-3">
        <div>
          <p className="text-brand-muted-text text-xs font-semibold tracking-wide uppercase">
            {data.eyebrow}
          </p>
          <h2 className="font-manrope text-lg font-bold sm:text-xl">
            {data.title}
          </h2>
        </div>
        <Badge variant="soft" className="shrink-0">
          {data.badge}
        </Badge>
      </div>

      <div className="space-y-4">
        <div className="border-brand-border-subtle bg-brand-hero-end rounded-xl border p-4">
          <p className="text-brand-muted-text mb-1 text-xs font-semibold">
            {data.trackLabel}
          </p>
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-bold sm:text-base">
              {data.trackName}
            </span>
            <Badge variant="action" className="shrink-0 font-bold">
              {data.trackBadge}
            </Badge>
          </div>
        </div>

        <div>
          <label
            htmlFor="sae-finder-department"
            className="text-brand-hero-text mb-1.5 block text-sm font-bold"
          >
            {data.departmentLabel}
          </label>
          <select
            id="sae-finder-department"
            value={department}
            onChange={(event) =>
              onDepartmentChange(event.target.value as SaeDepartment)
            }
            className="border-brand-border-subtle focus:ring-brand-action text-brand-hero-dark w-full rounded-xl border bg-white px-4 py-3 text-sm font-semibold focus:ring-2 focus:outline-none"
          >
            {departments.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          {selected ? (
            <p className="text-brand-muted-text mt-2 text-xs">
              {data.recommendedLabel}{" "}
              <span className="text-brand-action font-bold">
                {selected.batchLabel}
              </span>
            </p>
          ) : null}
        </div>

        <Button
          type="button"
          onClick={handleCtaClick}
          className="w-full rounded-xl py-3.5 text-sm font-bold sm:text-base"
        >
          {data.cta}
        </Button>

        <p className="text-brand-muted-text text-center text-xs">
          <SaeRichText
            segments={data.footnote}
            strongClassName="text-brand-hero-dark"
          />
        </p>
      </div>
    </div>
  );
}
