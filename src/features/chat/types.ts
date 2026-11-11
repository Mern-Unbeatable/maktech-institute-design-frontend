export interface ChatMessageDto {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  timestamp: string;
  isCurrentUser: boolean;
  status?: "sent" | "delivered" | "read";
  attachment?: {
    fileName: string;
    fileSize: string;
    fileType: string;
    url?: string;
  };
}

export interface ChatParticipantDto {
  id: string;
  name: string;
  role: string;
  avatarUrl?: string;
  isOnline: boolean;
  lastSeen?: string;
}

export interface ChatConversationDto {
  id: string;
  type: "direct" | "group";
  title: string;
  subtitle?: string;
  avatarUrl?: string;
  avatarColor?: string;
  avatarInitials?: string;
  isOnline?: boolean;
  category: string;
  unreadCount: number;
  lastMessage: {
    text: string;
    timestamp: string;
  };
  messages: ChatMessageDto[];
  membersCount?: number;
}

export type ChatCategory =
  | "Web Development"
  | "Digital Marketing"
  | "Graphic Design & UI/UX"
  | "SEO & Google Ads";

export type ChatTabType = "messages" | "groups";

