import {
  mockInstructorDataBn,
  mockInstructorDataEn,
} from "../mocks/instructorData";
import {
  InstructorApplicationSubmissionDto,
  InstructorPageDataDto,
  InstructorSubmissionResponseDto,
} from "../types";
import { IInstructorRepository } from "./IInstructorRepository";

export class InstructorMockRepository implements IInstructorRepository {
  async getInstructorPageData(locale?: string): Promise<InstructorPageDataDto> {
    if (locale === "bn") {
      return mockInstructorDataBn;
    }
    return mockInstructorDataEn;
  }

  async submitApplication(
    _data: InstructorApplicationSubmissionDto,
  ): Promise<InstructorSubmissionResponseDto> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    return {
      success: true,
      message:
        "Thank you for submitting your instructor application! Our academic review board will examine your credentials and reach out soon.",
    };
  }
}

