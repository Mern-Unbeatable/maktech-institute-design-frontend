import { ApiClient } from "@/lib/http/ApiClient";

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

  async getInstructorClassesData(locale?: string): Promise<InstructorClassesPageDataDto> {
    return this.client.get<InstructorClassesPageDataDto>(
      `/api/instructor/classes?locale=${locale || "en"}`,
    );
  }

  async getInstructorExamsData(locale?: string): Promise<InstructorExamsPageDataDto> {
    return this.client.get<InstructorExamsPageDataDto>(
      `/api/instructor/exams?locale=${locale || "en"}`,
    );
  }

  async getInstructorResourcesData(locale?: string): Promise<InstructorResourcesPageDataDto> {
    return this.client.get<InstructorResourcesPageDataDto>(
      `/api/instructor/resources?locale=${locale || "en"}`,
    );
  }

  async getInstructorCommunityData(locale?: string): Promise<InstructorCommunityPageDataDto> {
    return this.client.get<InstructorCommunityPageDataDto>(
      `/api/instructor/community?locale=${locale || "en"}`,
    );
  }

  async getInstructorAffiliateData(locale?: string): Promise<InstructorAffiliatePageDataDto> {
    return this.client.get<InstructorAffiliatePageDataDto>(
      `/api/instructor/affiliate?locale=${locale || "en"}`,
    );
  }

  async getInstructorEarningsData(locale?: string): Promise<InstructorEarningsPageDataDto> {
    return this.client.get<InstructorEarningsPageDataDto>(
      `/api/instructor/earnings?locale=${locale || "en"}`,
    );
  }
}

