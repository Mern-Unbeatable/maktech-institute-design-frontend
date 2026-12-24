import { env } from "@/config/env";
import { ApiClient } from "@/lib/http/ApiClient";

import { InstructorApiRepository } from "./repositories/InstructorApiRepository";
import { InstructorMockRepository } from "./repositories/InstructorMockRepository";
import { InstructorService } from "./services/InstructorService";

/**
 * Fresh InstructorService factory.
 * Prefer this over a long-lived container binding when Turbopack HMR
 * may keep a stale InstructorService class without newly added methods.
 */
export function createInstructorService(
  apiClient?: ApiClient,
  useMock: boolean = env.USE_MOCK_DATA,
): InstructorService {
  const client = apiClient ?? new ApiClient(env.NEXT_PUBLIC_API_BASE_URL);
  const repository = useMock
    ? new InstructorMockRepository()
    : new InstructorApiRepository(client);

  return new InstructorService(repository);
}
