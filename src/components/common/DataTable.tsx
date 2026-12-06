import type { Key, ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

import { Pagination } from "./Pagination";

export interface DataTableColumn<T> {
  /** Stable column id (used as React key) */
  id: string;
  /** Header label */
  header: ReactNode;
  /** Cell renderer for a row */
  cell: (row: T) => ReactNode;
  /**
   * Typography scale of the cell.
   * - `primary`: name-style cell (`text-[13px] sm:text-sm`)
   * - `default`: secondary cell (`text-xs sm:text-[13px]`)
   * - `none`: no typography classes (cell renders its own, e.g. badges/menus)
   */
  emphasis?: "primary" | "default" | "none";
  /** Prevent the cell content from wrapping */
  nowrap?: boolean;
  /** Extra classes for the body cell */
  className?: string;
  /** Extra classes for the header cell */
  headerClassName?: string;
}

export interface DataTablePaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  scrollToId?: string;
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  /** Rows to render (already filtered / paginated by the caller) */
  rows: T[];
  getRowKey: (row: T) => Key;
  /** Accessible table label */
  ariaLabel?: string;
  /** Content rendered when `rows` is empty */
  emptyState?: ReactNode;
  /** Footer summary text, e.g. "Showing 1 to 6 of 12 results" */
  summary?: ReactNode;
  /** Common `<Pagination />` rendered in the footer when `totalPages > 1` */
  pagination?: DataTablePaginationProps;
  /** Custom footer controls (e.g. Previous / Next). When set, replaces the `pagination` control. */
  footerActions?: ReactNode;
  /** Extra classes for the summary text (e.g. brand-orange summary) */
  summaryClassName?: string;
  /** Overrides the default horizontal min-width of the table */
  tableClassName?: string;
  className?: string;
}

const footerButtonClass =
  "font-plus-jakarta-sans h-8 cursor-pointer rounded-[6px] border border-[#FD640F] bg-white px-3.5 text-xs font-medium text-[#FD640F] transition-colors hover:bg-[#FFF2EB] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white";

export interface DataTablePrevNextProps {
  previousLabel: string;
  nextLabel: string;
  onPrevious: () => void;
  onNext: () => void;
  disablePrevious?: boolean;
  disableNext?: boolean;
}

/**
 * Outlined orange Previous / Next buttons — pass as DataTable `footerActions`.
 * LAYOUT: Inline row, `gap-2`, two `h-8` outlined buttons (`rounded-[6px]`, brand-orange).
 */
export function DataTablePrevNext({
  previousLabel,
  nextLabel,
  onPrevious,
  onNext,
  disablePrevious,
  disableNext,
}: DataTablePrevNextProps) {
  return (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={onPrevious}
        disabled={disablePrevious}
        className={footerButtonClass}
      >
        {previousLabel}
      </button>
      <button type="button" onClick={onNext} disabled={disableNext} className={footerButtonClass}>
        {nextLabel}
      </button>
    </div>
  );
}

const cellEmphasis = {
  primary:
    "text-[13px] leading-snug font-medium text-[#0C0C0C] sm:text-sm",
  default:
    "text-xs leading-snug font-medium text-[#0C0C0C] sm:text-[13px]",
  none: "",
} as const;

/**
 * Common data table — white `rounded-[12px]` card, peach `#FFF2EB` header,
 * `#E4E4E4` row dividers, optional `#F2F0ED` footer with summary + common Pagination.
 * LAYOUT: Card → horizontally scrollable table → (empty state | footer).
 */
export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  ariaLabel,
  emptyState,
  summary,
  pagination,
  footerActions,
  summaryClassName,
  tableClassName,
  className,
}: DataTableProps<T>) {
  const lastIndex = columns.length - 1;

  const edgePadding = (index: number) =>
    index === 0
      ? "pr-3 pl-4 sm:pl-5"
      : index === lastIndex
        ? "pr-4 pl-3 sm:pr-5"
        : "px-3 sm:px-4";

  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-[12px] bg-white font-plus-jakarta-sans shadow-2xs",
        className,
      )}
    >
      {rows.length > 0 ? (
        <div className="w-full overflow-x-auto">
          <table
            aria-label={ariaLabel}
            className={cn(
              "w-full min-w-225 border-collapse text-left lg:min-w-full",
              tableClassName,
            )}
          >
            <thead className="bg-[#FFF2EB]">
              <tr>
                {columns.map((column, index) => (
                  <th
                    key={column.id}
                    scope="col"
                    className={cn(
                      "py-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black",
                      edgePadding(index),
                      column.headerClassName,
                    )}
                  >
                    {column.header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4E4]">
              {rows.map((row) => (
                <tr
                  key={getRowKey(row)}
                  className="transition-colors hover:bg-[#FAF8F5]/60"
                >
                  {columns.map((column, index) => (
                    <td
                      key={column.id}
                      className={cn(
                        "py-3 align-middle font-plus-jakarta-sans sm:py-3.5",
                        edgePadding(index),
                        cellEmphasis[column.emphasis ?? "default"],
                        column.nowrap && "whitespace-nowrap",
                        column.className,
                      )}
                    >
                      {column.cell(row)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        emptyState
      )}

      {rows.length > 0 && (summary || pagination || footerActions) ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-b-[12px] border-t border-[#E9E9EC] bg-[#F2F0ED] px-4 py-4 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-3.5 sm:text-left">
          {summary ? (
            <p
              className={cn(
                "font-plus-jakarta-sans shrink-0 text-xs font-medium text-[#6D6F78] sm:text-[13px] sm:font-normal sm:text-[#121212]",
                summaryClassName,
              )}
            >
              {summary}
            </p>
          ) : null}
          {footerActions ? footerActions : null}
          {!footerActions && pagination && pagination.totalPages > 1 ? (
            <Pagination
              page={pagination.page}
              totalPages={pagination.totalPages}
              scrollToId={pagination.scrollToId}
              onPageChange={pagination.onPageChange}
              className="w-full sm:w-auto"
            />
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
