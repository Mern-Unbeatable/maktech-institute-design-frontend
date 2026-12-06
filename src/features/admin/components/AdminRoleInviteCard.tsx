"use client";

import { useTranslations } from "next-intl";
import { useId, useState, type FormEvent } from "react";

import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils/cn";

export interface AdminRoleInviteCardProps {
  /** Called with the trimmed email once both fields are filled and "Send Invite" is pressed */
  onInvite: (email: string) => void;
  className?: string;
}

/**
 * "Invite your team" card — orange title, description, then one row of Email, Password,
 * the role select and the orange Send Invite button.
 * LAYOUT: Card (`rounded-[13px]`, white, `p-4 sm:p-5`) → title + description → form row
 * (`grid`: email | password | role | button on sm+, stacked on mobile).
 */
export function AdminRoleInviteCard({ onInvite, className }: AdminRoleInviteCardProps) {
  const t = useTranslations("adminRolePermission");
  const roleId = useId();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const canSubmit = email.trim() !== "" && password.trim() !== "";

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSubmit) return;
    onInvite(email.trim());
    setEmail("");
    setPassword("");
  };

  return (
    <section
      className={cn(
        "font-plus-jakarta-sans flex flex-col gap-4 rounded-[13px] border border-[#E8E9ED] bg-white p-4 sm:p-5",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <h2 className="font-manrope text-lg font-semibold text-[#FD640F] sm:text-xl">
          {t("invite.title")}
        </h2>
        <p className="max-w-xl text-xs text-neutral-600 sm:text-sm">
          {t("invite.description")}
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1fr_auto_auto] sm:items-center"
      >
        <Input
          type="email"
          aria-label={t("invite.emailLabel")}
          placeholder={t("invite.emailLabel")}
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="h-9 text-xs"
        />
        <Input
          type="password"
          aria-label={t("invite.passwordLabel")}
          placeholder={t("invite.passwordLabel")}
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          className="h-9 text-xs"
        />
        <select
          id={roleId}
          aria-label={t("invite.roleLabel")}
          defaultValue="moderator"
          className="h-9 cursor-pointer rounded-md border border-border bg-white px-3 text-xs text-neutral-800 focus-visible:ring-1 focus-visible:ring-primary-500 focus-visible:outline-none"
        >
          <option value="moderator">{t("invite.roles.moderator")}</option>
        </select>
        <button
          type="submit"
          disabled={!canSubmit}
          className="inline-flex h-9 cursor-pointer items-center justify-center rounded-[8px] bg-[#FD640F] px-5 text-xs font-medium text-white shadow-[inset_0px_4px_4px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#ea580c] disabled:pointer-events-none disabled:opacity-50"
        >
          {t("invite.send")}
        </button>
      </form>
    </section>
  );
}
