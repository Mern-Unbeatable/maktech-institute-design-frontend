export interface AiMessageDto {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
  status?: "sending" | "complete";
}

export interface AiConversationDto {
  id: string;
  title: string;
  titleBn?: string;
  updatedAt: string;
  preview: string;
  messages: AiMessageDto[];
}

export interface AiPromptSuggestionDto {
  id: string;
  prompt: string;
  promptEn?: string;
  category: "progress" | "liveClass" | "pendingModules" | "testResult" | "certificates" | "upcomingExams";
}

