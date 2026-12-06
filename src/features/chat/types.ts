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
  /** Short group purpose / house rules shown in settings. */
  rules?: string;
  /** Invite-only groups are hidden from the public join directory. */
  isPrivate?: boolean;
  /** Contact IDs currently in the group (excluding the current user). */
  memberIds?: string[];
  /** True when the current user created/owns the group and can manage members/privacy. */
  isOwnedByCurrentUser?: boolean;
}

export type ChatCategory =
  | "Web Development"
  | "Digital Marketing"
  | "Graphic Design & UI/UX"
  | "SEO & Google Ads";

export type ChatTabType = "messages" | "groups";

export interface ChatDirectoryContactDto {
  id: string;
  name: string;
  role: string;
  initials: string;
  avatarColor: string;
  isOnline: boolean;
  category: ChatCategory;
}

export interface ChatDirectoryGroupDto {
  id: string;
  name: string;
  description: string;
  initials: string;
  avatarColor: string;
  membersCount: number;
  category: ChatCategory;
}

