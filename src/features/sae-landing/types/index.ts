export type SaeDepartment = "Electrical" | "Electronics";
export type SaeCircularCategory = "ALL" | "SAE" | "AE" | "LEC";
export type SaeRegistrationMode = "admission" | "demo";
export type SaeRegistrationGoal = "Direct Admission" | "Free Demo Class";

/** Inline text run — lets copy contain bold / accent / link fragments without raw HTML. */
export interface SaeRichSegmentDto {
  text: string;
  tone?: "strong" | "accent" | "link";
  href?: string;
}

export type SaeRichTextDto = SaeRichSegmentDto[];

export interface SaeNavLinkDto {
  label: string;
  href: string;
}

export interface SaeDepartmentOptionDto {
  value: SaeDepartment;
  label: string;
  batchLabel: string;
}

export interface SaeUrgencyBarDto {
  badge: string;
  countdownLabel: string;
  seeCircularsLabel: string;
  confirmSeatLabel: string;
}

export interface SaeHeaderDto {
  brandPrefix: string;
  brandHighlight: string;
  tagline: string;
  navLinks: SaeNavLinkDto[];
  demoLabel: string;
  admissionLabel: string;
}

export interface SaeCountdownCopyDto {
  title: string;
  chip: string;
  dayLabel: string;
  hourLabel: string;
  minLabel: string;
  secLabel: string;
}

export interface SaeHeroDto {
  statusBadge: string;
  statusText: SaeRichTextDto;
  titleBefore: string;
  titleHighlight: string;
  titleAfter: string;
  description: SaeRichTextDto;
  countdown: SaeCountdownCopyDto;
  primaryCta: string;
  secondaryCta: string;
  trustItems: string[];
  patternLabel: string;
  patternItems: string[];
}

/** Gate form shown before the finder syllabus PDF download. */
export interface SaeFinderLeadModalDto {
  title: string;
  description: string;
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  submitLabel: string;
  closeLabel: string;
  nameRequired: string;
  phoneRequired: string;
  /** Shown when the phone value is not a valid BD mobile number. */
  phoneInvalid: string;
  /** Shown when EmailJS/API registration submit fails. */
  submitError: string;
}

export interface SaeFinderDto {
  eyebrow: string;
  title: string;
  badge: string;
  trackLabel: string;
  trackName: string;
  trackBadge: string;
  departmentLabel: string;
  recommendedLabel: string;
  cta: string;
  /** Public URL for the syllabus / admission details PDF download. */
  syllabusPdfHref: string;
  /** Suggested filename for the downloaded PDF. */
  syllabusPdfFileName: string;
  /** Name + phone gate before PDF download. */
  leadModal: SaeFinderLeadModalDto;
  footnote: SaeRichTextDto;
}

export interface SaeCircularTabDto {
  key: SaeCircularCategory;
  label: string;
  count: number;
}

export interface SaeCircularDto {
  id: string;
  org: string;
  category: Exclude<SaeCircularCategory, "ALL">;
  badge: string;
  totalPosts: string;
  departments: string;
  deadline: string;
  saeOpen: boolean;
}

export interface SaeCircularBoardDto {
  eyebrow: string;
  title: string;
  description: SaeRichTextDto;
  tabs: SaeCircularTabDto[];
  postsLabel: string;
  openLabel: string;
  openCta: string;
  infoLabel: string;
  infoCta: string;
  circulars: SaeCircularDto[];
}

export interface SaePainPointDto {
  number: string;
  title: string;
  description: string;
}

export interface SaePainPointsDto {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: SaePainPointDto[];
  calloutEyebrow: string;
  calloutTitle: string;
  calloutCta: string;
}

export interface SaeSystemStepDto {
  number: string;
  title: string;
  description: string;
  points: string[];
  badge?: string;
}

export interface SaeSystemDto {
  eyebrow: string;
  title: string;
  subtitle: string;
  steps: SaeSystemStepDto[];
}

export interface SaeCurriculumDepartmentDto {
  title: string;
  subtitle: string;
  modules: string[];
  highlights: string[];
}

export interface SaeCurriculumDto {
  eyebrow: string;
  title: string;
  tabs: { key: "electrical" | "electronics"; label: string }[];
  departments: Record<"electrical" | "electronics", SaeCurriculumDepartmentDto>;
  enrollBadge: string;
  enrollTitle: string;
  enrollDescription: string;
  primaryCta: string;
  secondaryCta: string;
}

export interface SaeMentorDto {
  code: string;
  title: string;
  role: string;
  description: string;
}

export interface SaeTestimonialDto {
  badge: string;
  quote: string;
  author: string;
  authorRole: string;
}

export interface SaeMentorsDto {
  eyebrow: string;
  title: string;
  subtitle: string;
  mentors: SaeMentorDto[];
  testimonials: SaeTestimonialDto[];
}

export interface SaeFaqItemDto {
  question: string;
  answer: SaeRichTextDto;
}

export interface SaeFaqDto {
  guaranteeTitle: string;
  guaranteeDescription: SaeRichTextDto;
  title: string;
  subtitle: string;
  items: SaeFaqItemDto[];
}

export interface SaeRegistrationFormDto {
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  trackLabel: string;
  trackValue: string;
  departmentLabel: string;
  goalLabel?: string;
  goals?: { value: SaeRegistrationGoal; label: string }[];
  submit: string;
  successTitle: string;
  successDescription: string;
}

export interface SaeAdmissionDto {
  badge: string;
  titleBefore: string;
  titleHighlight: string;
  titleAfter: string;
  description: string;
  phoneLabel: string;
  phone: string;
  supportLabel: string;
  supportHours: string;
  formTitle: string;
  formSubtitle: string;
  form: SaeRegistrationFormDto;
}

export interface SaeFooterDto {
  copyrightBrand: string;
  copyrightSuffix: string;
  reference: string;
}

export interface SaeModalModeDto {
  badge: string;
  title: string;
  subtitle: string;
}

export interface SaeModalDto {
  brandLabel: string;
  modes: Record<SaeRegistrationMode, SaeModalModeDto>;
  form: SaeRegistrationFormDto;
}

export interface SaePopupDto {
  badge: string;
  titleBefore: string;
  titleAfter: string;
  description: SaeRichTextDto;
  dayLabel: string;
  hourLabel: string;
  minLabel: string;
  secLabel: string;
  points: string[];
  primaryCta: string;
  secondaryCta: string;
}

export interface SaeLandingPageDataDto {
  /** ISO timestamp of the batch start used by every countdown */
  batchStartAt: string;
  departments: SaeDepartmentOptionDto[];
  urgencyBar: SaeUrgencyBarDto;
  header: SaeHeaderDto;
  hero: SaeHeroDto;
  finder: SaeFinderDto;
  board: SaeCircularBoardDto;
  painPoints: SaePainPointsDto;
  system: SaeSystemDto;
  curriculum: SaeCurriculumDto;
  mentors: SaeMentorsDto;
  faq: SaeFaqDto;
  admission: SaeAdmissionDto;
  footer: SaeFooterDto;
  modal: SaeModalDto;
  popup: SaePopupDto;
}

export interface SaeRegistrationSubmissionDto {
  fullName: string;
  phoneNumber: string;
  department: SaeDepartment;
  track: string;
  goal: SaeRegistrationGoal;
  source: "inline" | SaeRegistrationMode | "syllabus";
}

export interface SaeRegistrationResponseDto {
  success: boolean;
  message: string;
}
