"use client";

import {
  ArrowLeft,
  ChevronDown,
  MessageSquare,
  Paperclip,
  Plus,
  Search,
  Send,
  Users,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  CHAT_CATEGORIES,
  MOCK_DIRECT_CONVERSATIONS,
  MOCK_GROUP_CONVERSATIONS,
} from "@/features/chat/mocks/chatMockData";
import type {
  ChatCategory,
  ChatConversationDto,
  ChatMessageDto,
  ChatTabType,
} from "@/features/chat/types";
import { cn } from "@/lib/utils/cn";

export interface ChatInterfaceProps {
  className?: string;
  initialCategory?: ChatCategory;
  currentUser?: {
    id: string;
    name: string;
    initials?: string;
    avatarUrl?: string;
  };
  onSendMessage?: (conversationId: string, text: string) => void;
}

const FALLBACK_CHAT_STRINGS: Record<string, string> = {
  title: "Messages & Discussions",
  subtitle: "Connect directly with instructors, mentors, and batch peers.",
  searchPlaceholder: "Search people or groups",
  messagesTab: "Messages",
  groupsTab: "Groups",
  inputPlaceholder: "Write a message...",
  send: "Send",
  attach: "Attach file",
  backToChats: "Back to Chats",
  online: "Online",
  offline: "Offline",
  newChat: "New conversation",
  emptyMessages: "No messages yet. Send a message to start the conversation!",
  noChatsFound: "No conversations found matching your search.",
  members: "{count} members",
  delivered: "Delivered",
  read: "Read",
};

