import { STUDENT_COMMUNITY_POSTS } from "@/features/student/mocks/studentCommunityMockData";
import { MOCK_STUDENT_RESOURCES } from "@/features/student/mocks/studentResourcesMockData";

import { INSTRUCTOR_AFFILIATE_MOCK_DATA } from "../mocks/instructorAffiliateMockData";
import { INSTRUCTOR_CLASSES_MOCK_DATA } from "../mocks/instructorClassesMockData";
import {
  mockInstructorDataBn,
  mockInstructorDataEn,
} from "../mocks/instructorData";
import { INSTRUCTOR_EARNINGS_MOCK_DATA } from "../mocks/instructorEarningsMockData";
import { INSTRUCTOR_EXAMS_MOCK_DATA } from "../mocks/instructorExamsMockData";
import { INSTRUCTOR_STUDENTS_MOCK_DATA } from "../mocks/instructorStudentsMockData";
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

  async getInstructorStudentsData(_locale?: string): Promise<InstructorStudentsPageDataDto> {
    return INSTRUCTOR_STUDENTS_MOCK_DATA;
  }

  async getInstructorClassesData(_locale?: string): Promise<InstructorClassesPageDataDto> {
    return INSTRUCTOR_CLASSES_MOCK_DATA;
  }

  async getInstructorExamsData(_locale?: string): Promise<InstructorExamsPageDataDto> {
    return INSTRUCTOR_EXAMS_MOCK_DATA;
  }

  async getInstructorResourcesData(_locale?: string): Promise<InstructorResourcesPageDataDto> {
    return {
      resources: MOCK_STUDENT_RESOURCES,
    };
  }

  async getInstructorCommunityData(_locale?: string): Promise<InstructorCommunityPageDataDto> {
    return {
      posts: STUDENT_COMMUNITY_POSTS,
    };
  }

  async getInstructorAffiliateData(_locale?: string): Promise<InstructorAffiliatePageDataDto> {
    return INSTRUCTOR_AFFILIATE_MOCK_DATA;
  }

  async getInstructorEarningsData(_locale?: string): Promise<InstructorEarningsPageDataDto> {
    return INSTRUCTOR_EARNINGS_MOCK_DATA;
  }
}

