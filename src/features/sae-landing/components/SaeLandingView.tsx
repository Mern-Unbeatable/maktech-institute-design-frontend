"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

import { getSaeLandingService } from "@/lib/container";

import { useCountdown } from "../hooks/useCountdown";
import type {
  SaeDepartment,
  SaeLandingPageDataDto,
  SaeRegistrationMode,
  SaeRegistrationSubmissionDto,
} from "../types";
import { SaeAdmissionSection } from "./SaeAdmissionSection";
import { SaeCircularBoard } from "./SaeCircularBoard";
import { SaeCurriculumSection } from "./SaeCurriculumSection";
import { SaeFaqSection } from "./SaeFaqSection";
import { SaeHeroSection } from "./SaeHeroSection";
import { SaeLandingFooter } from "./SaeLandingFooter";
import { SaeLandingHeader } from "./SaeLandingHeader";
import { SaeMentorsSection } from "./SaeMentorsSection";
import { SaePainPointsSection } from "./SaePainPointsSection";
import { SaeRegistrationModal } from "./SaeRegistrationModal";
import { SaeSystemSection } from "./SaeSystemSection";
import { SaeUrgencyBar } from "./SaeUrgencyBar";
import { SaeUrgencyPopup } from "./SaeUrgencyPopup";

const POPUP_SEEN_STORAGE_KEY = "maktech_18dec_popup_seen";
const POPUP_DELAY_MS = 6000;
// Two stacked modals break each other's scroll lock, so wait for the site-wide offer modal.
const isModalOpen = () => document.querySelector('[aria-modal="true"]') !== null;

export interface SaeLandingViewProps {
  data: SaeLandingPageDataDto;
}

/**
 * SAE admission landing page orchestrator (client): owns the registration modal, urgency popup and finder state.
 * LAYOUT: Sticky stack (urgency bar + header) → main [hero, circular board, pain points, system, curriculum, mentors, FAQ, admission] → footer.
 */
export function SaeLandingView({ data }: SaeLandingViewProps) {
  const t = useTranslations("saeAdmissionPage");
  const countdown = useCountdown(data.batchStartAt);

  const onSubmitRegistration = useCallback(
    (values: SaeRegistrationSubmissionDto) =>
      getSaeLandingService().submitRegistration(values),
    [],
  );

  const defaultDepartment: SaeDepartment =
    data.departments[0]?.value ?? "Electrical";

  const [finderDepartment, setFinderDepartment] =
    useState<SaeDepartment>(defaultDepartment);
  const [registrationMode, setRegistrationMode] =
    useState<SaeRegistrationMode | null>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const popupShownRef = useRef(false);
  const isRegistrationOpenRef = useRef(false);

  useEffect(() => {
    isRegistrationOpenRef.current = registrationMode !== null;
  }, [registrationMode]);

  const tryOpenPopup = useCallback(() => {
    if (popupShownRef.current || isRegistrationOpenRef.current) return;
    popupShownRef.current = true;
    setIsPopupOpen(true);
  }, []);

  useEffect(() => {
    const handleMouseLeave = (event: MouseEvent) => {
      if (event.clientY <= 0 && !isModalOpen() && !sessionStorage.getItem(POPUP_SEEN_STORAGE_KEY)) {
        tryOpenPopup();
        sessionStorage.setItem(POPUP_SEEN_STORAGE_KEY, "1");
      }
    };

    const showPopup = () => {
      if (isModalOpen()) {
        timerId = window.setTimeout(showPopup, POPUP_DELAY_MS);
      } else if (!sessionStorage.getItem(POPUP_SEEN_STORAGE_KEY)) {
        tryOpenPopup();
        sessionStorage.setItem(POPUP_SEEN_STORAGE_KEY, "1");
      }
    };
    let timerId = window.setTimeout(showPopup, POPUP_DELAY_MS);

    document.addEventListener("mouseleave", handleMouseLeave);
    return () => {
      window.clearTimeout(timerId);
      document.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [tryOpenPopup]);

  const openRegistration = useCallback((mode: SaeRegistrationMode) => {
    setIsPopupOpen(false);
    setRegistrationMode(mode);
  }, []);
  const closeRegistration = useCallback(() => setRegistrationMode(null), []);
  const closePopup = useCallback(() => setIsPopupOpen(false), []);

  const openAdmission = () => openRegistration("admission");
  const openDemo = () => openRegistration("demo");

  return (
    <div className="font-plus-jakarta-sans bg-brand-hero-end text-brand-hero-dark selection:bg-brand-action selection:text-white">
      <div className="sticky top-0 z-40">
        <SaeUrgencyBar
          data={data.urgencyBar}
          countdown={countdown}
          onConfirmSeat={openAdmission}
        />
        <SaeLandingHeader
          data={data.header}
          onOpenDemo={openDemo}
          onOpenAdmission={openAdmission}
        />
      </div>

      <main>
        <SaeHeroSection
          hero={data.hero}
          finder={data.finder}
          departments={data.departments}
          countdown={countdown}
          finderDepartment={finderDepartment}
          onFinderDepartmentChange={setFinderDepartment}
          onPrimaryCta={openAdmission}
          onSecondaryCta={openDemo}
          onSubmitRegistration={onSubmitRegistration}
        />
        <SaeCircularBoard
          data={data.board}
          onOpenAdmission={openAdmission}
          onOpenDemo={openDemo}
        />
        <SaePainPointsSection data={data.painPoints} onOpenDemo={openDemo} />
        <SaeSystemSection data={data.system} />
        <SaeCurriculumSection
          data={data.curriculum}
          onOpenAdmission={openAdmission}
          onOpenDemo={openDemo}
        />
        <SaeMentorsSection data={data.mentors} />
        <SaeFaqSection data={data.faq} />
        <SaeAdmissionSection
          data={data.admission}
          departments={data.departments}
          defaultDepartment={defaultDepartment}
          onSubmit={onSubmitRegistration}
        />
      </main>

      <SaeLandingFooter data={data.footer} />

      <SaeRegistrationModal
        mode={registrationMode}
        data={data.modal}
        departments={data.departments}
        defaultDepartment={finderDepartment}
        closeLabel={t("close")}
        onClose={closeRegistration}
        onSubmit={onSubmitRegistration}
      />
      <SaeUrgencyPopup
        open={isPopupOpen}
        data={data.popup}
        countdown={countdown}
        closeLabel={t("close")}
        onClose={closePopup}
        onPrimaryCta={openAdmission}
        onSecondaryCta={openDemo}
      />
    </div>
  );
}