export function ChatInterface({
  className,
  initialCategory = "Web Development",
  currentUser = {
    id: "current-user",
    name: "Sophie",
    initials: "SO",
  },
  onSendMessage,
}: ChatInterfaceProps) {
  // Safe translation resolver that gracefully falls back if namespace is absent during hot-reload
  const tRoot = useTranslations();
  const t = (key: string, values?: Record<string, string | number>): string => {
    try {
      if (tRoot.has(`chat.${key}`)) {
        return tRoot(`chat.${key}`, values);
      }
      if (tRoot.has(`studentLearning.chat.${key}`)) {
        return tRoot(`studentLearning.chat.${key}`, values);
      }
    } catch {
      // Fall through to fallback
    }

    let fallback = FALLBACK_CHAT_STRINGS[key] ?? key;
    if (values) {
      Object.entries(values).forEach(([k, v]) => {
        fallback = fallback.replace(`{${k}}`, String(v));
      });
    }
    return fallback;
  };

  // State
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [activeTab, setActiveTab] = useState<ChatTabType>("messages");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [directConversations, setDirectConversations] = useState<ChatConversationDto[]>(
    MOCK_DIRECT_CONVERSATIONS,
  );
  const [groupConversations, setGroupConversations] = useState<ChatConversationDto[]>(
    MOCK_GROUP_CONVERSATIONS,
  );

  const [activeConversationId, setActiveConversationId] = useState<string>(
    MOCK_DIRECT_CONVERSATIONS[0]?.id ?? "",
  );
  const [activeMobileView, setActiveMobileView] = useState<"list" | "chat">("list");

  // Input state
  const [messageText, setMessageText] = useState<string>("");
  const [attachedFile, setAttachedFile] = useState<File | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textInputRef = useRef<HTMLInputElement>(null);

  // Active conversation list based on tab
  const currentList = activeTab === "messages" ? directConversations : groupConversations;

  // Filtered list based on search and category
  const filteredConversations = useMemo(() => {
    return currentList.filter((conv) => {
      const matchesCategory =
        !selectedCategory ||
        conv.category.toLowerCase() === selectedCategory.toLowerCase();

      const q = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !q ||
        conv.title.toLowerCase().includes(q) ||
        (conv.subtitle?.toLowerCase().includes(q) ?? false) ||
        conv.lastMessage.text.toLowerCase().includes(q);

      return matchesCategory && matchesSearch;
    });
  }, [currentList, selectedCategory, searchQuery]);

  // Active conversation object
  const activeConversation = useMemo(() => {
    const all = [...directConversations, ...groupConversations];
    return all.find((c) => c.id === activeConversationId) || directConversations[0];
  }, [directConversations, groupConversations, activeConversationId]);

  // Scroll to bottom when conversation messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConversation?.messages]);

  const handleSelectConversation = (id: string) => {
    setActiveConversationId(id);
    setActiveMobileView("chat");

    // Mark as read in state
    if (activeTab === "messages") {
      setDirectConversations((prev) =>
        prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c)),
      );
    } else {
      setGroupConversations((prev) =>
        prev.map((c) => (c.id === id ? { ...c, unreadCount: 0 } : c)),
      );
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAttachedFile(file);
    }
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = messageText.trim();
    if (!trimmed && !attachedFile) return;

    if (!activeConversation) return;

    const now = new Date();
    const hours = now.getHours().toString().padStart(2, "0");
    const minutes = now.getMinutes().toString().padStart(2, "0");
    const timestampStr = `${hours}:${minutes}`;

    const newMsg: ChatMessageDto = {
      id: `msg-${Date.now()}`,
      senderId: currentUser.id,
      senderName: currentUser.name,
      content: trimmed || (attachedFile ? attachedFile.name : ""),
      timestamp: timestampStr,
      isCurrentUser: true,
      status: "delivered",
      attachment: attachedFile
        ? {
            fileName: attachedFile.name,
            fileSize:
              attachedFile.size > 1024 * 1024
                ? `${(attachedFile.size / (1024 * 1024)).toFixed(1)} MB`
                : `${(attachedFile.size / 1024).toFixed(0)} KB`,
            fileType: attachedFile.name.split(".").pop()?.toUpperCase() || "FILE",
            url: URL.createObjectURL(attachedFile),
          }
        : undefined,
    };

    const updateList = (prev: ChatConversationDto[]) =>
      prev.map((c) => {
        if (c.id === activeConversation.id) {
          return {
            ...c,
            lastMessage: {
              text: newMsg.content,
              timestamp: timestampStr,
            },
            messages: [...c.messages, newMsg],
          };
        }
        return c;
      });

    if (activeConversation.type === "direct") {
      setDirectConversations(updateList);
    } else {
      setGroupConversations(updateList);
    }

    if (onSendMessage) {
      onSendMessage(activeConversation.id, newMsg.content);
    }

    setMessageText("");
    setAttachedFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    textInputRef.current?.focus();
  };

  return (
    <div
      className={cn(
        "w-full h-full min-h-0 flex-1 bg-white overflow-hidden flex flex-col md:flex-row",
        className,
      )}
    >
      {/* =========================================================================
          LEFT PANE: Conversations Directory
      ========================================================================== */}
      <aside
        aria-label="Chat conversations directory"
        className={cn(
          "w-full md:w-[320px] lg:w-[340px] shrink-0 border-r border-[#E2E8F0] bg-white flex flex-col h-full",
          activeMobileView === "chat" ? "hidden md:flex" : "flex",
        )}
      >
        {/* Top Controls Header */}
        <div className="p-3.5 sm:p-4 border-b border-[#E2E8F0] flex flex-col gap-3 shrink-0">
          {/* Row 1: Category Selector + New Chat Button */}
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full h-[42px] pl-3 pr-8 bg-white border border-[#E8E6E2] rounded-[10px] text-xs sm:text-sm font-plus-jakarta-sans text-[#121212] focus:outline-none focus:ring-1 focus:ring-[#FD640F] appearance-none cursor-pointer truncate"
              >
                {CHAT_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <ChevronDown className="size-4 text-[#121212] absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            <button
              type="button"
              title={t("newChat")}
              onClick={() => textInputRef.current?.focus()}
              className="size-[39px] rounded-full bg-[#F3F4F6] text-[#FD640F] hover:bg-orange-50 hover:text-[#ea580c] transition-colors flex items-center justify-center shrink-0 cursor-pointer shadow-2xs"
            >
              <Plus className="size-5" />
            </button>
          </div>

          {/* Row 2: Search Input */}
          <div className="w-full h-[42px] px-3 bg-white border border-[#E8E6E2] rounded-[11px] flex items-center gap-2 focus-within:ring-1 focus-within:ring-[#FD640F]">
            <Search className="size-4 text-[#999999] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="w-full text-xs sm:text-sm font-plus-jakarta-sans text-[#121212] placeholder:text-[#121212]/50 bg-transparent outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="p-1 text-neutral-400 hover:text-neutral-600 rounded-full"
              >
                <X className="size-3.5" />
              </button>
            )}
          </div>

          {/* Row 3: Segmented Switcher Tabs (Messages vs Groups) */}
          <div
            role="tablist"
            className="h-[44px] p-1 bg-[#F3F4F6] rounded-[12px] flex items-center gap-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "messages"}
              onClick={() => setActiveTab("messages")}
              className={cn(
                "flex-1 py-1.5 rounded-[8px] text-xs sm:text-sm font-inter font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer",
                activeTab === "messages"
                  ? "bg-white shadow-[0px_1px_3px_rgba(0,0,0,0.08)] text-[#0574BC]"
                  : "text-[#64748B] hover:text-[#1A2240]",
              )}
            >
              <MessageSquare className="size-4 shrink-0" />
              <span>{t("messagesTab")}</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "groups"}
              onClick={() => setActiveTab("groups")}
              className={cn(
                "flex-1 py-1.5 rounded-[8px] text-xs sm:text-sm font-inter font-medium flex items-center justify-center gap-1.5 transition-all cursor-pointer",
                activeTab === "groups"
                  ? "bg-white shadow-[0px_1px_3px_rgba(0,0,0,0.08)] text-[#0574BC]"
                  : "text-[#64748B] hover:text-[#1A2240]",
              )}
            >
              <Users className="size-4 shrink-0" />
              <span>{t("groupsTab")}</span>
            </button>
          </div>
        </div>

        {/* Scrollable Conversation List */}
        <div className="flex-1 overflow-y-auto divide-y divide-[#F8FAFC]">
          {filteredConversations.length > 0 ? (
            filteredConversations.map((conv) => {
              const isActive = conv.id === activeConversation?.id;
              return (
                <div
                  key={conv.id}
                  onClick={() => handleSelectConversation(conv.id)}
                  className={cn(
                    "px-4 py-3.5 flex items-center gap-3 transition-colors cursor-pointer select-none",
                    isActive
                      ? "bg-[#EBF5FF]"
                      : "bg-white hover:bg-[#F8FAFC]",
                  )}
                >
                  {/* Avatar with Online Status Indicator */}
                  <div className="relative shrink-0">
                    <div
                      className={cn(
                        "size-11 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm",
                        conv.avatarColor ?? "bg-[#1E293B] text-white",
                      )}
                    >
                      {conv.avatarInitials}
                    </div>
                    {conv.isOnline && (
                      <span
                        title={t("online")}
                        className="size-3 bg-[#63A92E] rounded-full border-2 border-white absolute bottom-0 right-0"
                      />
                    )}
                  </div>

                  {/* Conversation Meta */}
                  <div className="flex-1 min-w-0 flex flex-col justify-center gap-0.5">
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-inter font-semibold text-xs sm:text-sm text-[#1A2240] truncate">
                        {conv.title}
                      </span>
                      <span className="font-inter text-[11px] sm:text-xs text-[#94A3B8] shrink-0">
                        {conv.lastMessage.timestamp}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <p className="font-inter text-xs text-[#64748B] truncate">
                        {conv.lastMessage.text}
                      </p>

                      {conv.unreadCount > 0 && (
                        <span className="min-w-[18px] h-[18px] px-1 bg-[#D81B70] text-white text-[10px] sm:text-[11px] font-inter font-bold rounded-full flex items-center justify-center shrink-0">
                          {conv.unreadCount}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="p-8 text-center text-xs text-neutral-400 font-inter">
              {t("noChatsFound")}
            </div>
          )}
        </div>
      </aside>

      {/* =========================================================================
          RIGHT PANE: Active Conversation & Messages Thread
      ========================================================================== */}
      <section
        aria-label="Active conversation"
        className={cn(
          "flex-1 flex flex-col bg-[#F8FAFC] h-full min-w-0",
          activeMobileView === "list" ? "hidden md:flex" : "flex",
        )}
      >
        {activeConversation ? (
          <>
            {/* Conversation Header */}
            <div className="px-4 sm:px-5 py-3 sm:py-4 bg-white border-b border-[#E2E8F0] flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                {/* Mobile Back to List Button */}
                <button
                  type="button"
                  onClick={() => setActiveMobileView("list")}
                  className="md:hidden p-1.5 -ml-1 text-[#64748B] hover:text-[#1A2240] hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
                  title={t("backToChats")}
                >
                  <ArrowLeft className="size-5" />
                </button>

                <div className="relative shrink-0">
                  <div
                    className={cn(
                      "size-10 rounded-full flex items-center justify-center font-bold text-xs sm:text-sm",
                      activeConversation.avatarColor ?? "bg-[#1E293B] text-white",
                    )}
                  >
                    {activeConversation.avatarInitials}
                  </div>
                  {activeConversation.isOnline && (
                    <span className="size-2.5 bg-[#63A92E] rounded-full border-2 border-white absolute bottom-0 right-0" />
                  )}
                </div>

                <div className="flex flex-col min-w-0">
                  <h3 className="font-inter font-semibold text-xs sm:text-sm text-[#1A2240] truncate">
                    {activeConversation.title}
                  </h3>
                  <span className="font-inter text-[11px] sm:text-xs text-[#64748B] truncate">
                    {activeConversation.subtitle ??
                      (activeConversation.membersCount
                        ? t("members", { count: activeConversation.membersCount })
                        : activeConversation.category)}
                  </span>
                </div>
              </div>

              {/* Status Indicator Pill */}
              <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 bg-neutral-50 rounded-full border border-neutral-200">
                <span
                  className={cn(
                    "size-2 rounded-full",
                    activeConversation.isOnline ? "bg-[#63A92E]" : "bg-neutral-400",
                  )}
                />
                <span className="text-[11px] font-medium text-neutral-600 font-inter">
                  {activeConversation.isOnline ? t("online") : t("offline")}
                </span>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-3.5">
              {activeConversation.messages.length > 0 ? (
                activeConversation.messages.map((msg) => {
                  if (msg.isCurrentUser) {
                    // Outgoing Message (Orange Bubble, Right-aligned)
                    return (
                      <div
                        key={msg.id}
                        className="flex flex-col items-end self-end max-w-[85%] sm:max-w-[70%]"
                      >
                        <div className="bg-[#FD640F] shadow-[0px_1px_2px_rgba(0,0,0,0.06)] rounded-tl-[16px] rounded-tr-[16px] rounded-br-[4px] rounded-bl-[16px] px-4 py-2.5">
                          <p className="font-inter text-xs sm:text-sm text-white leading-[1.625] break-words whitespace-pre-wrap">
                            {msg.content}
                          </p>
                        </div>
                        <span className="font-inter text-[10px] sm:text-xs text-[#94A3B8] pt-1 pr-1 text-right">
                          {msg.timestamp}
                        </span>
                      </div>
                    );
                  }

                  // Incoming Message (White Bubble, Left-aligned with Avatar)
                  return (
                    <div
                      key={msg.id}
                      className="flex items-start gap-2 sm:gap-2.5 max-w-[85%] sm:max-w-[70%]"
                    >
                      <div
                        className={cn(
                          "size-7 sm:size-7.5 rounded-full flex items-center justify-center font-bold text-[10px] sm:text-xs shrink-0 select-none",
                          activeConversation.avatarColor ?? "bg-[#1E293B] text-white",
                        )}
                      >
                        {activeConversation.avatarInitials}
                      </div>

                      <div className="flex flex-col">
                        <div className="bg-white shadow-[0px_1px_2px_rgba(0,0,0,0.06)] border border-[#F1F5F9] rounded-tl-[16px] rounded-tr-[16px] rounded-br-[16px] rounded-bl-[4px] px-4 py-2.5">
                          <p className="font-inter text-xs sm:text-sm text-[#1A2240] leading-[1.625] break-words whitespace-pre-wrap">
                            {msg.content}
                          </p>
                        </div>
                        <span className="font-inter text-[10px] sm:text-xs text-[#94A3B8] pt-1 pl-1">
                          {msg.timestamp}
                        </span>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="m-auto text-center p-6 text-neutral-400 text-xs font-inter">
                  {t("emptyMessages")}
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Bottom Composer Bar */}
            <div className="p-3 sm:px-4 sm:py-3 bg-white border-t border-[#E2E8F0] shrink-0">
              {attachedFile && (
                <div className="mb-2 flex items-center gap-2 bg-[#F4F6F9] border border-[#E2E8F0] px-3 py-1.5 rounded-[8px] text-xs text-[#1A2240] w-fit">
                  <Paperclip className="size-3.5 text-[#64748B]" />
                  <span className="font-medium truncate max-w-[200px]">
                    {attachedFile.name}
                  </span>
                  <button
                    type="button"
                    onClick={() => setAttachedFile(null)}
                    className="p-0.5 text-neutral-400 hover:text-red-500 rounded-full"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
              )}

              <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                {/* Hidden File Input */}
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  onChange={handleFileChange}
                />

                {/* Attachment Icon Button */}
                <button
                  type="button"
                  title={t("attach")}
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2 text-[#475569] hover:text-[#121212] hover:bg-neutral-100 rounded-full transition-colors cursor-pointer shrink-0"
                >
                  <Paperclip className="size-5" />
                </button>

                {/* Message Input Pill */}
                <input
                  ref={textInputRef}
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder={t("inputPlaceholder")}
                  className="flex-1 h-[42px] px-4 bg-[#F4F6F9] border border-[#E2E8F0] rounded-full text-xs sm:text-sm font-inter text-[#1A2240] placeholder:text-[#1A2240]/50 focus:outline-none focus:ring-1 focus:ring-[#FD640F] transition-all"
                />

                {/* Send Button */}
                <button
                  type="submit"
                  disabled={!messageText.trim() && !attachedFile}
                  title={t("send")}
                  className={cn(
                    "size-[40px] rounded-full flex items-center justify-center transition-all shrink-0 cursor-pointer",
                    messageText.trim() || attachedFile
                      ? "bg-[#FD640F] text-white hover:bg-[#ea580c] shadow-xs"
                      : "bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed",
                  )}
                >
                  <Send className="size-4" />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="m-auto text-center p-8 text-neutral-400 text-xs font-inter flex flex-col items-center gap-2">
            <Users className="size-8 text-neutral-300" />
            <p>{t("noChatsFound")}</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default ChatInterface;

