import { useState, useRef, useEffect, useLayoutEffect, useCallback } from "react";
import { useChatStore } from "../../store/chatStore";
import type { ProviderConfig } from "../../store/settingsStore";
import { useChat } from "../../chat/useChat";
import { useOfficeReady, getHost } from "../../office";
import { buildDocState, buildUserSelection } from "../../tools";
import { debugLog, formatDebugLogs } from "../../lib/debugLog";
import { getPresetInfo, getEffectiveConfigState, getConfigSourceState } from "../../lib/effectiveConfig";
import { readManagedBootstrap } from "../../lib/managedConfig";
import { APP_VERSION, BUILD_ID } from "../../lib/buildInfo";
import { syncChatInputScroll } from "../../lib/chatInputScroll";
import { isNearBottom, startSmoothFollow } from "../../lib/scroll";
import type { QuestionAnswer } from "../../chat/types";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import TextareaAutosize from "react-textarea-autosize";
import { Markdown } from "./Markdown";
import QuestionCard from "./QuestionCard";
import { QuestionAnswers } from "./QuestionAnswers";
import ApprovalCard from "./ApprovalCard";
import TodoPanel from "./TodoPanel";
import { AttachmentQueue } from "./AttachmentQueue";
import { AddMenu } from "./AddMenu";
import { useSkillsStore } from "../../store/skillsStore";
import { availableSkills } from "../../chat/skills/availability";
import { parseSkillInvocation } from "../../chat/skills/invoke";
import { useAttachments } from "./useAttachments";
import { useFileDrop } from "./useFileDrop";
import { ATTACHMENT_ACCEPT } from "../../chat/attachments/config";
import { ArrowDown, Copy, Loader2, Paperclip, Square } from "lucide-react";
import logoUrl from "../../assets/logo.svg";

const EMPTY_STATE_COPY: Record<ReturnType<typeof getHost>, { title: string; hint: string }> = {
  word: {
    title: "Write, edit, or format this document.",
    hint: "Just describe what you want.",
  },
  excel: {
    title: "Analyze, write, or format your data.",
    hint: "Just describe what you want.",
  },
  powerpoint: {
    title: "Build, edit, or polish your slides.",
    hint: "Just describe what you want.",
  },
};

/** Extract the slug fragment from a bare `/slug` input, else null. */
function parseSlashQuery(value: string): string | null {
  const match = /^\/([a-z0-9-]*)$/i.exec(value);
  return match ? match[1] : null;
}

/** The chat input grows up to this many lines, then scrolls. */
const MAX_INPUT_LINES = 4;

/** Impure timing helper kept out of the component body. */
const now = () => performance.now();

function formatConversation(
  messages: ReturnType<typeof useChatStore.getState>["messages"],
  config: ProviderConfig,
  managed: boolean,
  sso: boolean
): string {
  const lines: string[] = [];

  let userCount = 0;
  let assistantCount = 0;

  for (const msg of messages) {
    if (msg.role === "user") userCount++;
    else if (msg.role === "assistant") assistantCount++;
  }

  lines.push("# OpenDocBot Debug Export");
  lines.push("");
  lines.push("| Metric | Value |");
  lines.push("|---|---|");
  lines.push(`| Version | v${APP_VERSION} |`);
  lines.push(`| Build | ${BUILD_ID} |`);
  lines.push(`| Managed | ${managed} |`);
  lines.push(`| SSO | ${sso} |`);
  lines.push(`| Provider | ${config.providerId} |`);
  lines.push(`| Preset | ${getPresetInfo(config).presetId} |`);
  const headerNames = Object.keys(config.customHeaders ?? {})
    .map((k) => k.trim())
    .filter(Boolean);
  lines.push(`| Custom Headers | ${headerNames.length > 0 ? headerNames.join(", ") : "none"} |`);
  lines.push(`| Messages | ${messages.length} |`);
  lines.push(`| User messages | ${userCount} |`);
  lines.push(`| Assistant messages | ${assistantCount} |`);
  lines.push("");
  lines.push("---");
  lines.push("");

  const debugSection = formatDebugLogs();
  if (debugSection) {
    lines.push(debugSection);
    lines.push("");
    lines.push("---");
    lines.push("");
  }

  for (const msg of messages) {
    const roleLabel = msg.role === "user" ? "## User" : "## Assistant";
    const ts = new Date(msg.timestamp).toISOString();

    lines.push(`${roleLabel} \`${ts}\``);
    lines.push("");

    if ("reasoning" in msg && msg.reasoning) {
      lines.push("<details>");
      lines.push("<summary>Reasoning</summary>");
      lines.push("");
      lines.push(msg.reasoning);
      lines.push("");
      lines.push("</details>");
      lines.push("");
    }

    if (msg.content) {
      lines.push(msg.content);
      lines.push("");
    }

    if ("toolCalls" in msg && msg.toolCalls && msg.toolCalls.length > 0) {
      lines.push("**Tool calls:**");
      for (const tc of msg.toolCalls) {
        let argsStr = "";
        try {
          const args = tc.function.arguments ? JSON.parse(tc.function.arguments) : {};
          argsStr = JSON.stringify(args);
          if (argsStr.length > 200) argsStr = argsStr.slice(0, 200) + "…";
        } catch { /* ignore */ }
        lines.push(`- \`${tc.function.name}\` ${argsStr}`);
      }
      lines.push("");
    }

    if (!msg.content && (!("toolCalls" in msg) || !msg.toolCalls || msg.toolCalls.length === 0)) {
      lines.push("*(no content)*");
      lines.push("");
    }
  }

  return lines.join("\n").trim();
}

