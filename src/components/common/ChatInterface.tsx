"use client";

import {
  ArrowLeft,
  Check,
  ChevronDown,
  Lock,
  MessageSquare,
  Paperclip,
  Plus,
  Search,
  Send,
  Settings,
  Trash2,
  Unlock,
  Users,
  UserPlus,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type FormEvent,
} from "react";

import {
  CHAT_CATEGORIES,
  MOCK_CHAT_DIRECTORY,
  MOCK_CHAT_GROUP_DIRECTORY,
  MOCK_DIRECT_CONVERSATIONS,
  MOCK_GROUP_CONVERSATIONS,
} from "@/features/chat/mocks/chatMockData";
import type {
  ChatCategory,
  ChatConversationDto,
  ChatDirectoryContactDto,
  ChatDirectoryGroupDto,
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
  newChatTitle: "Start a new conversation",
  newChatSubtitle: "Choose an instructor, mentor, or peer to message.",
  newChatSearchPlaceholder: "Search contacts...",
  noContactsFound: "No contacts found.",
  newGroup: "New group",
  newGroupTitle: "Create a group",
  newGroupSubtitle: "Give your group a name, then add members to invite.",
  newGroupSearchPlaceholder: "Search groups...",
  groupNameLabel: "Group name",
  groupNamePlaceholder: "e.g. Frontend Study Circle",
  addMembersLabel: "Add members",
  addMembersHint: "Select at least one person to add.",
  membersSelected: "{count} selected",
  searchMembersPlaceholder: "Search people to add...",
  createGroup: "Create group",
  joinExistingHeading: "Or join an existing group",
  noGroupsFound: "No groups found.",
  noMembersFound: "No people found to add.",
  inviteOnlyLabel: "Invite only",
  inviteOnlyHint: "Only invited people can join. Hidden from group search.",
  publicGroupLabel: "Discoverable",
  publicGroupHint: "Anyone in this course can find and join this group.",
  privacyLabel: "Group privacy",
  addMembersTitle: "Add group members",
  addMembersSubtitle: "Invite more people to this group.",
  addSelectedMembers: "Add selected",
  alreadyInGroup: "Already in group",
  groupSettings: "Group settings",
  groupSettingsTitle: "Group settings",
  groupSettingsSubtitle: "Update name, rules, privacy, and members.",
  groupRulesLabel: "Group rules",
  groupRulesPlaceholder: "e.g. Be respectful, no spoilers, English only…",
  saveGroupSettings: "Save changes",
  currentMembersLabel: "Current members",
  removeMember: "Remove",
  youLabel: "You",
  ownerLabel: "Owner",
  settingsSaved: "Group settings updated",
  emptyMessages: "No messages yet. Send a message to start the conversation!",
  noChatsFound: "No conversations found matching your search.",
  loadingChats: "Loading conversations…",
  members: "{count} members",
  delivered: "Delivered",
  read: "Read",
  close: "Close",
};

function ChatListSkeleton() {
  return (
    <div className="flex flex-col" aria-hidden="true">
      {Array.from({ length: 6 }, (_, index) => (
        <div
          key={`chat-skel-${index}`}
          className="flex items-center gap-3 border-b border-[#F8FAFC] px-4 py-3.5"
        >
          <div className="size-11 shrink-0 animate-pulse rounded-full bg-[#E5E7EB]" />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div className="flex items-center justify-between gap-3">
              <div className="h-3 w-28 animate-pulse rounded bg-[#E5E7EB] sm:w-32" />
              <div className="h-2.5 w-10 animate-pulse rounded bg-[#EEF0F3]" />
            </div>
            <div className="h-2.5 w-[85%] animate-pulse rounded bg-[#EEF0F3]" />
          </div>
        </div>
      ))}
    </div>
  );
}

function ChatThreadSkeleton() {
  return (
    <div className="flex h-full min-w-0 flex-1 flex-col bg-[#F8FAFC]" aria-hidden="true">
      <div className="flex shrink-0 items-center gap-3 border-b border-[#E2E8F0] bg-white px-4 py-3 sm:px-5 sm:py-4">
        <div className="size-10 animate-pulse rounded-full bg-[#E5E7EB]" />
        <div className="flex flex-col gap-2">
          <div className="h-3 w-36 animate-pulse rounded bg-[#E5E7EB]" />
          <div className="h-2.5 w-48 animate-pulse rounded bg-[#EEF0F3]" />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 px-4 py-5 sm:px-6">
        <div className="h-12 w-[70%] animate-pulse rounded-[14px] rounded-tl-sm bg-white" />
        <div className="ml-auto h-12 w-[55%] animate-pulse rounded-[14px] rounded-tr-sm bg-[#FFD8C2]/80" />
        <div className="h-16 w-[65%] animate-pulse rounded-[14px] rounded-tl-sm bg-white" />
        <div className="ml-auto h-10 w-[40%] animate-pulse rounded-[14px] rounded-tr-sm bg-[#FFD8C2]/80" />
      </div>
      <div className="shrink-0 border-t border-[#E2E8F0] bg-white px-4 py-3 sm:px-5">
        <div className="h-11 w-full animate-pulse rounded-full bg-[#F3F4F6]" />
      </div>
    </div>
  );
}

function buildGroupSubtitle(
  memberCount: number,
  memberNames: string[],
  membersLabel: string,
): string {
  const shown = memberNames.slice(0, 3).join(", ");
  const extra =
    memberNames.length > 3 ? `${shown} +${memberNames.length - 3}` : shown;
  return extra ? `${membersLabel} · ${extra}` : membersLabel;
}

function getGroupInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "GP";
  if (parts.length === 1) {
    return (parts[0] ?? "GP").slice(0, 2).toUpperCase();
  }
  return `${parts[0]?.[0] ?? ""}${parts[1]?.[0] ?? ""}`.toUpperCase();
}

const CHAT_SELECTION_STORAGE_KEY = "maktech.chat.selection";

interface ChatSelectionState {
  tab: ChatTabType;
  conversationId: string;
}

