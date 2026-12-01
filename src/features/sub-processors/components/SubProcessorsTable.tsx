"use client";

import {
  BarChart2,
  Cloud,
  CreditCard,
  ExternalLink,
  Mail,
  ShieldCheck,
  Video,
} from "lucide-react";
import React from "react";

import { cn } from "@/lib/utils/cn";

import { SubProcessorIconType, SubProcessorItemDto } from "../types";

export interface SubProcessorsTableProps {
  items: SubProcessorItemDto[];
  colProviderName: string;
  colServiceProvided: string;
  colPurpose: string;
  colWebsite: string;
  linkText: string;
  className?: string;
}

export function SubProcessorsTable({
  items,
  colProviderName,
  colServiceProvided,
  colPurpose,
  colWebsite,
  linkText,
  className,
}: SubProcessorsTableProps) {
  const getIcon = (type: SubProcessorIconType) => {
    const iconClass = "size-4 text-[#FD640F] shrink-0";
    switch (type) {
      case "cloud":
        return <Cloud className={iconClass} />;
      case "payment":
        return <CreditCard className={iconClass} />;
      case "email":
        return <Mail className={iconClass} />;
      case "analytics":
        return <BarChart2 className={iconClass} />;
      case "video":
        return <Video className={iconClass} />;
      case "security":
        return <ShieldCheck className={iconClass} />;
      default:
        return <Cloud className={iconClass} />;
    }
  };

  return (
    <div
      className={cn(
        "mt-5 overflow-hidden rounded-[16px] border border-neutral-200/90 bg-white shadow-sm",
        className,
      )}
    >
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-neutral-200 bg-neutral-50/75">
              <th className="py-3.5 px-5 sm:px-6 font-plus-jakarta-sans text-[11px] font-semibold uppercase tracking-[0.5px] text-neutral-500 whitespace-nowrap">
                {colProviderName}
              </th>
              <th className="py-3.5 px-5 sm:px-6 font-plus-jakarta-sans text-[11px] font-semibold uppercase tracking-[0.5px] text-neutral-500 whitespace-nowrap">
                {colServiceProvided}
              </th>
              <th className="py-3.5 px-5 sm:px-6 font-plus-jakarta-sans text-[11px] font-semibold uppercase tracking-[0.5px] text-neutral-500 min-w-[260px]">
                {colPurpose}
              </th>
              <th className="py-3.5 px-5 sm:px-6 font-plus-jakarta-sans text-[11px] font-semibold uppercase tracking-[0.5px] text-neutral-500 whitespace-nowrap text-right sm:text-left">
                {colWebsite}
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-neutral-200/80 font-plus-jakarta-sans text-xs sm:text-[13px]">
            {items.map((item) => (
              <tr
                key={item.id}
                className="hover:bg-neutral-50/50 transition-colors"
              >
                {/* Provider Name */}
                <td className="py-4 px-5 sm:px-6 align-middle font-medium text-neutral-900 whitespace-nowrap">
                  <div className="flex items-center gap-2.5">
                    {getIcon(item.iconType)}
                    <span>{item.providerName}</span>
                  </div>
                </td>

                {/* Service Provided */}
                <td className="py-4 px-5 sm:px-6 align-middle text-neutral-700 whitespace-nowrap">
                  {item.serviceProvided}
                </td>

                {/* Purpose of Processing */}
                <td className="py-4 px-5 sm:px-6 align-middle text-neutral-600 leading-relaxed">
                  {item.purposeOfProcessing}
                </td>

                {/* Link */}
                <td className="py-4 px-5 sm:px-6 align-middle whitespace-nowrap text-right sm:text-left">
                  <a
                    href={item.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#FD640F] hover:underline"
                  >
                    <span>{linkText}</span>
                    <ExternalLink className="size-3" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
