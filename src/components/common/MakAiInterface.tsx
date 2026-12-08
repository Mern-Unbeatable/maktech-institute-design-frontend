"use client";

import {
  ArrowUp,
  History,
  Info,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";

import { BrandLogo } from "@/components/common/BrandLogo";
import {
  MOCK_AI_CONVERSATIONS,
  MOCK_AI_RESPONSES,
} from "@/features/ai/mocks/aiMockData";
import type { AiConversationDto, AiMessageDto } from "@/features/ai/types";
import { cn } from "@/lib/utils/cn";

export interface MakAiInterfaceProps {
  className?: string;
  initialPromptsCount?: number;
}

const FALLBACK_MAK_AI_STRINGS_EN: Record<string, string> = {
  title: "Ask about your ERP data",
  disclaimer:
    "For learning purposes only. Mak AI uses your enrolled course information and available learning materials to provide helpful answers. It is an AI learning assistant and does not modify your courses, progress, test results, or account information.",
  newChat: "New chat",
  searchPlaceholder: "Search conversations",
  inputPlaceholder: "Ask anything about your courses... (Enter to send, Shift+Enter for a new line)",
  promptsLeft: "{count} prompts left today",
  youCanAskAbout: "You can ask about: ",
  askTopics:
    "Your courses, Lessons & modules, Live classes, Course progress, Tests & exams, Learning resources, Certificates, E-books, Community discussions, Study materials, and Technical support.",
  privacyNotice:
    "Your conversations are private to you and deleted automatically after the retention period.",
  emptyChatNotice: "Select a suggestion chip above or write any question to begin.",
  recentConversations: "Recent chats",
  noChatsFound: "No conversations found",
  analyzing: "Mak AI is analyzing your records...",
  "suggestions.progress": "Give me a summary of my course progress this month.",
  "suggestions.liveClass": "Which live classes do I have this week?",
  "suggestions.pendingModules": "Which modules do I still have left to complete?",
  "suggestions.testResult": "How was my latest test result?",
  "suggestions.certificates": "Which courses am I eligible to receive a certificate for?",
  "suggestions.upcomingExams": "When are my upcoming exams?",
};

const FALLBACK_MAK_AI_STRINGS_BN: Record<string, string> = {
  title: "আপনার একাডেমিক ডাটা সম্পর্কে জানুন",
  disclaimer:
    "শুধুমাত্র শিক্ষার উদ্দেশ্যে। ম্যাক এআই আপনার এনরোল করা কোর্সের তথ্য ও অধ্যয়ন উপকরণ ব্যবহার করে তথ্যভিত্তিক সহায়তা প্রদান করে। এটি একটি এআই লার্নিং অ্যাসিস্ট্যান্ট এবং এটি আপনার কোর্স, অগ্রগতি, পরীক্ষার ফলাফল বা অ্যাকাউন্ট পরিবর্তন করে না।",
  newChat: "নতুন চ্যাট",
  searchPlaceholder: "কথোপকথন খুঁজুন",
  inputPlaceholder: "আপনার কোর্স সম্পর্কে যেকোনো প্রশ্ন করুন... (পাঠাতে Enter, নতুন লাইনের জন্য Shift+Enter)",
  promptsLeft: "আজকের জন্য {count}টি প্রম্পট বাকি আছে",
  youCanAskAbout: "আপনি যা জানতে পারেন: ",
  askTopics:
    "আপনার কোর্স, পাঠ ও মডিউল, লাইভ ক্লাস, কোর্সের অগ্রগতি, পরীক্ষা ও মূল্যায়ন, রিসোর্স, সার্টিফিকেট, ই-বুক, কমিউনিটি আলোচনা এবং টেকনিক্যাল সাপোর্ট।",
  privacyNotice:
    "আপনার কথোপকথন সম্পূর্ণ ব্যক্তিগত এবং নির্দিষ্ট সময় পর স্বয়ংক্রিয়ভাবে মুছে ফেলা হয়।",
  emptyChatNotice: "কথোপকথন শুরু করতে উপরের যে কোনো প্রম্পট বাটনে ক্লিক করুন অথবা প্রশ্ন লিখুন।",
  recentConversations: "সাম্প্রতিক চ্যাট",
  noChatsFound: "কোনো কথোপকথন পাওয়া যায়নি",
  analyzing: "ম্যাক এআই আপনার তথ্য পর্যালোচনা করছে...",
  "suggestions.progress": "এই মাসে আমার course progress-এর সংক্ষিপ্ত চিত্র দাও।",
  "suggestions.liveClass": "এই সপ্তাহে আমার কোন কোন live class আছে?",
  "suggestions.pendingModules": "আমার কোন কোন module এখনো complete করা বাকি?",
  "suggestions.testResult": "আমার সর্বশেষ test result কেমন হয়েছে?",
  "suggestions.certificates": "কোন কোন course-এর certificate পাওয়ার যোগ্য হয়েছি?",
  "suggestions.upcomingExams": "আমার upcoming exams কবে?",
};

export function MakAiInterface({
  className,
  initialPromptsCount = 10,
}: MakAiInterfaceProps) {
  const locale = useLocale();
  const isBangla = locale === "bn";
  const fallbackDict = isBangla ? FALLBACK_MAK_AI_STRINGS_BN : FALLBACK_MAK_AI_STRINGS_EN;

  // Safe translation helper
  const tRoot = useTranslations();
  const t = (key: string, values?: Record<string, string | number>): string => {
    try {
      if (tRoot.has(`makAi.${key}`)) {
        return tRoot(`makAi.${key}`, values);
      }
      if (tRoot.has(`studentLearning.makAi.${key}`)) {
        return tRoot(`studentLearning.makAi.${key}`, values);
      }
    } catch {
      // Fall through to fallback
    }

    let fallback = fallbackDict[key] ?? key;
    if (values) {
      Object.entries(values).forEach(([k, v]) => {
        fallback = fallback.replace(`{${k}}`, String(v));
      });
    }
    return fallback;
  };

  // State
  const [conversations, setConversations] = useState<AiConversationDto[]>(
    MOCK_AI_CONVERSATIONS,
  );
  const [activeConversationId, setActiveConversationId] = useState<string | null>(null);
  const [activeMessages, setActiveMessages] = useState<AiMessageDto[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [inputText, setInputText] = useState("");
  const [promptsLeft, setPromptsLeft] = useState(initialPromptsCount);
  const [isTyping, setIsTyping] = useState(false);
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Filtered past conversations based on search
  const filteredConversations = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return conversations;
    return conversations.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        (c.titleBn?.toLowerCase().includes(q) ?? false) ||
        c.preview.toLowerCase().includes(q),
    );
  }, [conversations, searchQuery]);

  // Scroll to bottom on message updates
  useEffect(() => {
    if (activeMessages.length > 0) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [activeMessages]);

  // Start fresh chat
  const handleNewChat = () => {
    setActiveConversationId(null);
    setActiveMessages([]);
    setInputText("");
    setIsMobileDrawerOpen(false);
    textareaRef.current?.focus();
  };

  // Switch to existing past conversation
  const handleSelectConversation = (conv: AiConversationDto) => {
    setActiveConversationId(conv.id);
    setActiveMessages(conv.messages);
    setIsMobileDrawerOpen(false);
  };

  // Delete conversation
  const handleDeleteConversation = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (activeConversationId === id) {
      handleNewChat();
    }
  };

  // Send message
  const handleSendMessage = (textToSend?: string) => {
    const query = (textToSend ?? inputText).trim();
    if (!query || promptsLeft <= 0 || isTyping) return;

    const userMsgId = `usr-${Date.now()}`;
    const userMsg: AiMessageDto = {
      id: userMsgId,
      role: "user",
      content: query,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    const newMessages = [...activeMessages, userMsg];
    setActiveMessages(newMessages);
    setInputText("");
    setPromptsLeft((prev) => Math.max(0, prev - 1));
    setIsTyping(true);

    // Contextual answer lookup
    const botAnswer =
      MOCK_AI_RESPONSES[query] ??
      (isBangla
        ? `ম্যাক এআই একাডেমিক উত্তর: "${query}"\n\nআপনার শিক্ষার্থী প্রোফাইল অনুযায়ী আপনার কোর্স, সিলেবাস এবং লাইভ ক্লাসের তথ্য সক্রিয় রয়েছে। বিস্তারিত তথ্য আপনার স্টুডেন্ট ড্যাশবোর্ডে দেখতে পারেন।`
        : `Mak AI Academic Response for: "${query}"\n\nBased on your MakTech learner profile, your enrolled courses, syllabus roadmaps, and submissions are actively synchronized. You can review full project rubrics and class recordings in your Student Dashboard.`);

    // Simulate realistic AI thought and stream
    setTimeout(() => {
      const assistantMsgId = `bot-${Date.now()}`;
      const assistantMsg: AiMessageDto = {
        id: assistantMsgId,
        role: "assistant",
        content: botAnswer,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      const updated = [...newMessages, assistantMsg];
      setActiveMessages(updated);
      setIsTyping(false);

      // Save/update in conversations history
      if (!activeConversationId) {
        const newConvId = `conv-${Date.now()}`;
        const newConv: AiConversationDto = {
          id: newConvId,
          title: query.length > 34 ? `${query.slice(0, 34)}...` : query,
          updatedAt: "Just now",
          preview: botAnswer.slice(0, 60),
          messages: updated,
        };
        setConversations((prev) => [newConv, ...prev]);
        setActiveConversationId(newConvId);
      } else {
        setConversations((prev) =>
          prev.map((c) =>
            c.id === activeConversationId
              ? { ...c, messages: updated, preview: botAnswer.slice(0, 60) }
              : c,
          ),
        );
      }
    }, 600);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div
      className={cn(
        "w-full h-full flex flex-col lg:flex-row gap-4 p-2 sm:p-4 lg:p-6 min-h-0 overflow-hidden select-none bg-[#F7F7F5] relative",
        className,
      )}
    >
      {/* =========================================================================
          MOBILE BACKDROP OVERLAY (< lg)
      ========================================================================== */}
      {isMobileDrawerOpen && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Close conversation drawer overlay"
          onClick={() => setIsMobileDrawerOpen(false)}
          onKeyDown={(e) => {
            if (e.key === "Escape" || e.key === "Enter") setIsMobileDrawerOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs transition-opacity lg:hidden"
        />
      )}

      {/* =========================================================================
          LEFT PANEL: History / Conversations Drawer
          - Desktop (lg+): Static 270px width card in flex flow
          - Mobile/Tablet (< lg): Off-canvas slide-in drawer with full height
      ========================================================================== */}
      <aside
        aria-label="Mak AI conversation history"
        className={cn(
          "bg-white flex flex-col justify-between transition-transform duration-300 ease-in-out",
          // Mobile & Tablet styling (< lg)
          "fixed inset-y-0 left-0 z-50 w-[300px] sm:w-[320px] max-w-[85vw] h-full shadow-2xl p-4",
          // Desktop styling (lg+)
          "lg:static lg:inset-auto lg:z-auto lg:w-[270px] lg:shrink-0 lg:rounded-[16px] lg:border lg:border-[#E8EBF1] lg:shadow-2xs lg:p-3.5 lg:h-full lg:min-h-0",
          isMobileDrawerOpen
            ? "translate-x-0"
            : "-translate-x-full lg:translate-x-0",
        )}
      >
        <div className="flex flex-col gap-3 min-h-0 flex-1">
          {/* Mobile Close Button Header (< lg) */}
          <div className="flex items-center justify-between pb-2 border-b border-neutral-100 lg:hidden shrink-0">
            <div className="flex items-center gap-2">
              <History className="size-4 text-[#FD640F]" />
              <span className="font-manrope text-sm font-bold text-neutral-800">
                {t("recentConversations")}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setIsMobileDrawerOpen(false)}
              className="p-1.5 rounded-lg text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors"
              aria-label="Close drawer"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* New Chat Button */}
          <button
            type="button"
            onClick={handleNewChat}
            className="w-full h-10 px-3.5 bg-[#FD640F] hover:bg-[#ea580c] text-white rounded-[12px] font-manrope font-semibold text-[13.5px] leading-5 flex items-center justify-center gap-2 shadow-xs cursor-pointer transition-colors shrink-0"
          >
            <Plus className="size-4 shrink-0" />
            <span>{t("newChat")}</span>
          </button>

          {/* Search Conversations Input */}
          <div className="w-full h-[35px] px-3 bg-[#E2E2E1] rounded-[8px] flex items-center gap-2 focus-within:ring-1 focus-within:ring-[#FD640F] shrink-0">
            <Search className="size-3.5 text-[#575D6D] shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="w-full text-[12.5px] font-manrope text-[#121212] placeholder:text-[#575D6D] bg-transparent outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="p-0.5 text-neutral-500 hover:text-neutral-800 rounded-full"
              >
                <X className="size-3" />
              </button>
            )}
          </div>

          {/* Scrollable Conversation List */}
          <div className="flex-1 overflow-y-auto pt-1 flex flex-col gap-1 min-h-0 pr-1">
            {filteredConversations.length > 0 ? (
              filteredConversations.map((conv) => {
                const isActive = conv.id === activeConversationId;
                return (
                  <div
                    key={conv.id}
                    onClick={() => handleSelectConversation(conv)}
                    className={cn(
                      "w-full px-2.5 py-2 rounded-[8px] transition-all cursor-pointer text-left flex items-center justify-between group",
                      isActive
                        ? "bg-[#FD640F]/10 text-[#FD640F] font-semibold"
                        : "text-[#121212] hover:bg-[#F3F4F6]",
                    )}
                  >
                    <span className="text-[13px] font-manrope truncate leading-snug flex-1 pr-2">
                      {isBangla ? (conv.titleBn ?? conv.title) : conv.title}
                    </span>

                    <button
                      type="button"
                      title="Delete chat"
                      onClick={(e) => handleDeleteConversation(e, conv.id)}
                      className="opacity-0 group-hover:opacity-100 hover:text-red-500 text-neutral-400 p-1 rounded-md transition-opacity"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </div>
                );
              })
            ) : (
              <div className="m-auto text-center p-4 text-[#8F96A8] text-xs font-manrope">
                {t("noChatsFound")}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Info Card & Retention Notice */}
        <div className="border-t border-[#E8EBF1] pt-3 px-1 pb-1 flex items-start gap-2 shrink-0">
          <Info className="size-3.5 text-[#868C9C] shrink-0 mt-0.5" />
          <div className="flex-1 flex flex-col">
            <p className="text-[12px] leading-5 text-[#8F96A8] font-manrope">
              <span className="font-semibold text-[#8F96A8]">{t("youCanAskAbout")}</span>{" "}
              <span className="font-normal text-[#8F96A8]">{t("askTopics")}</span>
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-[#8F96A8] font-manrope">
              {t("privacyNotice")}
            </p>
          </div>
        </div>
      </aside>

      {/* =========================================================================
          RIGHT MAIN PANEL: AI Chat Canvas & Query Composer
      ========================================================================== */}
      <section
        aria-label="Mak AI chat conversation"
        className="flex-1 bg-white rounded-[16px] border border-[#E8EBF1] shadow-2xs p-3.5 sm:p-5 lg:p-6 flex flex-col justify-between h-full min-h-0 min-w-0 overflow-hidden"
      >
        {/* Mobile Sub-Header Bar (Visible on < lg screens) */}
        <div className="flex items-center justify-between pb-3 mb-1 border-b border-neutral-100 lg:hidden shrink-0">
          <button
            type="button"
            onClick={() => setIsMobileDrawerOpen(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#F3F4F6] text-[#121212] hover:bg-[#E5E7EB] rounded-[8px] text-xs font-manrope font-semibold transition-colors cursor-pointer"
          >
            <History className="size-4 text-[#FD640F]" />
            <span>{t("recentConversations")}</span>
          </button>

          <button
            type="button"
            onClick={handleNewChat}
            className="flex items-center gap-1 px-3 py-1.5 bg-[#FD640F] text-white hover:bg-[#ea580c] rounded-[8px] text-xs font-manrope font-semibold transition-colors cursor-pointer shadow-2xs"
          >
            <Plus className="size-3.5" />
            <span>{t("newChat")}</span>
          </button>
        </div>
        {/* State A: Empty / Welcome State with Prompt Suggestion Chips */}
        {activeMessages.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-2 sm:p-4 overflow-y-auto max-w-3xl mx-auto w-full text-center min-h-0">
            {/* Center Brand Logo (62x65 exact Figma dimensions) */}
            <div className="mb-4 shrink-0">
              <BrandLogo width={62} height={65} priority className="h-14 sm:h-16 w-auto" />
            </div>

            {/* Heading */}
            <h2 className="text-[22px] sm:text-[25px] font-manrope font-bold text-[#121212] leading-[1.3] mb-2">
              {t("title")}
            </h2>

            {/* Subtitle / Disclaimer */}
            <p className="text-xs sm:text-[14px] text-[#7D8495] font-manrope text-center max-w-[576px] leading-[1.6] mb-6 sm:mb-8 px-2">
              {t("disclaimer")}
            </p>

            {/* Suggestion Chips (Figma exact 4-row layout on desktop, responsive wrapping on mobile) */}
            <div className="flex flex-col items-center gap-2 sm:gap-2.5 w-full max-w-2xl px-1 sm:px-2">
              {/* Row 1: Course progress */}
              <div className="flex justify-center w-full">
                <button
                  type="button"
                  onClick={() => handleSendMessage(t("suggestions.progress"))}
                  className="w-full sm:w-auto px-4 py-2 bg-[#171922] text-[#CFD3DC] hover:bg-[#252834] hover:text-white border border-[#252834] rounded-[14px] sm:rounded-full text-xs sm:text-[12.5px] font-manrope font-normal leading-[1.4] transition-all cursor-pointer shadow-2xs text-center break-words active:scale-[0.99]"
                >
                  {t("suggestions.progress")}
                </button>
              </div>

              {/* Row 2: Live class & Pending modules */}
              <div className="flex flex-col sm:flex-row flex-wrap justify-center items-stretch sm:items-center gap-2 w-full">
                <button
                  type="button"
                  onClick={() => handleSendMessage(t("suggestions.liveClass"))}
                  className="w-full sm:w-auto px-4 py-2 bg-[#171922] text-[#CFD3DC] hover:bg-[#252834] hover:text-white border border-[#252834] rounded-[14px] sm:rounded-full text-xs sm:text-[12.5px] font-manrope font-normal leading-[1.4] transition-all cursor-pointer shadow-2xs text-center break-words active:scale-[0.99]"
                >
                  {t("suggestions.liveClass")}
                </button>
                <button
                  type="button"
                  onClick={() => handleSendMessage(t("suggestions.pendingModules"))}
                  className="w-full sm:w-auto px-4 py-2 bg-[#171922] text-[#CFD3DC] hover:bg-[#252834] hover:text-white border border-[#252834] rounded-[14px] sm:rounded-full text-xs sm:text-[12.5px] font-manrope font-normal leading-[1.4] transition-all cursor-pointer shadow-2xs text-center break-words active:scale-[0.99]"
                >
                  {t("suggestions.pendingModules")}
                </button>
              </div>

              {/* Row 3: Test result & Certificates */}
              <div className="flex flex-col sm:flex-row flex-wrap justify-center items-stretch sm:items-center gap-2 w-full">
                <button
                  type="button"
                  onClick={() => handleSendMessage(t("suggestions.testResult"))}
                  className="w-full sm:w-auto px-4 py-2 bg-[#171922] text-[#CFD3DC] hover:bg-[#252834] hover:text-white border border-[#252834] rounded-[14px] sm:rounded-full text-xs sm:text-[12.5px] font-manrope font-normal leading-[1.4] transition-all cursor-pointer shadow-2xs text-center break-words active:scale-[0.99]"
                >
                  {t("suggestions.testResult")}
                </button>
                <button
                  type="button"
                  onClick={() => handleSendMessage(t("suggestions.certificates"))}
                  className="w-full sm:w-auto px-4 py-2 bg-[#171922] text-[#CFD3DC] hover:bg-[#252834] hover:text-white border border-[#252834] rounded-[14px] sm:rounded-full text-xs sm:text-[12.5px] font-manrope font-normal leading-[1.4] transition-all cursor-pointer shadow-2xs text-center break-words active:scale-[0.99]"
                >
                  {t("suggestions.certificates")}
                </button>
              </div>

              {/* Row 4: Upcoming exams */}
              <div className="flex justify-center w-full">
                <button
                  type="button"
                  onClick={() => handleSendMessage(t("suggestions.upcomingExams"))}
                  className="w-full sm:w-auto px-4 py-2 bg-[#171922] text-[#CFD3DC] hover:bg-[#252834] hover:text-white border border-[#252834] rounded-[14px] sm:rounded-full text-xs sm:text-[12.5px] font-manrope font-normal leading-[1.4] transition-all cursor-pointer shadow-2xs text-center break-words active:scale-[0.99]"
                >
                  {t("suggestions.upcomingExams")}
                </button>
              </div>
            </div>
          </div>
        ) : (
          /* State B: Active Conversation Messages Thread */
          <div className="flex-1 overflow-y-auto p-2 sm:p-4 flex flex-col gap-4 min-h-0">
            {activeMessages.map((msg) => {
              const isUser = msg.role === "user";
              return (
                <div
                  key={msg.id}
                  className={cn(
                    "flex flex-col",
                    isUser ? "items-end" : "items-start",
                  )}
                >
                  {isUser ? (
                    <div className="max-w-[88%] sm:max-w-[75%] bg-[#FD640F] text-white rounded-[16px] rounded-tr-[4px] px-4 py-3 text-xs sm:text-sm font-inter leading-relaxed shadow-2xs">
                      <p className="whitespace-pre-wrap break-words">{msg.content}</p>
                    </div>
                  ) : (
                    <div className="max-w-[95%] sm:max-w-[85%] flex items-start gap-2.5 sm:gap-3">
                      <div className="size-7 sm:size-8 rounded-full bg-[#171922] border border-[#252834] flex items-center justify-center text-[#FD640F] shrink-0 font-bold text-xs select-none">
                        <Sparkles className="size-3.5" />
                      </div>
                      <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-[16px] rounded-tl-[4px] p-3.5 sm:p-4 text-xs sm:text-sm text-[#1A2240] leading-relaxed font-inter whitespace-pre-wrap shadow-2xs">
                        <p className="break-words">{msg.content}</p>
                      </div>
                    </div>
                  )}
                  <span className="text-[10px] sm:text-xs text-neutral-400 mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-center gap-2 text-xs text-neutral-400 font-manrope pl-1">
                <Sparkles className="size-3.5 text-[#FD640F] animate-spin" />
                <span>{t("analyzing")}</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}

        {/* =========================================================================
            BOTTOM COMPOSER: Input Box + Prompts Count + Send Action
        ========================================================================== */}
        <div className="w-full bg-[#F7F7F5] border border-[#E8E6E2] rounded-[12px] p-3 sm:p-3.5 flex flex-col gap-2 shrink-0 shadow-2xs mt-2">
          {/* Text Input Area */}
          <textarea
            ref={textareaRef}
            rows={2}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={t("inputPlaceholder")}
            className="w-full text-xs sm:text-[13.5px] font-inter text-[#121212] placeholder:text-[#575C6C] bg-transparent outline-none resize-none leading-relaxed"
          />

          {/* Footer Bar: Prompts Quota + Send Button */}
          <div className="flex items-center justify-between pt-1 border-t border-transparent">
            <span className="text-[11.5px] font-manrope text-[#555A6A] select-none">
              {t("promptsLeft", { count: promptsLeft })}
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={!inputText.trim() || isTyping || promptsLeft <= 0}
                onClick={() => handleSendMessage()}
                title="Send prompt"
                className={cn(
                  "size-7 sm:size-8 rounded-[8px] flex items-center justify-center transition-all cursor-pointer shadow-2xs",
                  inputText.trim() && promptsLeft > 0 && !isTyping
                    ? "bg-[#FD640F] hover:bg-[#ea580c] text-white"
                    : "bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed",
                )}
              >
                <ArrowUp className="size-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default MakAiInterface;
