import { IInstructorRepository } from "../repositories/IInstructorRepository";
import {
  InstructorAffiliatePageDataDto,
  InstructorApplicationSubmissionDto,
  InstructorClassesPageDataDto,
  InstructorCommunityPageDataDto,
  InstructorEarningsPageDataDto,
  InstructorExamsPageDataDto,
  InstructorPageDataDto,
  InstructorResourcesPageDataDto,
  InstructorStudentsPageDataDto,
  InstructorSubmissionResponseDto,
} from "../types";

export class InstructorService {
  constructor(private readonly repository: IInstructorRepository) {}

  async getInstructorPageData(locale?: string): Promise<InstructorPageDataDto> {
    return this.repository.getInstructorPageData(locale);
  }

  async submitApplication(
    data: InstructorApplicationSubmissionDto,
  ): Promise<InstructorSubmissionResponseDto> {
    return this.repository.submitApplication(data);
  }

  async getInstructorStudentsData(locale?: string): Promise<InstructorStudentsPageDataDto> {
    return this.repository.getInstructorStudentsData(locale);
  }

  async getInstructorClassesData(locale?: string): Promise<InstructorClassesPageDataDto> {
    return this.repository.getInstructorClassesData(locale);
  }

  async getInstructorExamsData(locale?: string): Promise<InstructorExamsPageDataDto> {
    return this.repository.getInstructorExamsData(locale);
  }

  async getInstructorResourcesData(locale?: string): Promise<InstructorResourcesPageDataDto> {
    return this.repository.getInstructorResourcesData(locale);
  }

  async getInstructorCommunityData(locale?: string): Promise<InstructorCommunityPageDataDto> {
    return this.repository.getInstructorCommunityData(locale);
  }

  async getInstructorAffiliateData(locale?: string): Promise<InstructorAffiliatePageDataDto> {
    return this.repository.getInstructorAffiliateData(locale);
  }

  async getInstructorEarningsData(locale?: string): Promise<InstructorEarningsPageDataDto> {
    return this.repository.getInstructorEarningsData(locale);
  }
}

