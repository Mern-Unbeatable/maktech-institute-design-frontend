import { ApiClient } from "@/lib/http/ApiClient";

import {
  InstructorApplicationSubmissionDto,
  InstructorPageDataDto,
  InstructorStudentsPageDataDto,
  InstructorSubmissionResponseDto,
} from "../types";
import { IInstructorRepository } from "./IInstructorRepository";

export class InstructorApiRepository implements IInstructorRepository {
  constructor(private readonly client: ApiClient) {}

  async getInstructorPageData(locale?: string): Promise<InstructorPageDataDto> {
    return this.client.get<InstructorPageDataDto>(
      `/api/instructor?locale=${locale || "en"}`,
    );
  }

  async submitApplication(
    data: InstructorApplicationSubmissionDto,
  ): Promise<InstructorSubmissionResponseDto> {
    return this.client.post<InstructorSubmissionResponseDto>(
      "/api/instructor/apply",
      data,
    );
  }

  async getInstructorStudentsData(locale?: string): Promise<InstructorStudentsPageDataDto> {
    return this.client.get<InstructorStudentsPageDataDto>(
      `/api/instructor/students?locale=${locale || "en"}`,
    );
  }
}

