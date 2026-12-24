import { cn } from "@/lib/utils/cn";

export interface TableSortSelectOption {
  value: string;
  label: string;
}

export interface TableSortSelectProps {
  /** DOM id linking the label and the select */
  id: string;
  /** Uppercase caption shown before the select, e.g. "Sort by" */
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: readonly TableSortSelectOption[];
  className?: string;
}

/**
 * Compact "SORT BY: [All …]" status filter shown above admin data tables.
 * LAYOUT: Inline row — `text-[11px]` uppercase caption + `h-8` outlined select (`rounded-[6px]`).
 */
export function TableSortSelect({
  id,
  label,
  value,
  onChange,
  options,
  className,
}: TableSortSelectProps) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2", className)}>
      <label
        htmlFor={id}
        className="font-plus-jakarta-sans text-[11px] font-semibold tracking-wide text-[#6D6F78] uppercase"
      >
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="font-plus-jakarta-sans h-8 cursor-pointer rounded-[6px] border border-[#E8E9ED] bg-white px-2.5 text-xs text-[#121212] outline-none"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
}
