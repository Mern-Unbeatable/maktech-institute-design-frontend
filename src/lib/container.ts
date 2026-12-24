import { env } from "@/config/env";
import { AboutApiRepository } from "@/features/about/repositories/AboutApiRepository";
import { AboutMockRepository } from "@/features/about/repositories/AboutMockRepository";
import { AboutService } from "@/features/about/services/AboutService";
import { AffiliateApiRepository } from "@/features/affiliate/repositories/AffiliateApiRepository";
import { AffiliateMockRepository } from "@/features/affiliate/repositories/AffiliateMockRepository";
import { AffiliateService } from "@/features/affiliate/services/AffiliateService";
import { AuthApiRepository } from "@/features/auth/repositories/AuthApiRepository";
import { AuthMockRepository } from "@/features/auth/repositories/AuthMockRepository";
import { AuthService } from "@/features/auth/services/AuthService";
import { CartApiRepository } from "@/features/cart/repositories/CartApiRepository";
import { CartMockRepository } from "@/features/cart/repositories/CartMockRepository";
import { CartService } from "@/features/cart/services/CartService";
import { CertificateApiRepository } from "@/features/certificate/repositories/CertificateApiRepository";
import { CertificateMockRepository } from "@/features/certificate/repositories/CertificateMockRepository";
import { CertificateService } from "@/features/certificate/services/CertificateService";
import { CheckoutApiRepository } from "@/features/checkout/repositories/CheckoutApiRepository";
import { CheckoutMockRepository } from "@/features/checkout/repositories/CheckoutMockRepository";
import { CheckoutService } from "@/features/checkout/services/CheckoutService";
import { CourseApiRepository } from "@/features/courses/repositories/CourseApiRepository";
import { CourseMockRepository } from "@/features/courses/repositories/CourseMockRepository";
import { CourseService } from "@/features/courses/services/CourseService";
import { FaqApiRepository } from "@/features/help/repositories/FaqApiRepository";
import { FaqMockRepository } from "@/features/help/repositories/FaqMockRepository";
import { HelpService } from "@/features/help/services/HelpService";
import { createInstructorService } from "@/features/instructor/createInstructorService";
import type { InstructorService } from "@/features/instructor/services/InstructorService";
import { PrivacyApiRepository } from "@/features/privacy/repositories/PrivacyApiRepository";
import { PrivacyMockRepository } from "@/features/privacy/repositories/PrivacyMockRepository";
import { PrivacyService } from "@/features/privacy/services/PrivacyService";
import { ProductApiRepository } from "@/features/products/repositories/ProductApiRepository";
import { ProductMockRepository } from "@/features/products/repositories/ProductMockRepository";
import { ProductService } from "@/features/products/services/ProductService";
import { SaeLandingApiRepository } from "@/features/sae-landing/repositories/SaeLandingApiRepository";
import { SaeLandingEmailJsRepository } from "@/features/sae-landing/repositories/SaeLandingEmailJsRepository";
import { SaeLandingMockRepository } from "@/features/sae-landing/repositories/SaeLandingMockRepository";
import { SaeLandingService } from "@/features/sae-landing/services/SaeLandingService";
import { SubProcessorsApiRepository } from "@/features/sub-processors/repositories/SubProcessorsApiRepository";
import { SubProcessorsMockRepository } from "@/features/sub-processors/repositories/SubProcessorsMockRepository";
import { SubProcessorsService } from "@/features/sub-processors/services/SubProcessorsService";
import { TermsApiRepository } from "@/features/terms/repositories/TermsApiRepository";
import { TermsMockRepository } from "@/features/terms/repositories/TermsMockRepository";
import { TermsService } from "@/features/terms/services/TermsService";
import { ApiClient } from "@/lib/http/ApiClient";

export class Container {
  private static instance: Container;
  private readonly apiClient: ApiClient;
  private readonly singletons = new Map<string, unknown>();

  private constructor() {
    this.apiClient = new ApiClient(env.NEXT_PUBLIC_API_BASE_URL);
  }

  public static getInstance(): Container {
    if (process.env.NODE_ENV === "development") {
      return new Container();
    }
    if (!Container.instance) {
      Container.instance = new Container();
    }
    return Container.instance;
  }

  public getApiClient(): ApiClient {
    return this.apiClient;
  }

  public resolve<T>(token: string, factory: () => T): T {
    if (process.env.NODE_ENV === "development") {
      return factory();
    }
    if (!this.singletons.has(token)) {
      this.singletons.set(token, factory());
    }
    return this.singletons.get(token) as T;
  }

  public shouldMockFeature(featureFlag?: boolean): boolean {
    if (featureFlag !== undefined) {
      return featureFlag;
    }
    return env.USE_MOCK_DATA;
  }

  public getProductService(): ProductService {
    return this.resolve("ProductService", () => {
      const isMock = this.shouldMockFeature(env.NEXT_PUBLIC_USE_MOCK_PRODUCT);
      const repository = isMock
        ? new ProductMockRepository()
        : new ProductApiRepository(this.apiClient);
      return new ProductService(repository);
    });
  }

  public getCourseService(): CourseService {
    return this.resolve("CourseService", () => {
      const isMock = this.shouldMockFeature(env.NEXT_PUBLIC_USE_MOCK_COURSE);
      const repository = isMock
        ? new CourseMockRepository()
        : new CourseApiRepository(this.apiClient);
      return new CourseService(repository);
    });
  }

