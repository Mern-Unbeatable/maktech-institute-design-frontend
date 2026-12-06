"use client";

import { Check, MoreVertical } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

export interface RowActionMenuItem {
  /** Stable item id (React key) */
  id: string;
  label: ReactNode;
  /** Called after the menu closes. May be async (e.g. a confirm dialog). */
  onSelect: () => void | Promise<void>;
  /** `primary` renders a filled brand-orange item (e.g. "See details"). */
  tone?: "default" | "primary";
  /**
   * When defined the item becomes a radio-style option (`menuitemradio`) and shows a
   * check mark if `true` — used for "change status" menus.
   */
  checked?: boolean;
}

export interface RowActionMenuProps {
  items: RowActionMenuItem[];
  /** Accessible label of the ⋮ trigger button */
  triggerLabel: string;
  /** Accessible label of the opened menu */
  menuLabel?: string;
  /** Open the menu above the trigger (use for the last rows so the table does not clip it) */
  opensUpward?: boolean;
  className?: string;
}

/**
 * ⋮ row action menu for data tables. Owns its open state and closes on outside click or Escape.
 * LAYOUT: `size-8` round icon trigger → absolutely positioned white `rounded-[8px]` menu (`min-w-37`,
 * right-aligned) with `text-xs font-medium` items; default items fill orange on hover.
 */
export function RowActionMenu({
  items,
  triggerLabel,
  menuLabel,
  opensUpward = false,
  className,
}: RowActionMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div ref={rootRef} className={cn("relative inline-flex", className)}>
      <button
        type="button"
        aria-label={triggerLabel}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-[#6D6F78] transition-colors hover:bg-[#FFF2EB] hover:text-[#FD640F]"
      >
        <MoreVertical className="size-4" aria-hidden="true" />
      </button>

      {isOpen ? (
        <div
          role="menu"
          aria-label={menuLabel}
          className={cn(
            "absolute right-0 z-20 min-w-37 overflow-hidden rounded-[8px] bg-white text-left shadow-[0px_8px_24px_rgba(0,0,0,0.12)]",
            opensUpward ? "bottom-full mb-1" : "top-full mt-1",
          )}
        >
          {items.map((item) => {
            const isRadio = item.checked !== undefined;
            return (
              <button
                key={item.id}
                type="button"
                role={isRadio ? "menuitemradio" : "menuitem"}
                aria-checked={isRadio ? item.checked : undefined}
                onClick={() => {
                  setIsOpen(false);
                  void item.onSelect();
                }}
                className={cn(
                  "font-plus-jakarta-sans flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2 text-left text-xs font-medium whitespace-nowrap transition-colors",
                  item.tone === "primary"
                    ? "bg-[#FD640F] text-white hover:bg-[#EA580C]"
                    : "text-[#121212] hover:bg-[#FD640F] hover:text-white",
                  item.checked && "font-semibold",
                )}
              >
                {item.label}
                {item.checked ? <Check className="size-3.5" aria-hidden="true" /> : null}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
