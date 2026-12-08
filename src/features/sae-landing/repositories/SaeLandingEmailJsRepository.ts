import type {
  SaeLandingPageDataDto,
  SaeRegistrationResponseDto,
  SaeRegistrationSubmissionDto,
} from "../types";
import type { ISaeLandingRepository } from "./ISaeLandingRepository";
import { SaeLandingMockRepository } from "./SaeLandingMockRepository";

const EMAILJS_SEND_URL = "https://api.emailjs.com/api/v1.0/email/send";

export interface EmailJsCredentials {
  serviceId: string;
  templateId: string;
  publicKey: string;
}

/**
 * Frontend-only registration: page copy comes from the mock repository,
 * submissions are sent from the browser through EmailJS' REST API. The EmailJS
 * template decides the recipient and layout; the keys below must match its variables.
 */
export class SaeLandingEmailJsRepository implements ISaeLandingRepository {
  private readonly contentRepository = new SaeLandingMockRepository();

  constructor(private readonly credentials: EmailJsCredentials) {}

  async getLandingPageData(locale?: string): Promise<SaeLandingPageDataDto> {
    return this.contentRepository.getLandingPageData(locale);
  }

  async submitRegistration(
    data: SaeRegistrationSubmissionDto,
  ): Promise<SaeRegistrationResponseDto> {
    const response = await fetch(EMAILJS_SEND_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        service_id: this.credentials.serviceId,
        template_id: this.credentials.templateId,
        user_id: this.credentials.publicKey,
        template_params: {
          full_name: data.fullName,
          phone_number: data.phoneNumber,
          department: data.department,
          track: data.track,
          goal: data.goal,
          source: data.source,
        },
      }),
    });

    if (!response.ok) {
      return { success: false, message: "Registration could not be sent." };
    }
    return { success: true, message: "Registration received." };
  }
}
