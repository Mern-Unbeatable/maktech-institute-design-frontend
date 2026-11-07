import { IInstructorRepository } from "../repositories/IInstructorRepository";
import {
  InstructorApplicationSubmissionDto,
  InstructorPageDataDto,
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
}

