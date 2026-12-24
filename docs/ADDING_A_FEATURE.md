# Adding a New Feature Guide

This guide walks through creating a new domain feature adhering to the repository pattern, dependency injection, and zero-UI-change API switching.

---

## Step-by-Step Feature Implementation

### Step 1: Create the Feature Directory

```bash
mkdir -p src/features/<feature-name>/{components,services,repositories,mocks,types}
```

### Step 2: Define Domain Types & DTOs (`types/index.ts`)

```typescript
export interface CourseDto {
  id: string;
  slug: string;
  title: Record<string, string>; // localized
  description: Record<string, string>;
  durationHours: number;
  publishedAt: string;
}

export interface CourseListResponse {
  data: CourseDto[];
  total: number;
  page: number;
}
```

### Step 3: Define the Repository Interface (`repositories/ICourseRepository.ts`)

```typescript
export interface ICourseRepository {
  getAll(locale: string, page?: number, limit?: number): Promise<CourseListResponse>;
  getBySlug(slug: string, locale: string): Promise<CourseDto | null>;
}
```

### Step 4: Author Isolated Mock Data (`mocks/courseData.ts`)

```typescript
export const mockCourses: CourseDto[] = [
  {
    id: "course-1",
    slug: "full-stack-web-development",
    title: { en: "Full-Stack Web Development", bn: "ফুল-স্ট্যাক ওয়েব ডেভেলপমেন্ট" },
    description: { en: "Comprehensive bootcamp", bn: "সম্পূর্ণ বুটক্যাম্প" },
    durationHours: 120,
    publishedAt: "2026-01-15T00:00:00Z",
  },
];
```

### Step 5: Implement `MockRepository` (`repositories/CourseMockRepository.ts`)

```typescript
import { ICourseRepository } from "./ICourseRepository";
import { mockCourses } from "../mocks/courseData";

export class CourseMockRepository implements ICourseRepository {
  public async getAll(locale: string): Promise<CourseListResponse> {
    // Simulate real network latency
    await new Promise((resolve) => setTimeout(resolve, 80));
    return { data: mockCourses, total: mockCourses.length, page: 1 };
  }

  public async getBySlug(slug: string): Promise<CourseDto | null> {
    const item = mockCourses.find((c) => c.slug === slug);
    return item ?? null;
  }
}
```

### Step 6: Implement `ApiRepository` (`repositories/CourseApiRepository.ts`)

```typescript
import { ApiClient } from "@/lib/http/ApiClient";
import { ICourseRepository } from "./ICourseRepository";

export class CourseApiRepository implements ICourseRepository {
  constructor(private readonly client: ApiClient) {}

  public async getAll(locale: string): Promise<CourseListResponse> {
    return this.client.get<CourseListResponse>("/courses", {
      params: { locale },
      next: { revalidate: 3600, tags: ["courses"] },
    });
  }

  public async getBySlug(slug: string, locale: string): Promise<CourseDto | null> {
    return this.client.get<CourseDto>(`/courses/${slug}`, {
      params: { locale },
      next: { revalidate: 3600, tags: [`course-${slug}`] },
    });
  }
}
```

### Step 7: Implement the Service Class (`services/CourseService.ts`)

```typescript
import { ICourseRepository } from "../repositories/ICourseRepository";

export class CourseService {
  constructor(private readonly repository: ICourseRepository) {}

  public async getCourseCatalog(locale: string) {
    return this.repository.getAll(locale);
  }

  public async getCourseBySlug(slug: string, locale: string) {
    return this.repository.getBySlug(slug, locale);
  }
}
```

### Step 8: Register in Container (`src/lib/container.ts`)

```typescript
import { CourseMockRepository } from "@/features/courses/repositories/CourseMockRepository";
import { CourseApiRepository } from "@/features/courses/repositories/CourseApiRepository";
import { CourseService } from "@/features/courses/services/CourseService";

public getCourseService(): CourseService {
  return this.resolve("CourseService", () => {
    const isMock = this.shouldMockFeature(env.NEXT_PUBLIC_USE_MOCK_PRODUCT);
    const repo = isMock
      ? new CourseMockRepository()
      : new CourseApiRepository(this.apiClient);
    return new CourseService(repo);
  });
}
```

### Step 9: Export Public API (`src/features/<feature>/index.ts`)

```typescript
export * from "./types";
export * from "./services/CourseService";
export * from "./repositories/ICourseRepository";
```

### Step 10: Consume in Server Component Page

```typescript
import { container } from "@/lib/container";

export default async function CoursesPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const courseService = container.getCourseService();
  const catalog = await courseService.getCourseCatalog(locale);

  return (
    <main>
      <h1>Courses</h1>
      <ul>
        {catalog.data.map((c) => (
          <li key={c.id}>{c.title[locale] ?? c.title.en}</li>
        ))}
      </ul>
    </main>
  );
}
```
