"use client";

import { Bell, Check } from "lucide-react";
import { useLocale } from "next-intl";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils/cn";

export interface NotificationsListItem {
  id: string;
  title: string;
  titleBn: string;
  message: string;
  messageBn: string;
  timestamp: string;
  timestampBn: string;
  isRead: boolean;
}

export interface NotificationsListViewProps {
  notifications: NotificationsListItem[];
  /** Page texts, passed in by the route so each role keeps its own translation namespace */
  heading: string;
  subtitle: string;
  markAllReadLabel: string;
  unreadLabel: string;
  emptyText: string;
  className?: string;
}

/**
 * Shared "Notifications" feed — heading + subtitle with an orange "Mark all read" action, then one
 * white card listing activity. Unread rows get a peach tint and an orange dot.
 * No category badge, CTA, delete or pagination (not in the design).
 * LAYOUT: Header row (title block | orange Mark all read) → card → list rows
 * (unread dot | bell icon box | title, message, time).
 */
export function NotificationsListView({
  notifications: initialNotifications,
  heading,
  subtitle,
  markAllReadLabel,
  unreadLabel,
  emptyText,
  className,
}: NotificationsListViewProps) {
  const isBangla = useLocale() === "bn";

  const [notifications, setNotifications] =
    useState<NotificationsListItem[]>(initialNotifications);

  const hasUnread = useMemo(
    () => notifications.some((item) => !item.isRead),
    [notifications],
  );

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })));
  };

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-6 font-plus-jakarta-sans sm:gap-7",
        className,
      )}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {heading}
          </h1>
          <p className="text-xs text-neutral-500 sm:text-sm">{subtitle}</p>
        </div>

        {hasUnread && (
          <button
            type="button"
            onClick={handleMarkAllRead}
            className="inline-flex h-9 shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-[8px] bg-[#FD640F] px-4 text-xs font-medium text-white shadow-[inset_0px_4px_4px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#ea580c] sm:self-center"
          >
            <Check className="size-3.5" aria-hidden="true" />
            <span>{markAllReadLabel}</span>
          </button>
        )}
      </div>

      <div className="flex flex-col rounded-[20px] border border-[#E8E6E2] bg-white p-2 sm:rounded-3xl sm:p-3">
        {notifications.length === 0 ? (
          <p className="p-8 text-center text-sm text-neutral-500">{emptyText}</p>
        ) : (
          <ul className="flex flex-col divide-y divide-[#E8E6E2]">
            {notifications.map((item) => {
              const isUnread = !item.isRead;
              return (
                <li
                  key={item.id}
                  className={cn(
                    "flex items-center gap-3 px-3 py-3.5 sm:gap-4 sm:px-4",
                    isUnread && "bg-[#FFF8F3]",
                  )}
                >
                  <span
                    className={cn(
                      "size-1.5 shrink-0 rounded-full",
                      isUnread ? "bg-[#FD640F]" : "bg-transparent",
                    )}
                    aria-hidden="true"
                  />
                  {isUnread && <span className="sr-only">{unreadLabel}</span>}

                  <span className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-[#FFF4ED] text-[#FD640F]">
                    <Bell className="size-4" aria-hidden="true" />
                  </span>

                  <div className="flex min-w-0 flex-col gap-0.5">
                    <p className="text-[13px] font-semibold text-neutral-900 wrap-break-word">
                      {isBangla ? item.titleBn : item.title}
                    </p>
                    <p className="text-[11px] text-neutral-600 wrap-break-word sm:text-xs">
                      {isBangla ? item.messageBn : item.message}
                    </p>
                    <p className="text-[10px] text-neutral-400 sm:text-[11px]">
                      {isBangla ? item.timestampBn : item.timestamp}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
}
