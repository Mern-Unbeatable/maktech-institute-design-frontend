import {
  InstructorApplicationSubmissionDto,
  InstructorPageDataDto,
  InstructorSubmissionResponseDto,
} from "../types";

export interface IInstructorRepository {
  getInstructorPageData(locale?: string): Promise<InstructorPageDataDto>;
  submitApplication(
    data: InstructorApplicationSubmissionDto,
  ): Promise<InstructorSubmissionResponseDto>;
}

