"use client";

import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";

import type {
  SaeDepartment,
  SaeDepartmentOptionDto,
  SaeModalDto,
  SaeRegistrationMode,
  SaeRegistrationResponseDto,
  SaeRegistrationSubmissionDto,
} from "../types";
import { SaeRegistrationForm } from "./SaeRegistrationForm";

export interface SaeRegistrationModalProps {
  /** `null` = closed */
  mode: SaeRegistrationMode | null;
  data: SaeModalDto;
  departments: SaeDepartmentOptionDto[];
  defaultDepartment: SaeDepartment;
  closeLabel: string;
  onClose: () => void;
  onSubmit: (
    values: SaeRegistrationSubmissionDto,
  ) => Promise<SaeRegistrationResponseDto>;
}

/**
 * Admission / demo registration dialog (reuses the shared `Modal` shell).
 * LAYOUT: Modal header → eyebrow (brand label • soft Badge), title, subtitle → body = modal-mode `SaeRegistrationForm`.
 */
export function SaeRegistrationModal({
  mode,
  data,
  departments,
  defaultDepartment,
  closeLabel,
  onClose,
  onSubmit,
}: SaeRegistrationModalProps) {
  const copy = data.modes[mode ?? "admission"];

  return (
    <Modal
      open={mode !== null}
      onClose={onClose}
      closeLabel={closeLabel}
      maxWidthClassName="max-w-md"
      eyebrow={
        <div className="flex items-center gap-2">
          <span className="font-plus-jakarta-sans text-brand-hero-dark text-xs font-extrabold tracking-wider uppercase">
            {data.brandLabel}
          </span>
          <span className="text-brand-muted-text" aria-hidden="true">
            •
          </span>
          <Badge variant="soft" className="px-2.5 py-0.5 sm:text-xs">
            {copy.badge}
          </Badge>
        </div>
      }
      title={copy.title}
      description={copy.subtitle}
    >
      {mode ? (
        <SaeRegistrationForm
          key={mode}
          mode={mode}
          data={data.form}
          departments={departments}
          defaultDepartment={defaultDepartment}
          onSubmit={onSubmit}
        />
      ) : null}
    </Modal>
  );
}
