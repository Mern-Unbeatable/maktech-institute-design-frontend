import {
  InstructorApplicationSubmissionDto,
  InstructorClassesPageDataDto,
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
}

