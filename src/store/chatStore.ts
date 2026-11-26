import { create } from "zustand";
import type { Attachment, ChatMessage, QuestionAnswer } from "../chat/types";
import { createUserMessage, createAssistantPlaceholder } from "../chat/types";
import type { LLMMessage } from "../providers/types";
import { attachmentFileCache } from "../chat/attachments/fileCache";

type StoreMessage = ChatMessage;

export interface PendingApproval {
  toolName: string;
  label?: string;
  args: Record<string, unknown>;
}

interface ChatStore {
  messages: StoreMessage[];
  modelHistory: LLMMessage[];
  /** Files queued for the next message (parsed in the browser). */
  attachments: Attachment[];
  isLoading: boolean;
  error: string | null;
  currentToolName: string | null;
  activeToolLabel: string | null;
  activeQuestions: Record<string, unknown>[] | null;
  pendingApproval: PendingApproval | null;
  /**
   * MCP servers enabled for the current conversation. Ephemeral: never
   * persisted and reset by `clearMessages` (a new conversation starts with none).
   */
  enabledMcpServerIds: string[];
  toggleMcpServer: (id: string) => void;
  addUserMessage: (
    text: string,
    attachments?: Attachment[],
    questionAnswers?: QuestionAnswer[]
  ) => ChatMessage;
  addAttachment: (attachment: Attachment) => void;
  updateAttachment: (id: string, patch: Partial<Attachment>) => void;
  removeAttachment: (id: string) => void;
  clearAttachments: () => void;
  addAssistantPlaceholder: () => ChatMessage;
  appendToken: (messageId: string, token: string) => void;
  appendReasoning: (messageId: string, token: string) => void;
  finalizeMessage: (messageId: string, content: string, toolCalls?: ChatMessage["toolCalls"]) => void;
  setThinking: (messageId: string, thinking: boolean) => void;
  setCurrentTool: (toolName: string | null) => void;
  addToolStatusMessage: (name: string, label?: string) => void;
  markLastToolDone: () => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  setActiveQuestions: (questions: Record<string, unknown>[] | null) => void;
  setPendingApproval: (approval: PendingApproval | null) => void;
  setModelHistory: (messages: LLMMessage[]) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  messages: [],
  modelHistory: [],
  attachments: [],
  isLoading: false,
  error: null,
  currentToolName: null,
  activeToolLabel: null,
  activeQuestions: null,
  pendingApproval: null,
  enabledMcpServerIds: [],

  toggleMcpServer: (id) =>
    set((s) => ({
      enabledMcpServerIds: s.enabledMcpServerIds.includes(id)
        ? s.enabledMcpServerIds.filter((x) => x !== id)
        : [...s.enabledMcpServerIds, id],
    })),

  addUserMessage: (text, attachments, questionAnswers) => {
    const msg = createUserMessage(text, attachments, questionAnswers);
    set((s) => ({ messages: [...s.messages, msg] }));
    return msg;
  },

  addAttachment: (attachment) => {
    set((s) => ({ attachments: [...s.attachments, attachment] }));
  },

  updateAttachment: (id, patch) => {
    set((s) => ({
      attachments: s.attachments.map((a) => (a.id === id ? { ...a, ...patch } : a)),
    }));
  },

  removeAttachment: (id) => {
    set((s) => ({ attachments: s.attachments.filter((a) => a.id !== id) }));
  },

  clearAttachments: () => set({ attachments: [] }),

  addAssistantPlaceholder: () => {
    const msg = createAssistantPlaceholder();
    set((s) => ({ messages: [...s.messages, msg] }));
    return msg;
  },

  appendToken: (messageId, token) => {
    set((s) => ({
      messages: s.messages.map((m) =>
        m.role === "assistant" && m.id === messageId
          ? { ...m, content: m.content + token }
          : m
      ),
    }));
  },

  appendReasoning: (messageId, token) => {
    set((s) => ({
      messages: s.messages.map((m) =>
        m.role === "assistant" && m.id === messageId
          ? { ...m, reasoning: (m.reasoning || "") + token, isThinking: true }
          : m
      ),
    }));
  },

  finalizeMessage: (messageId, content, toolCalls) => {
    set((s) => ({
      messages: s.messages.map((m) =>
        m.role === "assistant" && m.id === messageId
          ? { ...m, content, toolCalls, isStreaming: false, isThinking: false }
          : m
      ),
    }));
  },

  setThinking: (messageId, thinking) => {
    set((s) => ({
      messages: s.messages.map((m) =>
        m.role === "assistant" && m.id === messageId
          ? { ...m, isThinking: thinking }
          : m
      ),
    }));
  },

  setCurrentTool: (toolName) => set({ currentToolName: toolName }),

  addToolStatusMessage: (_name, label) => {
    set({ activeToolLabel: label || _name });
  },

  markLastToolDone: () => {
    // Tool indicator stays visible until isLoading becomes false
  },

  setLoading: (loading) => {
    set({ isLoading: loading, activeToolLabel: loading ? null : null });
  },

  setError: (error) => set({ error }),

  setActiveQuestions: (questions) => set({ activeQuestions: questions }),

  setPendingApproval: (approval) => set({ pendingApproval: approval }),

  setModelHistory: (messages) => set({ modelHistory: messages }),

  clearMessages: () => {
    attachmentFileCache.clear();
    set({
      messages: [],
      modelHistory: [],
      attachments: [],
      isLoading: false,
      error: null,
      currentToolName: null,
      activeToolLabel: null,
      activeQuestions: null,
      pendingApproval: null,
      enabledMcpServerIds: [],
    });
  },
}));