  public getCartService(): CartService {
    return this.resolve("CartService", () => {
      const isMock = this.shouldMockFeature(env.USE_MOCK_DATA);
      const repository = isMock
        ? new CartMockRepository()
        : new CartApiRepository(this.apiClient);
      return new CartService(repository);
    });
  }
  public getCheckoutService(): CheckoutService {
    return this.resolve("CheckoutService", () => {
      const isMock = this.shouldMockFeature(env.USE_MOCK_DATA);
      const repository = isMock
        ? new CheckoutMockRepository()
        : new CheckoutApiRepository(this.apiClient);
      return new CheckoutService(repository);
    });
  }

  public getHelpService(): HelpService {
    return this.resolve("HelpService", () => {
      const isMock = this.shouldMockFeature(env.USE_MOCK_DATA);
      const repository = isMock
        ? new FaqMockRepository()
        : new FaqApiRepository(this.apiClient);
      return new HelpService(repository);
    });
  }

  public getTermsService(): TermsService {
    return this.resolve("TermsService", () => {
      const isMock = this.shouldMockFeature(env.USE_MOCK_DATA);
      const repository = isMock
        ? new TermsMockRepository()
        : new TermsApiRepository(this.apiClient);
      return new TermsService(repository);
    });
  }

  public getPrivacyService(): PrivacyService {
    return this.resolve("PrivacyService", () => {
      const isMock = this.shouldMockFeature(env.USE_MOCK_DATA);
      const repository = isMock
        ? new PrivacyMockRepository()
        : new PrivacyApiRepository(this.apiClient);
      return new PrivacyService(repository);
    });
  }

  public getSubProcessorsService(): SubProcessorsService {
    return this.resolve("SubProcessorsService", () => {
      const isMock = this.shouldMockFeature(env.USE_MOCK_DATA);
      const repository = isMock
        ? new SubProcessorsMockRepository()
        : new SubProcessorsApiRepository(this.apiClient);
      return new SubProcessorsService(repository);
    });
  }

  public getAffiliateService(): AffiliateService {
    return this.resolve("AffiliateService", () => {
      const isMock = this.shouldMockFeature(env.USE_MOCK_DATA);
      const repository = isMock
        ? new AffiliateMockRepository()
        : new AffiliateApiRepository(this.apiClient);
      return new AffiliateService(repository);
    });
  }

  public getInstructorService(): InstructorService {
    return this.resolve("InstructorService", () =>
      createInstructorService(
        this.apiClient,
        this.shouldMockFeature(env.USE_MOCK_DATA),
      ),
    );
  }

  public getCertificateService(): CertificateService {
    return this.resolve("CertificateService", () => {
      const isMock = this.shouldMockFeature(env.USE_MOCK_DATA);
      const repository = isMock
        ? new CertificateMockRepository()
        : new CertificateApiRepository(this.apiClient);
      return new CertificateService(repository);
    });
  }

  public getAboutService(): AboutService {
    return this.resolve("AboutService", () => {
      const isMock = this.shouldMockFeature(env.USE_MOCK_DATA);
      const repository = isMock
        ? new AboutMockRepository()
        : new AboutApiRepository(this.apiClient);
      return new AboutService(repository);
    });
  }

  public getSaeLandingService(): SaeLandingService {
    return this.resolve("SaeLandingService", () => {
      const isMock = this.shouldMockFeature(env.USE_MOCK_DATA);
      const {
        NEXT_PUBLIC_EMAILJS_SERVICE_ID: serviceId,
        NEXT_PUBLIC_EMAILJS_TEMPLATE_ID: templateId,
        NEXT_PUBLIC_EMAILJS_PUBLIC_KEY: publicKey,
      } = env;
      const repository =
        serviceId && templateId && publicKey
          ? new SaeLandingEmailJsRepository({ serviceId, templateId, publicKey })
          : isMock
          ? new SaeLandingMockRepository()
          : new SaeLandingApiRepository(this.apiClient);
      return new SaeLandingService(repository);
    });
  }

  public getAuthService(): AuthService {
    return this.resolve("AuthService", () => {
      const isMock = this.shouldMockFeature(env.USE_MOCK_DATA);
      const repository = isMock
        ? new AuthMockRepository()
        : new AuthApiRepository(this.apiClient);
      return new AuthService(repository);
    });
  }
}

export const container = Container.getInstance();

export function getAuthService(): AuthService {
  return Container.getInstance().getAuthService();
}

export function getProductService(): ProductService {
  return Container.getInstance().getProductService();
}

export function getCourseService(): CourseService {
  return Container.getInstance().getCourseService();
}

export function getCartService(): CartService {
  return Container.getInstance().getCartService();
}

export function getCheckoutService(): CheckoutService {
  return Container.getInstance().getCheckoutService();
}

export function getHelpService(): HelpService {
  return Container.getInstance().getHelpService();
}

export function getTermsService(): TermsService {
  return Container.getInstance().getTermsService();
}

export function getPrivacyService(): PrivacyService {
  return Container.getInstance().getPrivacyService();
}

export function getSubProcessorsService(): SubProcessorsService {
  return Container.getInstance().getSubProcessorsService();
}

export function getAffiliateService(): AffiliateService {
  return Container.getInstance().getAffiliateService();
}

export function getInstructorService(): InstructorService {
  return Container.getInstance().getInstructorService();
}

export function getCertificateService(): CertificateService {
  return Container.getInstance().getCertificateService();
}

export function getAboutService(): AboutService {
  return Container.getInstance().getAboutService();
}

export function getSaeLandingService(): SaeLandingService {
  return Container.getInstance().getSaeLandingService();
}
