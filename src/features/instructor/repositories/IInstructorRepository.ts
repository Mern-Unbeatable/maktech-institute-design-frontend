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

export interface IInstructorRepository {
  getInstructorPageData(locale?: string): Promise<InstructorPageDataDto>;
  submitApplication(
    data: InstructorApplicationSubmissionDto,
  ): Promise<InstructorSubmissionResponseDto>;
  getInstructorStudentsData(locale?: string): Promise<InstructorStudentsPageDataDto>;
  getInstructorClassesData(locale?: string): Promise<InstructorClassesPageDataDto>;
  getInstructorExamsData(locale?: string): Promise<InstructorExamsPageDataDto>;
  getInstructorResourcesData(locale?: string): Promise<InstructorResourcesPageDataDto>;
  getInstructorCommunityData(locale?: string): Promise<InstructorCommunityPageDataDto>;
  getInstructorAffiliateData(locale?: string): Promise<InstructorAffiliatePageDataDto>;
  getInstructorEarningsData(locale?: string): Promise<InstructorEarningsPageDataDto>;
}