export function ChatPanel() {
  const [input, setInput] = useState("");
  const { messages, isLoading, error, activeToolLabel, activeQuestions, setActiveQuestions, pendingApproval } = useChatStore();
  const { sendMessage, stopMessage, resolveApproval } = useChat();
  const { setLoading } = useChatStore();
  const skills = useSkillsStore((s) => s.skills);
  const hostSkills = availableSkills(skills, getHost());
  const scrollRef = useRef<HTMLDivElement>(null);
  const followRef = useRef<{ stop: () => void } | null>(null);
  const stickToBottomRef = useRef(true);
  const lastScrollTopRef = useRef(0);
  const latestMessageIdRef = useRef<string | null>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const mirrorRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const officeReady = useOfficeReady();
  const { attachments, addFiles } = useAttachments();
  const { isDragging, handlers } = useFileDrop(addFiles);
  const [copied, setCopied] = useState(false);
  const [expandedReasoning, setExpandedReasoning] = useState<Set<string>>(new Set());
  const [answers, setAnswers] = useState<Record<number, string | null>>({});
  const [stopHover, setStopHover] = useState(false);
  const [highlightedSkill, setHighlightedSkill] = useState(0);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const [lastSeenMessageId, setLastSeenMessageId] = useState<string | null>(null);

  // `/slug` autocomplete: shown while the input is exactly a slash command.
  const slashQuery = parseSlashQuery(input);
  const skillSuggestions =
    slashQuery !== null
      ? hostSkills.filter((s) => s.slug.includes(slashQuery.toLowerCase()))
      : [];
  const showSkillPicker = skillSuggestions.length > 0;
  const highlightedIndex = Math.min(highlightedSkill, skillSuggestions.length - 1);
  // True when the input is a valid `/slug` command → the command prefix is
  // painted green to signal that a skill will be used.
  const skillCommandActive = parseSkillInvocation(input, hostSkills) !== null;
  const skillCommandPrefix = skillCommandActive
    ? (/^\/[a-z0-9-]+/i.exec(input)?.[0] ?? "")
    : "";

  const hasReadyAttachments = attachments.some((a) => a.status === "ready");
  const isExtractingAttachments = attachments.some(
    (a) => a.status === "extracting" || a.status === "ocr"
  );

  const lastMessageId = messages[messages.length - 1]?.id ?? null;
  const showJumpToLatest = messages.length > 0 && !isAtBottom;
  const hasNewMessages =
    lastMessageId !== null && lastMessageId !== lastSeenMessageId;

  const stopAutoFollow = useCallback(() => {
    followRef.current?.stop();
    followRef.current = null;
  }, []);

  const startAutoFollow = useCallback(() => {
    const el = scrollRef.current;
    if (!el || followRef.current) return;
    stickToBottomRef.current = true;
    followRef.current = startSmoothFollow(el, () => {
      followRef.current = null;
      setIsAtBottom(true);
      setLastSeenMessageId(latestMessageIdRef.current);
    });
  }, []);

  const handleViewportScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const previous = lastScrollTopRef.current;
    lastScrollTopRef.current = el.scrollTop;

    if (followRef.current) {
      if (el.scrollTop < previous) {
        stopAutoFollow();
        stickToBottomRef.current = false;
        setIsAtBottom(false);
      }
      return;
    }

    const atBottom = isNearBottom(el);
    stickToBottomRef.current = atBottom;
    setIsAtBottom(atBottom);
    if (atBottom) {
      setLastSeenMessageId(messages[messages.length - 1]?.id ?? null);
    }
  }, [messages, stopAutoFollow]);

  const jumpToLatest = useCallback(() => {
    stickToBottomRef.current = true;
    setLastSeenMessageId(messages[messages.length - 1]?.id ?? null);
    setIsAtBottom(true);
    startAutoFollow();
  }, [messages, startAutoFollow]);

  useLayoutEffect(() => {
    latestMessageIdRef.current = messages[messages.length - 1]?.id ?? null;
    if (messages.length === 0) {
      stopAutoFollow();
      return;
    }
    if (stickToBottomRef.current) {
      startAutoFollow();
    }
  }, [messages, activeQuestions, startAutoFollow, stopAutoFollow]);

  useEffect(() => () => stopAutoFollow(), [stopAutoFollow]);

  useEffect(() => {
    debugLog("info", `isLoading → ${isLoading}`);
  }, [isLoading]);

  // Keep the transparent highlight mirror aligned after the autosizer has
  // adjusted the textarea height. Runs after every input change, including
  // programmatic ones (e.g. `/slug` insertion).
  useLayoutEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    syncChatInputScroll(el, mirrorRef.current);
  }, [input]);

  async function handleCopy() {
    const text = formatConversation(
      messages,
      getEffectiveConfigState(),
      getConfigSourceState() === "managed",
      readManagedBootstrap().sso
    );
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  }

  async function handleSend(options?: {
    textOverride?: string;
    questionAnswers?: QuestionAnswer[];
  }) {
    const text = (options?.textOverride ?? input).trim();
    const ready = attachments.filter((a) => a.status === "ready");
    if ((!text && ready.length === 0) || isLoading) return;

    setInput("");
    setLoading(true);
    setActiveQuestions(null);
    setAnswers({});
    stickToBottomRef.current = true;
    setIsAtBottom(true);
    debugLog("info", `Send: "${text.slice(0, 80)}${text.length > 80 ? "..." : ""}"`);

    let docState = "";
    const t0 = now();
    try {
      debugLog("info", "buildDocState: starting...");
      const state = await buildDocState();
      const selection = await buildUserSelection();
      docState = [state, selection].filter(Boolean).join("\n\n");
      const elapsed = Math.round(now() - t0);
      debugLog("info", `buildDocState: done (${elapsed}ms, ${docState.length} chars)`);
    } catch (err) {
      debugLog("warn", `buildDocState: failed — ${(err as Error).message}`);
    }

    try {
      await sendMessage(
        text,
        docState || undefined,
        ready.length > 0 ? ready : undefined,
        options?.questionAnswers
      );
    } catch { /* errors surfaced via store */ } finally {
      debugLog("info", "handleSend: finally → setLoading(false)");
      setLoading(false);
    }
  }

  function sendAnswers() {
    if (!activeQuestions || activeQuestions.length === 0) return;
    const answered = Object.values(answers).filter(a => a).length;
    if (answered < activeQuestions.length) return;
    const lines = activeQuestions.map((aq, i) => `[${aq.header}] ${answers[i] || ""}`);
    const questionAnswers = activeQuestions.map((aq, i) => ({
      header: String(aq.header ?? ""),
      answer: answers[i] || "",
    }));
    handleSend({ textOverride: lines.join("; "), questionAnswers });
  }

  function toggleReasoning(id: string) {
    setExpandedReasoning((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function applySkill(slug: string) {
    setInput(`/${slug} `);
    setHighlightedSkill(0);
    inputRef.current?.focus();
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (showSkillPicker) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setHighlightedSkill((h) => Math.min(h + 1, skillSuggestions.length - 1));
        return;
      }
      if (e.key === "ArrowUp") {
        e.preventDefault();
        setHighlightedSkill((h) => Math.max(h - 1, 0));
        return;
      }
      if (e.key === "Enter" || e.key === "Tab") {
        e.preventDefault();
        applySkill(skillSuggestions[highlightedIndex].slug);
        return;
      }
    }
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }

  if (!officeReady) {
    return (
      <div className="flex items-center justify-center h-full font-mono text-xs text-muted-foreground">
        <span className="text-primary mr-2">❯</span>initializing<span className="terminal-cursor" />
      </div>
    );
  }

  return (
    <div className="relative flex flex-col h-full" {...handlers}>
      {isDragging && (
        <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center bg-background/70">
          <div className="animate-in fade-in zoom-in-95 border-2 border-dashed border-primary/60 bg-card px-6 py-4 font-mono text-xs text-primary duration-150">
            Drop files to attach
          </div>
        </div>
      )}

      <AttachmentQueue />

      <div className="relative flex-1 min-h-0">
        <ScrollArea
          className="h-full"
          viewportRef={scrollRef}
          onViewportScroll={handleViewportScroll}
        >
        {messages.length > 0 && (
          <div className="flex justify-end p-2">
            <Button
              variant="ghost"
              size="sm"
              onClick={handleCopy}
              className="h-7 text-[11px] gap-1.5"
            >
              {copied ? (
                <span className="text-primary">Copied!</span>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  Copy
                </>
              )}
            </Button>
          </div>
        )}

        <div className={`p-3 space-y-3 ${messages.length === 0 ? "h-full flex flex-col justify-center" : ""}`}>
          {messages.length === 0 && (() => {
            const copy = EMPTY_STATE_COPY[getHost()];
            return (
            <div className="text-center text-xs text-muted-foreground font-mono">
              <p className="mb-2 flex justify-center">
                <img src={logoUrl} alt="OpenDocBot" className="h-8 w-auto" />
              </p>
              <p className="mb-1 text-foreground text-center">{copy.title}</p>
              <p className="mt-1">{copy.hint}</p>
              <p className="mt-3 text-muted-foreground/60">_</p>
            </div>
            );
          })()}

          {messages.map((msg) => {
            const reasoning = "reasoning" in msg ? msg.reasoning : undefined;
            const isReasoningExpanded = expandedReasoning.has(msg.id);
            const hasContent = !!msg.content;
            const hasToolCalls = "toolCalls" in msg && msg.toolCalls && msg.toolCalls.length > 0;
            const hasAttachments = !!msg.attachments && msg.attachments.length > 0;
            const hasQuestionAnswers = !!msg.questionAnswers && msg.questionAnswers.length > 0;
            // One indicator covers both "waiting for the first token" and
            // "reasoning is streaming", so the thinking state never jumps from
            // the inline `_thinking` placeholder to a differently styled button.
            const showReasoning = !!reasoning || (msg.isThinking && !hasContent && !hasToolCalls);

            return (
              <div
                className={`flex ${msg.role === "user" ? "justify-start" : "justify-start"}`}
                key={msg.id}
              >
                <div className="max-w-full w-full">
                  {showReasoning && (
                    <div className="mb-1">
                      <button
                        onClick={() => toggleReasoning(msg.id)}
                        className={`font-mono text-[11px] px-1.5 py-0.5 border transition-colors ${
                          isReasoningExpanded
                            ? "bg-accent border-border text-accent-foreground"
                            : "bg-transparent border-transparent text-muted-foreground hover:bg-accent hover:border-border"
                        } ${!hasContent && !hasToolCalls ? "animate-pulse" : ""}`}
                      >
                        <span className="text-primary mr-1 select-none">
                          {!hasContent && !hasToolCalls ? ">" : isReasoningExpanded ? "v" : ">"}
                        </span>
                        {!hasContent && !hasToolCalls ? "thinking" : "reasoning"}
                      </button>
                      {isReasoningExpanded && reasoning && (
                        <div className="mt-1 border border-border border-l-2 border-l-primary bg-muted/30 p-2 font-mono text-[11px] text-muted-foreground whitespace-pre-wrap max-h-60 overflow-y-auto">
                          {reasoning}
                        </div>
                      )}
                    </div>
                  )}
                  {(hasContent || hasToolCalls || hasAttachments) && (
                    <div
                      className={`font-mono text-sm break-words ${
                        msg.role === "user"
                          ? `whitespace-pre-wrap text-foreground ${
                              hasQuestionAnswers ? "" : "border-l-2 border-l-primary pl-2.5 py-0.5"
                            }`
                          : "text-foreground"
                      }`}
                    >
                      {msg.role === "user" ? (
                        <>
                          {hasContent && !hasQuestionAnswers && (
                            <span className="text-primary select-none mr-1.5">❯</span>
                          )}
                          {hasQuestionAnswers ? (
                            <QuestionAnswers answers={msg.questionAnswers!} />
                          ) : (
                            msg.content
                          )}
                          {hasAttachments && (
                            <div className="mt-1 flex flex-wrap gap-x-2.5 gap-y-0.5">
                              {msg.attachments!.map((a) => (
                                <span
                                  key={a.id}
                                  className="inline-flex items-center gap-1 text-[11px] text-muted-foreground"
                                  title={a.name}
                                >
                                  <Paperclip className="w-3 h-3 shrink-0 text-primary/80" />
                                  <span className="max-w-[18rem] truncate">{a.name}</span>
                                  {a.meta?.pages ? (
                                    <span className="text-muted-foreground/60">· {a.meta.pages}p</span>
                                  ) : null}
                                </span>
                              ))}
                            </div>
                          )}
                        </>
                      ) : hasContent ? (
                        <Markdown content={msg.content!} />
                      ) : (
                        ""
                      )}
                      {hasToolCalls && (
                        <div className="mt-1 space-y-0.5 text-[11px] text-muted-foreground">
                          {msg.toolCalls!.map((tc, i) => (
                            <div key={i} className="flex items-center gap-1.5">
                              <span className="text-primary select-none">$</span>
                              <span>{tc.function.name}</span>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {activeQuestions && activeQuestions.length > 0 && (
          <div className="px-3 pb-3 space-y-3">
            {activeQuestions.map((q, qi) => (
              <QuestionCard
                key={qi}
                question={q.question as string || ""}
                header={q.header as string || ""}
                options={(q.options as Array<{ label: string; description: string }>) || []}
                multiSelect={q.multiSelect as boolean || false}
                onSelect={(answer: string | null) => {
                  setAnswers(prev => ({ ...prev, [qi]: answer }));
                }}
                onSubmit={sendAnswers}
              />
            ))}
            {(() => {
              const total = activeQuestions.length;
              const answered = Object.values(answers).filter(a => a).length;
              const allAnswered = answered >= total;

              return (
                <button
                  onClick={sendAnswers}
                  disabled={!allAnswered}
                  className="w-full py-2 px-3 bg-primary text-primary-foreground font-mono text-sm font-semibold uppercase tracking-wider disabled:opacity-40"
                >
                  {allAnswered
                    ? "Send answers"
                    : `Answer all questions (${answered}/${total})`}
                </button>
              );
            })()}
          </div>
        )}
        </ScrollArea>

        {showJumpToLatest && (
          <button
            type="button"
            onClick={jumpToLatest}
            aria-label={
              hasNewMessages
                ? "New messages. Scroll to latest"
                : "Scroll to latest messages"
            }
            title={hasNewMessages ? "New messages" : "Scroll to latest"}
            className="absolute bottom-2 right-3 z-20 flex h-8 w-8 items-center justify-center border border-primary/40 bg-card p-0 text-primary shadow-md transition-colors hover:border-primary/70 hover:bg-muted"
          >
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            {hasNewMessages && (
              <span
                className="absolute right-1 top-1 h-1.5 w-1.5 bg-primary"
                aria-hidden="true"
              />
            )}
          </button>
        )}
      </div>

      {pendingApproval && (
        <div className="border-t bg-card px-3 py-3">
          <ApprovalCard
            approval={pendingApproval}
            onApprove={() => resolveApproval(true)}
            onReject={() => resolveApproval(false)}
          />
        </div>
      )}

      <TodoPanel />

      {activeToolLabel && (
        <div className="flex items-center gap-2 px-3 py-1.5 font-mono text-xs border-t bg-muted/50">
          <span
            className="inline-block w-2 h-2 bg-primary shrink-0"
            style={{
              animation: "toolPulse 0.8s ease-in-out infinite",
              boxShadow: "0 0 4px rgba(34, 197, 94, 0.5)",
            }}
          />
          <span className="text-primary select-none">$</span>
          <span className="text-muted-foreground">{activeToolLabel}</span>
        </div>
      )}
      <style>{`@keyframes toolPulse { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }`}</style>

      {error && (
        <div className="px-3 py-2 font-mono text-xs text-destructive bg-destructive/10 border-t border-destructive/30">
          <span className="mr-1.5 select-none">✕</span>
          {error}
        </div>
      )}

      <div className="border-t p-3 bg-muted/20">
        {showSkillPicker && (
          <div className="mb-1.5 max-h-40 overflow-y-auto border border-border bg-card font-mono text-xs shadow-lg">
            {skillSuggestions.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  applySkill(s.slug);
                }}
                className={`flex w-full items-baseline gap-2 px-2.5 py-1.5 text-left ${
                  i === highlightedIndex ? "bg-accent text-accent-foreground" : ""
                }`}
              >
                <span className="shrink-0 text-primary">/{s.slug}</span>
                <span className="min-w-0 truncate text-muted-foreground">{s.description}</span>
              </button>
            ))}
          </div>
        )}
        <div className="flex items-center gap-2 font-mono">
          <AddMenu disabled={isLoading} onAttachFile={() => fileInputRef.current?.click()} />
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept={ATTACHMENT_ACCEPT}
            className="hidden"
            onChange={(e) => {
              const files = Array.from(e.target.files ?? []);
              if (files.length > 0) addFiles(files);
              e.target.value = "";
            }}
          />
          <div className="relative min-w-0 flex-1">
            {/* Mirror layer: paints the visible text; only the `/slug` prefix is
                green. The textarea itself is transparent (caret kept visible). */}
            <div
              ref={mirrorRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden whitespace-pre-wrap break-words px-0 py-2 font-mono text-sm"
            >
              {skillCommandPrefix ? (
                <>
                  <span className="text-primary">{skillCommandPrefix}</span>
                  <span className="text-foreground">{input.slice(skillCommandPrefix.length)}</span>
                </>
              ) : (
                <span className="text-foreground">{input}</span>
              )}
            </div>
            <TextareaAutosize
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              onScroll={(e) => {
                if (mirrorRef.current) mirrorRef.current.scrollTop = e.currentTarget.scrollTop;
              }}
              onHeightChange={() => {
                const el = inputRef.current;
                if (el) syncChatInputScroll(el, mirrorRef.current);
              }}
              placeholder="Type your request..."
              minRows={1}
              maxRows={MAX_INPUT_LINES}
              className={`chat-input-scroll relative block w-full min-h-0 resize-none overflow-y-auto text-sm bg-transparent border-none focus-visible:ring-0 focus-visible:border-none px-0 py-2 font-mono text-transparent outline-none placeholder:text-muted-foreground ${
                skillCommandActive ? "caret-primary" : "caret-foreground"
              }`}
            />
          </div>
          {isLoading ? (
            <Button
              onClick={stopMessage}
              variant="outline"
              size="icon"
              className="shrink-0 h-8 w-8"
              aria-label="Stop"
              title="Stop"
              onMouseEnter={() => setStopHover(true)}
              onMouseLeave={() => setStopHover(false)}
            >
              {stopHover ? (
                <Square className="w-3.5 h-3.5" fill="currentColor" />
              ) : (
                <Loader2 className="w-4 h-4 animate-spin" />
              )}
            </Button>
          ) : (
            <Button
              onClick={() => handleSend()}
              disabled={(!input.trim() && !hasReadyAttachments) || isExtractingAttachments}
              variant="outline"
              size="icon"
              className="shrink-0 h-8 w-8 border-primary text-primary hover:bg-primary/10"
              aria-label="Send"
              title="Send"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M7 2l15 10-15 10V2z" />
              </svg>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