function readChatSelection(): ChatSelectionState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw =
      window.localStorage.getItem(CHAT_SELECTION_STORAGE_KEY) ??
      window.sessionStorage.getItem(CHAT_SELECTION_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as ChatSelectionState;
    if (parsed.tab !== "messages" && parsed.tab !== "groups") return null;
    if (typeof parsed.conversationId !== "string" || !parsed.conversationId) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeChatSelection(selection: ChatSelectionState): void {
  if (typeof window === "undefined") return;
  try {
    const payload = JSON.stringify(selection);
    window.localStorage.setItem(CHAT_SELECTION_STORAGE_KEY, payload);
    window.sessionStorage.setItem(CHAT_SELECTION_STORAGE_KEY, payload);
  } catch {
    // Ignore quota / private-mode failures
  }
}

/** Prefer saved tab; fall back to a seed conversation if the saved id is gone after reload. */
function resolveStoredChatSelection(): ChatSelectionState {
  const defaultDirectId = MOCK_DIRECT_CONVERSATIONS[0]?.id ?? "";
  const defaultGroupId = MOCK_GROUP_CONVERSATIONS[0]?.id ?? "";
  const saved = readChatSelection();

  if (!saved) {
    return { tab: "messages", conversationId: defaultDirectId };
  }

  if (saved.tab === "groups") {
    const knownGroup = MOCK_GROUP_CONVERSATIONS.some((c) => c.id === saved.conversationId);
    return {
      tab: "groups",
      conversationId: knownGroup ? saved.conversationId : defaultGroupId,
    };
  }

  const knownDirect = MOCK_DIRECT_CONVERSATIONS.some((c) => c.id === saved.conversationId);
  return {
    tab: "messages",
    conversationId: knownDirect ? saved.conversationId : defaultDirectId,
  };
}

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

  // State — SSR/client first paint must match (no sessionStorage in initializers)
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
  /** False until saved tab is restored — avoids Messages flash without hydration mismatch */
  const [isSelectionReady, setIsSelectionReady] = useState(false);
  const [activeMobileView, setActiveMobileView] = useState<"list" | "chat">("list");
  const [isNewChatOpen, setIsNewChatOpen] = useState(false);
  const [newChatQuery, setNewChatQuery] = useState("");
  const [newGroupName, setNewGroupName] = useState("");
  const [newGroupRules, setNewGroupRules] = useState("");
  const [selectedMemberIds, setSelectedMemberIds] = useState<string[]>([]);
  const [memberSearchQuery, setMemberSearchQuery] = useState("");
  /** New groups default to invite-only so they are not publicly searchable. */
  const [isInviteOnlyGroup, setIsInviteOnlyGroup] = useState(true);
  const [isAddMembersOpen, setIsAddMembersOpen] = useState(false);
  const [addMemberIds, setAddMemberIds] = useState<string[]>([]);
  const [addMemberSearchQuery, setAddMemberSearchQuery] = useState("");
  const [isGroupSettingsOpen, setIsGroupSettingsOpen] = useState(false);
  const [settingsGroupName, setSettingsGroupName] = useState("");
  const [settingsGroupRules, setSettingsGroupRules] = useState("");
  const [settingsIsPrivate, setSettingsIsPrivate] = useState(true);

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

  // Active conversation object — fall back within the active tab, not always Messages
  const activeConversation = useMemo(() => {
    const all = [...directConversations, ...groupConversations];
    const found = all.find((c) => c.id === activeConversationId);
    if (found) return found;
    return activeTab === "groups" ? groupConversations[0] : directConversations[0];
  }, [directConversations, groupConversations, activeConversationId, activeTab]);

  // Restore after hydration, before paint; skeleton covers the brief unresolved state
  useLayoutEffect(() => {
    const saved = resolveStoredChatSelection();
    setActiveTab(saved.tab);
    setActiveConversationId(saved.conversationId);
    setIsSelectionReady(true);
  }, []);

  // Scroll to bottom when conversation messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [activeConversation?.messages]);

  const persistSelection = (tab: ChatTabType, conversationId: string) => {
    if (!conversationId) return;
    writeChatSelection({ tab, conversationId });
  };

  const handleTabChange = (tab: ChatTabType) => {
    const list = tab === "messages" ? directConversations : groupConversations;
    const stillVisible = list.some((c) => c.id === activeConversationId);
    const nextId = stillVisible ? activeConversationId : (list[0]?.id ?? "");
    setActiveTab(tab);
    setActiveConversationId(nextId);
    persistSelection(tab, nextId);
  };

  const handleSelectConversation = (id: string) => {
    setActiveConversationId(id);
    setActiveMobileView("chat");
    persistSelection(activeTab, id);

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

  const isGroupsTab = activeTab === "groups";
  const plusActionLabel = isGroupsTab ? t("newGroup") : t("newChat");

  const directoryContacts = useMemo(() => {
    const q = newChatQuery.toLowerCase().trim();
    return MOCK_CHAT_DIRECTORY.filter((contact) => {
      const matchesCategory =
        !selectedCategory ||
        contact.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        !q ||
        contact.name.toLowerCase().includes(q) ||
        contact.role.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [newChatQuery, selectedCategory]);

  const memberPickerContacts = useMemo(() => {
    const q = memberSearchQuery.toLowerCase().trim();
    return MOCK_CHAT_DIRECTORY.filter((contact) => {
      const matchesCategory =
        !selectedCategory ||
        contact.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        !q ||
        contact.name.toLowerCase().includes(q) ||
        contact.role.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [memberSearchQuery, selectedCategory]);

  const selectedMembers = useMemo(
    () => MOCK_CHAT_DIRECTORY.filter((c) => selectedMemberIds.includes(c.id)),
    [selectedMemberIds],
  );

  const activeGroupMemberIds = useMemo(
    () => new Set(activeConversation?.memberIds ?? []),
    [activeConversation?.memberIds],
  );

  const addMemberPickerContacts = useMemo(() => {
    const q = addMemberSearchQuery.toLowerCase().trim();
    return MOCK_CHAT_DIRECTORY.filter((contact) => {
      if (activeGroupMemberIds.has(contact.id)) return false;
      const matchesCategory =
        !selectedCategory ||
        contact.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        !q ||
        contact.name.toLowerCase().includes(q) ||
        contact.role.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [addMemberSearchQuery, selectedCategory, activeGroupMemberIds]);

  const directoryGroups = useMemo(() => {
    const q = newChatQuery.toLowerCase().trim();
    const joinedTitles = new Set(
      groupConversations.map((g) => g.title.toLowerCase()),
    );
    // Owned invite-only groups never appear in the public join directory.
    const privateOwnedTitles = new Set(
      groupConversations
        .filter((g) => g.type === "group" && g.isPrivate)
        .map((g) => g.title.toLowerCase()),
    );

    return MOCK_CHAT_GROUP_DIRECTORY.filter((group) => {
      const alreadyJoined = joinedTitles.has(group.name.toLowerCase());
      const blockedAsPrivate = privateOwnedTitles.has(group.name.toLowerCase());
      const matchesCategory =
        !selectedCategory ||
        group.category.toLowerCase() === selectedCategory.toLowerCase();
      const matchesSearch =
        !q ||
        group.name.toLowerCase().includes(q) ||
        group.description.toLowerCase().includes(q);
      return !alreadyJoined && !blockedAsPrivate && matchesCategory && matchesSearch;
    });
  }, [newChatQuery, selectedCategory, groupConversations]);

  const openNewChatPicker = () => {
    setNewChatQuery("");
    setNewGroupName("");
    setNewGroupRules("");
    setSelectedMemberIds([]);
    setMemberSearchQuery("");
    setIsInviteOnlyGroup(true);
    setIsNewChatOpen(true);
  };

  const closeNewChatPicker = () => {
    setIsNewChatOpen(false);
    setNewChatQuery("");
    setNewGroupName("");
    setNewGroupRules("");
    setSelectedMemberIds([]);
    setMemberSearchQuery("");
    setIsInviteOnlyGroup(true);
  };

  const toggleGroupMember = (contactId: string) => {
    setSelectedMemberIds((prev) =>
      prev.includes(contactId)
        ? prev.filter((id) => id !== contactId)
        : [...prev, contactId],
    );
  };

  const openAddMembersPanel = () => {
    setAddMemberIds([]);
    setAddMemberSearchQuery("");
    setIsAddMembersOpen(true);
  };

  const closeAddMembersPanel = () => {
    setIsAddMembersOpen(false);
    setAddMemberIds([]);
    setAddMemberSearchQuery("");
  };

  const toggleAddMember = (contactId: string) => {
    setAddMemberIds((prev) =>
      prev.includes(contactId)
        ? prev.filter((id) => id !== contactId)
        : [...prev, contactId],
    );
  };

  const openGroupSettings = () => {
    if (!activeConversation || activeConversation.type !== "group") return;
    setSettingsGroupName(activeConversation.title);
    setSettingsGroupRules(activeConversation.rules ?? "");
    setSettingsIsPrivate(Boolean(activeConversation.isPrivate));
    setIsGroupSettingsOpen(true);
  };

  const closeGroupSettings = () => {
    setIsGroupSettingsOpen(false);
    setSettingsGroupName("");
    setSettingsGroupRules("");
    setSettingsIsPrivate(true);
  };

  const currentGroupMembers = useMemo(() => {
    if (!activeConversation || activeConversation.type !== "group") return [];
    return MOCK_CHAT_DIRECTORY.filter((c) =>
      (activeConversation.memberIds ?? []).includes(c.id),
    );
  }, [activeConversation]);

  const saveGroupSettings = (e?: FormEvent) => {
    e?.preventDefault();
    if (!activeConversation || activeConversation.type !== "group") return;
    if (!activeConversation.isOwnedByCurrentUser) return;

    const trimmedName = settingsGroupName.trim();
    if (!trimmedName) return;

    const memberNames = currentGroupMembers.map((m) => m.name);
    const memberCount = (activeConversation.memberIds?.length ?? 0) + 1;

    setGroupConversations((prev) =>
      prev.map((g) =>
        g.id === activeConversation.id
          ? {
              ...g,
              title: trimmedName,
              rules: settingsGroupRules.trim(),
              isPrivate: settingsIsPrivate,
              avatarInitials: getGroupInitials(trimmedName),
              subtitle: buildGroupSubtitle(
                memberCount,
                memberNames,
                t("members", { count: memberCount }),
              ),
            }
          : g,
      ),
    );
    closeGroupSettings();
  };

  const removeMemberFromActiveGroup = (contactId: string) => {
    if (!activeConversation || activeConversation.type !== "group") return;
    if (!activeConversation.isOwnedByCurrentUser) return;

    const nextMemberIds = (activeConversation.memberIds ?? []).filter(
      (id) => id !== contactId,
    );
    const memberNames = MOCK_CHAT_DIRECTORY.filter((c) =>
      nextMemberIds.includes(c.id),
    ).map((c) => c.name);
    const memberCount = nextMemberIds.length + 1;

    setGroupConversations((prev) =>
      prev.map((g) =>
        g.id === activeConversation.id
          ? {
              ...g,
              memberIds: nextMemberIds,
              membersCount: memberCount,
              subtitle: buildGroupSubtitle(
                memberCount,
                memberNames,
                t("members", { count: memberCount }),
              ),
            }
          : g,
      ),
    );
  };

  const focusComposer = () => {
    window.setTimeout(() => {
      textInputRef.current?.focus();
    }, 80);
  };

  const startConversationWithContact = (contact: ChatDirectoryContactDto) => {
    const existing = directConversations.find(
      (c) => c.type === "direct" && c.title.toLowerCase() === contact.name.toLowerCase(),
    );

    if (existing) {
      setActiveConversationId(existing.id);
      setDirectConversations((prev) =>
        prev.map((c) => (c.id === existing.id ? { ...c, unreadCount: 0 } : c)),
      );
      setActiveTab("messages");
      persistSelection("messages", existing.id);
    } else {
      const newConversation: ChatConversationDto = {
        id: `conv-new-${contact.id}-${Date.now()}`,
        type: "direct",
        title: contact.name,
        subtitle: contact.role,
        avatarInitials: contact.initials,
        avatarColor: contact.avatarColor,
        isOnline: contact.isOnline,
        category: contact.category,
        unreadCount: 0,
        lastMessage: {
          text: t("emptyMessages"),
          timestamp: "Now",
        },
        messages: [],
      };

      setDirectConversations((prev) => [newConversation, ...prev]);
      setActiveConversationId(newConversation.id);
      setActiveTab("messages");
      persistSelection("messages", newConversation.id);
    }

    setActiveMobileView("chat");
    closeNewChatPicker();
    focusComposer();
  };

  const openCreatedGroup = (group: ChatConversationDto) => {
    setGroupConversations((prev) => {
      const exists = prev.some((c) => c.id === group.id);
      return exists ? prev : [group, ...prev];
    });
    setActiveConversationId(group.id);
    setActiveTab("groups");
    persistSelection("groups", group.id);
    setActiveMobileView("chat");
    closeNewChatPicker();
    focusComposer();
  };

  const joinGroupFromDirectory = (group: ChatDirectoryGroupDto) => {
    const existing = groupConversations.find(
      (c) => c.type === "group" && c.title.toLowerCase() === group.name.toLowerCase(),
    );

    if (existing) {
      setActiveConversationId(existing.id);
      setGroupConversations((prev) =>
        prev.map((c) => (c.id === existing.id ? { ...c, unreadCount: 0 } : c)),
      );
      setActiveTab("groups");
      persistSelection("groups", existing.id);
      setActiveMobileView("chat");
      closeNewChatPicker();
      focusComposer();
      return;
    }

    openCreatedGroup({
      id: `grp-new-${group.id}-${Date.now()}`,
      type: "group",
      title: group.name,
      subtitle: group.description,
      avatarInitials: group.initials,
      avatarColor: group.avatarColor,
      category: group.category,
      unreadCount: 0,
      membersCount: group.membersCount + 1,
      isPrivate: false,
      isOwnedByCurrentUser: false,
      memberIds: [],
      lastMessage: {
        text: t("emptyMessages"),
        timestamp: "Now",
      },
      messages: [],
    });
  };

  const createGroupWithName = (e?: FormEvent) => {
    e?.preventDefault();
    const trimmed = newGroupName.trim();
    if (!trimmed || selectedMemberIds.length === 0) return;

    const existing = groupConversations.find(
      (c) => c.type === "group" && c.title.toLowerCase() === trimmed.toLowerCase(),
    );
    if (existing) {
      setActiveConversationId(existing.id);
      setActiveTab("groups");
      persistSelection("groups", existing.id);
      setActiveMobileView("chat");
      closeNewChatPicker();
      focusComposer();
      return;
    }

    const category = (selectedCategory || initialCategory) as ChatCategory;
    const memberCount = selectedMemberIds.length + 1; // include current user
    const memberNames = selectedMembers.map((m) => m.name);

    openCreatedGroup({
      id: `grp-created-${Date.now()}`,
      type: "group",
      title: trimmed,
      subtitle: buildGroupSubtitle(
        memberCount,
        memberNames,
        t("members", { count: memberCount }),
      ),
      avatarInitials: getGroupInitials(trimmed),
      avatarColor: "bg-[#FD640F] text-white",
      category,
      unreadCount: 0,
      membersCount: memberCount,
      isPrivate: isInviteOnlyGroup,
      isOwnedByCurrentUser: true,
      memberIds: [...selectedMemberIds],
      rules: newGroupRules.trim(),
      lastMessage: {
        text: t("emptyMessages"),
        timestamp: "Now",
      },
      messages: [],
    });
  };

  const canCreateGroup =
    newGroupName.trim().length > 0 && selectedMemberIds.length > 0;

  const addMembersToActiveGroup = (e?: FormEvent) => {
    e?.preventDefault();
    if (!activeConversation || activeConversation.type !== "group") return;
    if (addMemberIds.length === 0) return;

    const nextMemberIds = [
      ...new Set([...(activeConversation.memberIds ?? []), ...addMemberIds]),
    ];
    const allMemberNames = MOCK_CHAT_DIRECTORY.filter((c) =>
      nextMemberIds.includes(c.id),
    ).map((c) => c.name);
    const memberCount = nextMemberIds.length + 1;

    setGroupConversations((prev) =>
      prev.map((g) =>
        g.id === activeConversation.id
          ? {
              ...g,
              memberIds: nextMemberIds,
              membersCount: memberCount,
              subtitle: buildGroupSubtitle(
                memberCount,
                allMemberNames,
                t("members", { count: memberCount }),
              ),
            }
          : g,
      ),
    );

    closeAddMembersPanel();
  };

  useEffect(() => {
    if (!isNewChatOpen && !isAddMembersOpen && !isGroupSettingsOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (isAddMembersOpen) {
        closeAddMembersPanel();
        return;
      }
      if (isGroupSettingsOpen) {
        closeGroupSettings();
        return;
      }
      closeNewChatPicker();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isNewChatOpen, isAddMembersOpen, isGroupSettingsOpen]);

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
              title={isSelectionReady ? plusActionLabel : t("loadingChats")}
              aria-label={isSelectionReady ? plusActionLabel : t("loadingChats")}
              aria-haspopup="dialog"
              aria-expanded={isNewChatOpen}
              disabled={!isSelectionReady}
              onClick={openNewChatPicker}
              className="size-[39px] rounded-full bg-[#F3F4F6] text-[#FD640F] hover:bg-orange-50 hover:text-[#ea580c] transition-colors flex items-center justify-center shrink-0 cursor-pointer shadow-2xs disabled:cursor-default disabled:opacity-60"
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
              disabled={!isSelectionReady}
              className="w-full text-xs sm:text-sm font-plus-jakarta-sans text-[#121212] placeholder:text-[#121212]/50 bg-transparent outline-none disabled:cursor-default"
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
            aria-busy={!isSelectionReady}
            className="h-[44px] p-1 bg-[#F3F4F6] rounded-[12px] flex items-center gap-1"
          >
            {!isSelectionReady ? (
              <>
                <div className="flex-1 h-full animate-pulse rounded-[8px] bg-[#E5E7EB]/80" />
                <div className="flex-1 h-full animate-pulse rounded-[8px] bg-[#E5E7EB]/50" />
              </>
            ) : (
              <>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === "messages"}
                  onClick={() => handleTabChange("messages")}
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
                  onClick={() => handleTabChange("groups")}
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
              </>
            )}
          </div>
        </div>

        {/* Scrollable Conversation List */}
        <div
          className="flex-1 overflow-y-auto divide-y divide-[#F8FAFC]"
          aria-busy={!isSelectionReady}
          aria-label={isSelectionReady ? undefined : t("loadingChats")}
        >
          {!isSelectionReady ? (
            <ChatListSkeleton />
          ) : filteredConversations.length > 0 ? (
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
                        <span className="inline-flex size-[18px] shrink-0 items-center justify-center rounded-full bg-[#D81B70] font-inter text-[10px] font-bold leading-none text-white sm:size-5 sm:text-[11px]">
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
        aria-busy={!isSelectionReady}
        className={cn(
          "flex-1 flex flex-col bg-[#F8FAFC] h-full min-w-0",
          activeMobileView === "list" ? "hidden md:flex" : "flex",
        )}
      >
        {!isSelectionReady ? (
          <ChatThreadSkeleton />
        ) : activeConversation ? (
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

              {activeConversation.type === "group" ? (
                <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                  {activeConversation.isPrivate && (
                    <span
                      title={t("inviteOnlyHint")}
                      className="inline-flex items-center gap-1 rounded-full border border-[#FFD6BD] bg-[#FFF1E8] px-2 py-1 font-plus-jakarta-sans text-[10px] font-bold text-[#A64008] sm:px-2.5 sm:text-[11px]"
                    >
                      <Lock className="size-3 shrink-0" />
                      <span className="hidden sm:inline">{t("inviteOnlyLabel")}</span>
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={openGroupSettings}
                    title={t("groupSettings")}
                    aria-label={t("groupSettings")}
                    className="inline-flex size-9 items-center justify-center rounded-full border border-[#E8E6E2] bg-white text-[#FD640F] transition-colors hover:bg-[#FFF1E8] cursor-pointer sm:h-9 sm:w-auto sm:gap-1.5 sm:px-3"
                  >
                    <Settings className="size-4 shrink-0" />
                    <span className="hidden font-plus-jakarta-sans text-xs font-bold sm:inline">
                      {t("groupSettings")}
                    </span>
                  </button>
                </div>
              ) : (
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
              )}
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

      {/* Plus picker — contacts on Messages tab, groups on Groups tab */}
      {isNewChatOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={isGroupsTab ? t("newGroupTitle") : t("newChatTitle")}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
        >
          <button
            type="button"
            className="absolute inset-0 cursor-default"
            aria-label={t("close")}
            onClick={closeNewChatPicker}
          />
          <div className="relative z-10 flex max-h-[85vh] w-full max-w-md flex-col overflow-hidden rounded-t-[20px] bg-white shadow-2xl sm:rounded-[20px]">
            <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] px-4 py-3.5 sm:px-5">
              <div className="min-w-0">
                <h2 className="font-manrope text-base font-bold text-[#121212]">
                  {isGroupsTab ? t("newGroupTitle") : t("newChatTitle")}
                </h2>
                <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500">
                  {isGroupsTab ? t("newGroupSubtitle") : t("newChatSubtitle")}
                </p>
              </div>
              <button
                type="button"
                onClick={closeNewChatPicker}
                aria-label={t("close")}
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#F3F4F6] text-neutral-500 transition-colors hover:bg-neutral-200 hover:text-neutral-700 cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            {isGroupsTab ? (
              <form
                onSubmit={createGroupWithName}
                className="flex min-h-0 flex-1 flex-col"
              >
                <div className="border-b border-[#E2E8F0] px-4 py-3.5 sm:px-5 flex flex-col gap-3">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="chat-new-group-name"
                      className="font-plus-jakarta-sans text-[11px] font-bold uppercase tracking-[0.4px] text-neutral-500"
                    >
                      {t("groupNameLabel")}
                    </label>
                    <input
                      id="chat-new-group-name"
                      type="text"
                      value={newGroupName}
                      onChange={(e) => setNewGroupName(e.target.value)}
                      placeholder={t("groupNamePlaceholder")}
                      autoFocus
                      maxLength={60}
                      className="h-[42px] w-full rounded-[11px] border border-[#E8E6E2] bg-white px-3 font-plus-jakarta-sans text-xs text-[#121212] outline-none placeholder:text-[#121212]/50 focus:ring-1 focus:ring-[#FD640F] sm:text-sm"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="chat-new-group-rules"
                      className="font-plus-jakarta-sans text-[11px] font-bold uppercase tracking-[0.4px] text-neutral-500"
                    >
                      {t("groupRulesLabel")}
                    </label>
                    <textarea
                      id="chat-new-group-rules"
                      value={newGroupRules}
                      onChange={(e) => setNewGroupRules(e.target.value)}
                      placeholder={t("groupRulesPlaceholder")}
                      rows={2}
                      maxLength={500}
                      className="w-full resize-none rounded-[11px] border border-[#E8E6E2] bg-white px-3 py-2.5 font-plus-jakarta-sans text-xs text-[#121212] outline-none placeholder:text-[#121212]/50 focus:ring-1 focus:ring-[#FD640F] sm:text-sm"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsInviteOnlyGroup((prev) => !prev)}
                    className={cn(
                      "flex w-full items-start gap-3 rounded-[12px] border px-3 py-2.5 text-left transition-colors cursor-pointer",
                      isInviteOnlyGroup
                        ? "border-[#FFD6BD] bg-[#FFF1E8]"
                        : "border-[#E8E6E2] bg-[#F8FAFC]",
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full",
                        isInviteOnlyGroup
                          ? "bg-[#FD640F] text-white"
                          : "bg-white text-neutral-500 border border-neutral-200",
                      )}
                    >
                      {isInviteOnlyGroup ? (
                        <Lock className="size-3.5" />
                      ) : (
                        <Unlock className="size-3.5" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-plus-jakarta-sans text-xs font-bold text-[#121212]">
                        {t("privacyLabel")}:{" "}
                        {isInviteOnlyGroup
                          ? t("inviteOnlyLabel")
                          : t("publicGroupLabel")}
                      </span>
                      <span className="mt-0.5 block font-plus-jakarta-sans text-[11px] leading-snug text-neutral-500">
                        {isInviteOnlyGroup
                          ? t("inviteOnlyHint")
                          : t("publicGroupHint")}
                      </span>
                    </span>
                  </button>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <UserPlus className="size-3.5 shrink-0 text-[#FD640F]" />
                      <p className="font-plus-jakarta-sans text-[11px] font-bold uppercase tracking-[0.4px] text-neutral-500">
                        {t("addMembersLabel")}
                      </p>
                    </div>
                    <p className="shrink-0 font-plus-jakarta-sans text-[11px] font-semibold text-[#FD640F]">
                      {t("membersSelected", { count: selectedMemberIds.length })}
                    </p>
                  </div>

                  {selectedMembers.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {selectedMembers.map((member) => (
                        <button
                          key={`chip-${member.id}`}
                          type="button"
                          onClick={() => toggleGroupMember(member.id)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#FFD6BD] bg-[#FFF1E8] px-2 py-1 font-plus-jakarta-sans text-[11px] font-semibold text-[#A64008] cursor-pointer"
                        >
                          <span className="truncate max-w-[7rem]">{member.name}</span>
                          <X className="size-3 shrink-0" />
                        </button>
                      ))}
                    </div>
                  )}

                  <div className="flex h-[38px] items-center gap-2 rounded-[10px] border border-[#E8E6E2] bg-[#F8FAFC] px-3 focus-within:bg-white focus-within:ring-1 focus-within:ring-[#FD640F]">
                    <Search className="size-3.5 shrink-0 text-[#999999]" />
                    <input
                      type="text"
                      value={memberSearchQuery}
                      onChange={(e) => setMemberSearchQuery(e.target.value)}
                      placeholder={t("searchMembersPlaceholder")}
                      className="w-full bg-transparent font-plus-jakarta-sans text-xs text-[#121212] outline-none placeholder:text-[#121212]/50"
                    />
                  </div>
                  <p className="font-plus-jakarta-sans text-[11px] text-neutral-400">
                    {t("addMembersHint")}
                  </p>
                </div>

                <div className="min-h-0 flex-1 overflow-y-auto px-2 py-2 sm:px-3">
                  {memberPickerContacts.length > 0 ? (
                    <ul className="flex flex-col">
                      {memberPickerContacts.map((contact) => {
                        const isSelected = selectedMemberIds.includes(contact.id);
                        return (
                          <li key={contact.id}>
                            <button
                              type="button"
                              onClick={() => toggleGroupMember(contact.id)}
                              aria-pressed={isSelected}
                              className={cn(
                                "flex w-full items-center gap-3 rounded-[12px] px-2.5 py-2.5 text-left transition-colors cursor-pointer",
                                isSelected ? "bg-[#FFF1E8]" : "hover:bg-[#F8FAFC]",
                              )}
                            >
                              <div className="relative shrink-0">
                                <div
                                  className={cn(
                                    "flex size-11 items-center justify-center rounded-full text-xs font-bold",
                                    contact.avatarColor,
                                  )}
                                >
                                  {contact.initials}
                                </div>
                                {contact.isOnline && (
                                  <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-white bg-[#63A92E]" />
                                )}
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="truncate font-plus-jakarta-sans text-sm font-semibold text-[#121212]">
                                  {contact.name}
                                </p>
                                <p className="truncate font-plus-jakarta-sans text-xs text-neutral-500">
                                  {contact.role}
                                </p>
                              </div>
                              <span
                                className={cn(
                                  "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                                  isSelected
                                    ? "border-[#FD640F] bg-[#FD640F] text-white"
                                    : "border-neutral-300 bg-white text-transparent",
                                )}
                              >
                                <Check className="size-3" strokeWidth={3} />
                              </span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    <p className="px-3 py-6 text-center font-plus-jakarta-sans text-xs text-neutral-400">
                      {t("noMembersFound")}
                    </p>
                  )}

                  <div className="mt-3 border-t border-[#E2E8F0] px-1 pt-3">
                    <div className="mb-2 flex h-[38px] items-center gap-2 rounded-[10px] border border-[#E8E6E2] bg-[#F8FAFC] px-3 focus-within:bg-white focus-within:ring-1 focus-within:ring-[#FD640F]">
                      <Search className="size-3.5 shrink-0 text-[#999999]" />
                      <input
                        type="text"
                        value={newChatQuery}
                        onChange={(e) => setNewChatQuery(e.target.value)}
                        placeholder={t("newGroupSearchPlaceholder")}
                        className="w-full bg-transparent font-plus-jakarta-sans text-xs text-[#121212] outline-none placeholder:text-[#121212]/50"
                      />
                    </div>
                    <p className="mb-1 px-1.5 font-plus-jakarta-sans text-[11px] font-bold uppercase tracking-[0.4px] text-neutral-400">
                      {t("joinExistingHeading")}
                    </p>
                    {directoryGroups.length > 0 ? (
                      <ul className="flex flex-col">
                        {directoryGroups.map((group) => (
                          <li key={group.id}>
                            <button
                              type="button"
                              onClick={() => joinGroupFromDirectory(group)}
                              className="flex w-full items-center gap-3 rounded-[12px] px-2.5 py-2.5 text-left transition-colors hover:bg-[#F8FAFC] cursor-pointer"
                            >
                              <div
                                className={cn(
                                  "flex size-11 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                                  group.avatarColor,
                                )}
                              >
                                {group.initials}
                              </div>
                              <div className="min-w-0 flex-1">
                                <p className="truncate font-plus-jakarta-sans text-sm font-semibold text-[#121212]">
                                  {group.name}
                                </p>
                                <p className="truncate font-plus-jakarta-sans text-xs text-neutral-500">
                                  {group.description}
                                </p>
                              </div>
                              <Users className="size-4 shrink-0 text-neutral-400" />
                            </button>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="px-3 py-4 text-center font-plus-jakarta-sans text-xs text-neutral-400">
                        {t("noGroupsFound")}
                      </p>
                    )}
                  </div>
                </div>

                <div className="border-t border-[#E2E8F0] bg-white px-4 py-3 sm:px-5">
                  <button
                    type="submit"
                    disabled={!canCreateGroup}
                    className={cn(
                      "flex h-11 w-full items-center justify-center gap-2 rounded-[12px] font-plus-jakarta-sans text-sm font-bold transition-colors",
                      canCreateGroup
                        ? "bg-[#FD640F] text-white hover:bg-[#ea580c] cursor-pointer"
                        : "bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed",
                    )}
                  >
                    <UserPlus className="size-4 shrink-0" />
                    {t("createGroup")}
                  </button>
                </div>
              </form>
            ) : (
              <>
              <div className="border-b border-[#E2E8F0] px-4 py-3 sm:px-5">
                <div className="flex h-[42px] items-center gap-2 rounded-[11px] border border-[#E8E6E2] bg-white px-3 focus-within:ring-1 focus-within:ring-[#FD640F]">
                  <Search className="size-4 shrink-0 text-[#999999]" />
                  <input
                    type="text"
                    value={newChatQuery}
                    onChange={(e) => setNewChatQuery(e.target.value)}
                    placeholder={t("newChatSearchPlaceholder")}
                    autoFocus
                    className="w-full bg-transparent font-plus-jakarta-sans text-xs text-[#121212] outline-none placeholder:text-[#121212]/50 sm:text-sm"
                  />
                </div>
              </div>

            <div className="flex-1 overflow-y-auto px-2 py-2 sm:px-3">
              {directoryContacts.length > 0 ? (
                <ul className="flex flex-col">
                  {directoryContacts.map((contact) => (
                    <li key={contact.id}>
                      <button
                        type="button"
                        onClick={() => startConversationWithContact(contact)}
                        className="flex w-full items-center gap-3 rounded-[12px] px-2.5 py-2.5 text-left transition-colors hover:bg-[#F8FAFC] cursor-pointer"
                      >
                        <div className="relative shrink-0">
                          <div
                            className={cn(
                              "flex size-11 items-center justify-center rounded-full text-xs font-bold",
                              contact.avatarColor,
                            )}
                          >
                            {contact.initials}
                          </div>
                          {contact.isOnline && (
                            <span className="absolute bottom-0 right-0 size-2.5 rounded-full border-2 border-white bg-[#63A92E]" />
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="truncate font-plus-jakarta-sans text-sm font-semibold text-[#121212]">
                            {contact.name}
                          </p>
                          <p className="truncate font-plus-jakarta-sans text-xs text-neutral-500">
                            {contact.role}
                          </p>
                        </div>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="px-3 py-8 text-center font-plus-jakarta-sans text-xs text-neutral-400">
                  {t("noContactsFound")}
                </p>
              )}
            </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Group settings — name, rules, privacy, members */}
      {isGroupSettingsOpen && activeConversation?.type === "group" && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("groupSettingsTitle")}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
        >
          <button
            type="button"
            className="absolute inset-0 cursor-default"
            aria-label={t("close")}
            onClick={closeGroupSettings}
          />
          <form
            onSubmit={saveGroupSettings}
            className="relative z-10 flex max-h-[85vh] w-full max-w-md flex-col overflow-hidden rounded-t-[20px] bg-white shadow-2xl sm:rounded-[20px]"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] px-4 py-3.5 sm:px-5">
              <div className="min-w-0">
                <h2 className="font-manrope text-base font-bold text-[#121212]">
                  {t("groupSettingsTitle")}
                </h2>
                <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500">
                  {t("groupSettingsSubtitle")}
                </p>
              </div>
              <button
                type="button"
                onClick={closeGroupSettings}
                aria-label={t("close")}
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#F3F4F6] text-neutral-500 transition-colors hover:bg-neutral-200 hover:text-neutral-700 cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-4 py-3.5 sm:px-5 flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="chat-group-settings-name"
                  className="font-plus-jakarta-sans text-[11px] font-bold uppercase tracking-[0.4px] text-neutral-500"
                >
                  {t("groupNameLabel")}
                </label>
                <input
                  id="chat-group-settings-name"
                  type="text"
                  value={settingsGroupName}
                  onChange={(e) => setSettingsGroupName(e.target.value)}
                  placeholder={t("groupNamePlaceholder")}
                  maxLength={60}
                  disabled={!activeConversation.isOwnedByCurrentUser}
                  className="h-[42px] w-full rounded-[11px] border border-[#E8E6E2] bg-white px-3 font-plus-jakarta-sans text-xs text-[#121212] outline-none placeholder:text-[#121212]/50 focus:ring-1 focus:ring-[#FD640F] disabled:bg-[#F8FAFC] disabled:text-neutral-500 sm:text-sm"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="chat-group-settings-rules"
                  className="font-plus-jakarta-sans text-[11px] font-bold uppercase tracking-[0.4px] text-neutral-500"
                >
                  {t("groupRulesLabel")}
                </label>
                <textarea
                  id="chat-group-settings-rules"
                  value={settingsGroupRules}
                  onChange={(e) => setSettingsGroupRules(e.target.value)}
                  placeholder={t("groupRulesPlaceholder")}
                  rows={3}
                  maxLength={500}
                  disabled={!activeConversation.isOwnedByCurrentUser}
                  className="w-full resize-none rounded-[11px] border border-[#E8E6E2] bg-white px-3 py-2.5 font-plus-jakarta-sans text-xs text-[#121212] outline-none placeholder:text-[#121212]/50 focus:ring-1 focus:ring-[#FD640F] disabled:bg-[#F8FAFC] disabled:text-neutral-500 sm:text-sm"
                />
              </div>

              {activeConversation.isOwnedByCurrentUser ? (
                <button
                  type="button"
                  onClick={() => setSettingsIsPrivate((prev) => !prev)}
                  className={cn(
                    "flex w-full items-start gap-3 rounded-[12px] border px-3 py-2.5 text-left transition-colors cursor-pointer",
                    settingsIsPrivate
                      ? "border-[#FFD6BD] bg-[#FFF1E8]"
                      : "border-[#E8E6E2] bg-[#F8FAFC]",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full",
                      settingsIsPrivate
                        ? "bg-[#FD640F] text-white"
                        : "bg-white text-neutral-500 border border-neutral-200",
                    )}
                  >
                    {settingsIsPrivate ? (
                      <Lock className="size-3.5" />
                    ) : (
                      <Unlock className="size-3.5" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-plus-jakarta-sans text-xs font-bold text-[#121212]">
                      {t("privacyLabel")}:{" "}
                      {settingsIsPrivate
                        ? t("inviteOnlyLabel")
                        : t("publicGroupLabel")}
                    </span>
                    <span className="mt-0.5 block font-plus-jakarta-sans text-[11px] leading-snug text-neutral-500">
                      {settingsIsPrivate
                        ? t("inviteOnlyHint")
                        : t("publicGroupHint")}
                    </span>
                  </span>
                </button>
              ) : (
                <div
                  className={cn(
                    "flex w-full items-start gap-3 rounded-[12px] border px-3 py-2.5",
                    activeConversation.isPrivate
                      ? "border-[#FFD6BD] bg-[#FFF1E8]"
                      : "border-[#E8E6E2] bg-[#F8FAFC]",
                  )}
                >
                  <span
                    className={cn(
                      "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full",
                      activeConversation.isPrivate
                        ? "bg-[#FD640F] text-white"
                        : "bg-white text-neutral-500 border border-neutral-200",
                    )}
                  >
                    {activeConversation.isPrivate ? (
                      <Lock className="size-3.5" />
                    ) : (
                      <Unlock className="size-3.5" />
                    )}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-plus-jakarta-sans text-xs font-bold text-[#121212]">
                      {t("privacyLabel")}:{" "}
                      {activeConversation.isPrivate
                        ? t("inviteOnlyLabel")
                        : t("publicGroupLabel")}
                    </span>
                    <span className="mt-0.5 block font-plus-jakarta-sans text-[11px] leading-snug text-neutral-500">
                      {activeConversation.isPrivate
                        ? t("inviteOnlyHint")
                        : t("publicGroupHint")}
                    </span>
                  </span>
                </div>
              )}

              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-plus-jakarta-sans text-[11px] font-bold uppercase tracking-[0.4px] text-neutral-500">
                    {t("currentMembersLabel")}
                  </p>
                  {activeConversation.isOwnedByCurrentUser && (
                    <button
                      type="button"
                      onClick={() => {
                        closeGroupSettings();
                        openAddMembersPanel();
                      }}
                      className="inline-flex items-center gap-1 font-plus-jakarta-sans text-[11px] font-bold text-[#FD640F] transition-colors hover:text-[#ea580c] cursor-pointer"
                    >
                      <UserPlus className="size-3.5" />
                      {t("addMembersLabel")}
                    </button>
                  )}
                </div>

                <ul className="flex flex-col gap-1">
                  <li className="flex items-center gap-3 rounded-[12px] px-2.5 py-2">
                    <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#FD640F] text-xs font-bold text-white">
                      {currentUser.initials}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-plus-jakarta-sans text-sm font-semibold text-[#121212]">
                        {currentUser.name}{" "}
                        <span className="font-normal text-neutral-400">
                          ({t("youLabel")})
                        </span>
                      </p>
                      {activeConversation.isOwnedByCurrentUser && (
                        <p className="font-plus-jakarta-sans text-[11px] text-[#FD640F]">
                          {t("ownerLabel")}
                        </p>
                      )}
                    </div>
                  </li>
                  {currentGroupMembers.map((member) => (
                    <li
                      key={member.id}
                      className="flex items-center gap-3 rounded-[12px] px-2.5 py-2"
                    >
                      <div
                        className={cn(
                          "flex size-10 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                          member.avatarColor,
                        )}
                      >
                        {member.initials}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-plus-jakarta-sans text-sm font-semibold text-[#121212]">
                          {member.name}
                        </p>
                        <p className="truncate font-plus-jakarta-sans text-xs text-neutral-500">
                          {member.role}
                        </p>
                      </div>
                      {activeConversation.isOwnedByCurrentUser && (
                        <button
                          type="button"
                          onClick={() => removeMemberFromActiveGroup(member.id)}
                          title={t("removeMember")}
                          aria-label={t("removeMember")}
                          className="flex size-8 shrink-0 items-center justify-center rounded-full text-neutral-400 transition-colors hover:bg-red-50 hover:text-red-500 cursor-pointer"
                        >
                          <Trash2 className="size-3.5" />
                        </button>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {activeConversation.isOwnedByCurrentUser && (
              <div className="border-t border-[#E2E8F0] bg-white px-4 py-3 sm:px-5">
                <button
                  type="submit"
                  disabled={!settingsGroupName.trim()}
                  className={cn(
                    "flex h-11 w-full items-center justify-center gap-2 rounded-[12px] font-plus-jakarta-sans text-sm font-bold transition-colors",
                    settingsGroupName.trim()
                      ? "bg-[#FD640F] text-white hover:bg-[#ea580c] cursor-pointer"
                      : "bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed",
                  )}
                >
                  <Check className="size-4 shrink-0" />
                  {t("saveGroupSettings")}
                </button>
              </div>
            )}
          </form>
        </div>
      )}

      {/* Add members to an existing group */}
      {isAddMembersOpen && activeConversation?.type === "group" && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t("addMembersTitle")}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 sm:items-center sm:p-4"
        >
          <button
            type="button"
            className="absolute inset-0 cursor-default"
            aria-label={t("close")}
            onClick={closeAddMembersPanel}
          />
          <form
            onSubmit={addMembersToActiveGroup}
            className="relative z-10 flex max-h-[85vh] w-full max-w-md flex-col overflow-hidden rounded-t-[20px] bg-white shadow-2xl sm:rounded-[20px]"
          >
            <div className="flex items-start justify-between gap-3 border-b border-[#E2E8F0] px-4 py-3.5 sm:px-5">
              <div className="min-w-0">
                <h2 className="font-manrope text-base font-bold text-[#121212]">
                  {t("addMembersTitle")}
                </h2>
                <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500">
                  {t("addMembersSubtitle")}
                </p>
              </div>
              <button
                type="button"
                onClick={closeAddMembersPanel}
                aria-label={t("close")}
                className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#F3F4F6] text-neutral-500 transition-colors hover:bg-neutral-200 hover:text-neutral-700 cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="border-b border-[#E2E8F0] px-4 py-3 sm:px-5">
              <div className="flex h-[42px] items-center gap-2 rounded-[11px] border border-[#E8E6E2] bg-white px-3 focus-within:ring-1 focus-within:ring-[#FD640F]">
                <Search className="size-4 shrink-0 text-[#999999]" />
                <input
                  type="text"
                  value={addMemberSearchQuery}
                  onChange={(e) => setAddMemberSearchQuery(e.target.value)}
                  placeholder={t("searchMembersPlaceholder")}
                  autoFocus
                  className="w-full bg-transparent font-plus-jakarta-sans text-xs text-[#121212] outline-none placeholder:text-[#121212]/50 sm:text-sm"
                />
              </div>
              <p className="mt-2 font-plus-jakarta-sans text-[11px] font-semibold text-[#FD640F]">
                {t("membersSelected", { count: addMemberIds.length })}
              </p>
            </div>

            <div className="min-h-0 flex-1 overflow-y-auto px-2 py-2 sm:px-3">
              {addMemberPickerContacts.length > 0 ? (
                <ul className="flex flex-col">
                  {addMemberPickerContacts.map((contact) => {
                    const isSelected = addMemberIds.includes(contact.id);
                    return (
                      <li key={contact.id}>
                        <button
                          type="button"
                          onClick={() => toggleAddMember(contact.id)}
                          aria-pressed={isSelected}
                          className={cn(
                            "flex w-full items-center gap-3 rounded-[12px] px-2.5 py-2.5 text-left transition-colors cursor-pointer",
                            isSelected ? "bg-[#FFF1E8]" : "hover:bg-[#F8FAFC]",
                          )}
                        >
                          <div
                            className={cn(
                              "flex size-11 shrink-0 items-center justify-center rounded-full text-xs font-bold",
                              contact.avatarColor,
                            )}
                          >
                            {contact.initials}
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="truncate font-plus-jakarta-sans text-sm font-semibold text-[#121212]">
                              {contact.name}
                            </p>
                            <p className="truncate font-plus-jakarta-sans text-xs text-neutral-500">
                              {contact.role}
                            </p>
                          </div>
                          <span
                            className={cn(
                              "flex size-5 shrink-0 items-center justify-center rounded-full border transition-colors",
                              isSelected
                                ? "border-[#FD640F] bg-[#FD640F] text-white"
                                : "border-neutral-300 bg-white text-transparent",
                            )}
                          >
                            <Check className="size-3" strokeWidth={3} />
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="px-3 py-8 text-center font-plus-jakarta-sans text-xs text-neutral-400">
                  {t("noMembersFound")}
                </p>
              )}
            </div>

            <div className="border-t border-[#E2E8F0] bg-white px-4 py-3 sm:px-5">
              <button
                type="submit"
                disabled={addMemberIds.length === 0}
                className={cn(
                  "flex h-11 w-full items-center justify-center gap-2 rounded-[12px] font-plus-jakarta-sans text-sm font-bold transition-colors",
                  addMemberIds.length > 0
                    ? "bg-[#FD640F] text-white hover:bg-[#ea580c] cursor-pointer"
                    : "bg-[#E2E8F0] text-[#94A3B8] cursor-not-allowed",
                )}
              >
                <UserPlus className="size-4 shrink-0" />
                {t("addSelectedMembers")}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default ChatInterface;

