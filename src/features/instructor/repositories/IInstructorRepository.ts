import {
  InstructorApplicationSubmissionDto,
  InstructorClassesPageDataDto,
  InstructorExamsPageDataDto,
  InstructorPageDataDto,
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
}

