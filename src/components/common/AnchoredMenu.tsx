"use client";

import {
  type CSSProperties,
  type ReactNode,
  type RefObject,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

import { cn } from "@/lib/utils/cn";

const ANCHOR_GAP_PX = 4;

export interface AnchoredMenuProps {
  /** Element the menu is attached to (usually the wrapper around the ⋮ trigger) */
  anchorRef: RefObject<HTMLElement | null>;
  /** Called on outside click, Escape, window resize or any scroll */
  onClose: () => void;
  /** Prefer opening above the anchor; it still flips when there is no room */
  preferUpward?: boolean;
  role?: string;
  ariaLabel?: string;
  className?: string;
  children: ReactNode;
}

/**
 * Floating menu panel rendered in a portal with `position: fixed`, right-aligned to its anchor.
 * LAYOUT: panel only (no trigger) — the caller owns the trigger and the open state.
 * It is portalled so table wrappers with `overflow-x-auto` can neither clip it nor grow a
 * vertical scrollbar when the menu extends past the last row. Flips above the anchor when
 * there is not enough room below.
 */
export function AnchoredMenu({
  anchorRef,
  onClose,
  preferUpward = false,
  role = "menu",
  ariaLabel,
  className,
  children,
}: AnchoredMenuProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const [position, setPosition] = useState<CSSProperties | null>(null);

  useLayoutEffect(() => {
    const anchor = anchorRef.current;
    const panel = panelRef.current;
    if (!anchor || !panel) return;

    const rect = anchor.getBoundingClientRect();
    const panelHeight = panel.offsetHeight;
    const spaceBelow = window.innerHeight - rect.bottom;
    const spaceAbove = rect.top;
    const fitsBelow = spaceBelow >= panelHeight + ANCHOR_GAP_PX;
    const fitsAbove = spaceAbove >= panelHeight + ANCHOR_GAP_PX;
    const opensUpward = preferUpward
      ? fitsAbove || !fitsBelow
      : !fitsBelow && (fitsAbove || spaceAbove > spaceBelow);
    const right = document.documentElement.clientWidth - rect.right;

    setPosition(
      opensUpward
        ? { right, bottom: window.innerHeight - rect.top + ANCHOR_GAP_PX }
        : { right, top: rect.bottom + ANCHOR_GAP_PX },
    );
  }, [anchorRef, preferUpward]);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (anchorRef.current?.contains(target)) return;
      onClose();
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", onClose);
    window.addEventListener("scroll", onClose, true);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", onClose);
      window.removeEventListener("scroll", onClose, true);
    };
  }, [anchorRef, onClose]);

  return createPortal(
    <div
      ref={panelRef}
      role={role}
      aria-label={ariaLabel}
      style={position ?? { top: 0, right: 0, visibility: "hidden" }}
      className={cn("fixed z-40", className)}
    >
      {children}
    </div>,
    document.body,
  );
}
