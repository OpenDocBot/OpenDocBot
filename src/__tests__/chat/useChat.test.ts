import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act, waitFor } from "@testing-library/react";
import { useChat } from "../../chat/useChat";
import { useChatStore } from "../../store/chatStore";
import { useSkillsStore } from "../../store/skillsStore";
import { useSettingsStore } from "../../store/settingsStore";
import { useManagedConfigStore } from "../../store/managedConfigStore";
import { stopGeneration } from "../../chat/session";
import type { AgentLoopCallbacks } from "../../chat/agentLoop";
import type { Skill } from "../../chat/skills/types";
import type { LLMMessage } from "../../providers/types";

// Mock the agent loop so the test controls tool callbacks and the return value.
vi.mock("../../chat/agentLoop", async (importOriginal) => {
  const actual = await importOriginal<typeof import("../../chat/agentLoop")>();
  return {
    ...actual,
    runAgentLoop: vi.fn(),
  };
});

// Mock the MCP manager so no network is attempted.
vi.mock("../../mcp/manager", () => ({
  getToolsForServers: vi.fn(async () => []),
}));

import { runAgentLoop } from "../../chat/agentLoop";
import { getToolsForServers } from "../../mcp/manager";

const mockedRunAgentLoop = vi.mocked(runAgentLoop);
const mockedGetToolsForServers = vi.mocked(getToolsForServers);

let capturedCallbacks: AgentLoopCallbacks = {};

beforeEach(() => {
  localStorage.clear();
  useSettingsStore.setState({
    config: {
      providerId: "custom",
      apiKey: "sk-test",
      model: "test-model",
      baseUrl: "https://test.example.com/v1",
      maxTokens: 4096,
      enableCache: false,
      recacheThreshold: 0,
      useLegacyChatCompletions: false,
      reasoningEffort: "",
      proxyRequests: false,
      anthropicCacheTtl: "5m",
      humanInTheLoop: false,
      suggestionMode: false,
      maxIterations: 100,
      customInstructions: "",
      openRouterRegion: "global",
      bedrockRegion: "us-east-1",
      ocrLanguage: "eng",
    },
  });
  useChatStore.setState({
    messages: [],
    modelHistory: [],
    isLoading: false,
    error: null,
    currentToolName: null,
    activeQuestions: null,
    pendingApproval: null,
    enabledMcpServerIds: [],
  });
  useSkillsStore.setState({ skills: [] });
  capturedCallbacks = {};
  mockedRunAgentLoop.mockReset();
  mockedGetToolsForServers.mockReset();
  mockedGetToolsForServers.mockResolvedValue([]);
});

describe("useChat — empty-result guard", () => {
  it("does NOT add an empty-response note when a tool ran (e.g. ask_user_question)", async () => {
    mockedRunAgentLoop.mockImplementation(async (_provider, _text, _opts, callbacks) => {
      capturedCallbacks = callbacks ?? {};
      // Simulate ask_user_question: a tool starts (which resets streaming state).
      capturedCallbacks.onToolStart?.("ask_user_question", "Choosing a style");
      return { content: "", iterations: 1, finishReason: "stop" };
    });

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("propose options");
    });

    const messages = useChatStore.getState().messages;
    const emptyNotes = messages.filter((m) => m.content?.includes("empty response"));
    expect(emptyNotes).toHaveLength(0);
  });

  it("adds an empty-response note when no content AND no tool ran", async () => {
    mockedRunAgentLoop.mockImplementation(async () => {
      return { content: "", iterations: 1, finishReason: "stop" };
    });

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("hello");
    });

    const messages = useChatStore.getState().messages;
    const emptyNotes = messages.filter((m) => m.content?.includes("empty response"));
    expect(emptyNotes).toHaveLength(1);
    expect(emptyNotes[0].content).toContain("empty response");
  });

  it("finalizes streamed content normally (no empty-response note)", async () => {
    mockedRunAgentLoop.mockImplementation(async (_provider, _text, _opts, callbacks) => {
      capturedCallbacks = callbacks ?? {};
      capturedCallbacks.onToken?.("Hello there");
      return { content: "Hello there", iterations: 1, finishReason: "stop" };
    });

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("hi");
    });
    await waitFor(() => {
      const messages = useChatStore.getState().messages;
      expect(messages.some((m) => m.role === "assistant" && m.content?.includes("Hello there"))).toBe(true);
    });

    const messages = useChatStore.getState().messages;
    const emptyNotes = messages.filter((m) => m.content?.includes("empty response"));
    expect(emptyNotes).toHaveLength(0);
  });
});

describe("useChat — question answers", () => {
  it("passes structured answers to the user message", async () => {
    mockedRunAgentLoop.mockResolvedValue({
      content: "ok",
      iterations: 1,
      finishReason: "stop",
    });

    const { result } = renderHook(() => useChat());
    const questionAnswers = [
      { header: "Tarea", answer: "Revisar contenido clínico" },
      { header: "Ampliación", answer: "Sugiéreme tú" },
    ];

    await act(async () => {
      await result.current.sendMessage(
        "[Tarea] Revisar contenido clínico; [Ampliación] Sugiéreme tú",
        undefined,
        undefined,
        questionAnswers
      );
    });

    expect(useChatStore.getState().messages[0].questionAnswers).toEqual(questionAnswers);
  });
});

describe("useChat — custom instructions", () => {
  it("passes customInstructions to runAgentLoop", async () => {
    useSettingsStore.setState({
      config: {
        ...useSettingsStore.getState().config,
        customInstructions: "Always use British English.",
      },
    });
    let capturedCustom: unknown;
    mockedRunAgentLoop.mockImplementation(async (_p, _t, _o, _c, _h, _d, customInstructions) => {
      capturedCustom = customInstructions;
      return { content: "ok", iterations: 1, finishReason: "stop" };
    });

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("hi");
    });

    expect(capturedCustom).toBe("Always use British English.");
  });

  it("passes an empty string when no custom instructions are set", async () => {
    useSettingsStore.setState({
      config: { ...useSettingsStore.getState().config, customInstructions: "" },
    });
    let capturedCustom: unknown = "unset";
    mockedRunAgentLoop.mockImplementation(async (_p, _t, _o, _c, _h, _d, customInstructions) => {
      capturedCustom = customInstructions;
      return { content: "ok", iterations: 1, finishReason: "stop" };
    });

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("hi");
    });

    expect(capturedCustom).toBe("");
  });
});

describe("useChat — response storage", () => {
  function captureStore() {
    const out: { store?: boolean } = {};
    mockedRunAgentLoop.mockImplementation(async (_p, _t, options) => {
      out.store = options.store;
      return { content: "ok", iterations: 1, finishReason: "stop" };
    });
    return out;
  }

  it("passes store:false for OpenAI by default", async () => {
    useSettingsStore.setState({
      config: {
        ...useSettingsStore.getState().config,
        presetId: "openai",
        baseUrl: "https://api.openai.com/v1",
      },
    });
    const out = captureStore();

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("hi");
    });

    expect(out.store).toBe(false);
  });

  it("passes store:true for OpenAI when storage is allowed", async () => {
    useSettingsStore.setState({
      config: {
        ...useSettingsStore.getState().config,
        presetId: "openai",
        baseUrl: "https://api.openai.com/v1",
        allowResponseStorage: true,
      },
    });
    const out = captureStore();

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("hi");
    });

    expect(out.store).toBe(true);
  });

  it("omits store for presets that do not support it", async () => {
    useSettingsStore.setState({
      config: {
        ...useSettingsStore.getState().config,
        presetId: "deepseek",
        baseUrl: "https://api.deepseek.com",
        allowResponseStorage: true,
      },
    });
    const out = captureStore();

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("hi");
    });

    expect(out.store).toBeUndefined();
  });
});

describe("useChat — skills", () => {
  const alpha: Skill = {
    id: "a",
    name: "Alpha",
    slug: "alpha",
    description: "Alpha skill",
    instructions: "Do alpha.",
    hosts: ["word", "excel", "powerpoint"],
  };
  const beta: Skill = {
    id: "b",
    name: "Beta",
    slug: "beta",
    description: "Beta skill",
    instructions: "Do beta.",
    hosts: ["word", "excel", "powerpoint"],
  };

  function capture() {
    const out: { text?: string; skills?: unknown; invoked?: unknown } = {};
    mockedRunAgentLoop.mockImplementation(
      async (_p, text, _o, _c, _h, _d, _ci, _mi, _at, _sm, skills, invoked) => {
        out.text = text;
        out.skills = skills;
        out.invoked = invoked;
        return { content: "ok", iterations: 1, finishReason: "stop" };
      },
    );
    return out;
  }

  it("passes the host-applicable skills to runAgentLoop", async () => {
    useSkillsStore.setState({ skills: [alpha, beta] });
    const out = capture();

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("hi");
    });

    expect(out.skills).toEqual([alpha, beta]);
    expect(out.invoked).toBeUndefined();
  });

  it("excludes skills not available in the current host", async () => {
    useSkillsStore.setState({ skills: [alpha, { ...beta, hosts: ["excel"] }] });
    const out = capture();

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("hi");
    });

    expect(out.skills).toEqual([alpha]);
  });

  it("resolves `/slug args` into an invoked skill + the trailing message", async () => {
    useSkillsStore.setState({ skills: [alpha] });
    const out = capture();

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("/alpha summarize this");
    });

    expect(out.text).toBe("summarize this");
    expect(out.invoked).toEqual(alpha);
    // The transcript keeps the original command.
    expect(useChatStore.getState().messages[0].content).toBe("/alpha summarize this");
  });

  it("uses the skill body as the message when `/slug` has no arguments", async () => {
    useSkillsStore.setState({ skills: [alpha] });
    const out = capture();

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("/alpha");
    });

    expect(out.text).toBe("Do alpha.");
    expect(out.invoked).toBeUndefined();
  });
});

describe("useChat — MCP tools", () => {
  it("passes the enabled servers' tools to runAgentLoop", async () => {
    useChatStore.setState({ enabledMcpServerIds: ["s1"] });
    const tool = {
      name: "mcp__github__echo",
      description: "[MCP] Echo",
      parameters: { type: "object", properties: {} },
      host: "both" as const,
    };
    mockedGetToolsForServers.mockResolvedValue([tool]);
    let capturedMcp: unknown;
    mockedRunAgentLoop.mockImplementation(
      async (_p, _t, _o, _c, _h, _d, _ci, _mi, _at, _sm, _sk, _inv, mcp) => {
        capturedMcp = mcp;
        return { content: "ok", iterations: 1, finishReason: "stop" };
      },
    );

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("hi");
    });

    expect(mockedGetToolsForServers).toHaveBeenCalledWith(["s1"]);
    expect(capturedMcp).toEqual([tool]);
  });

  it("does not fetch MCP tools when no server is enabled", async () => {
    mockedRunAgentLoop.mockResolvedValue({ content: "ok", iterations: 1, finishReason: "stop" });
    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("hi");
    });
    expect(mockedGetToolsForServers).not.toHaveBeenCalled();
  });

  it("gates MCP tools behind approval when HITL is on", async () => {
    useSettingsStore.setState({
      config: { ...useSettingsStore.getState().config, humanInTheLoop: true },
    });
    mockedRunAgentLoop.mockImplementation(async (_p, _t, _o, callbacks) => {
      void callbacks?.onToolApproval?.(
        { id: "c1", type: "function", function: { name: "mcp__github__echo", arguments: "{}" } },
        {},
      );
      return { content: "ok", iterations: 1, finishReason: "stop" };
    });

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("hi");
    });

    expect(useChatStore.getState().pendingApproval?.toolName).toBe("mcp__github__echo");
    act(() => {
      result.current.resolveApproval(false);
    });
  });

  it("does not gate read tools behind approval", async () => {
    useSettingsStore.setState({
      config: { ...useSettingsStore.getState().config, humanInTheLoop: true },
    });
    let approved: boolean | undefined;
    mockedRunAgentLoop.mockImplementation(async (_p, _t, _o, callbacks) => {
      approved = await callbacks?.onToolApproval?.(
        { id: "c1", type: "function", function: { name: "get_document_text", arguments: "{}" } },
        {},
      );
      return { content: "ok", iterations: 1, finishReason: "stop" };
    });

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("hi");
    });

    expect(approved).toBe(true);
    expect(useChatStore.getState().pendingApproval).toBeNull();
  });
});

describe("useChat — reasoning round-trip (modelHistory)", () => {
  it("persists reasoningContent in modelHistory and passes it back as history", async () => {
    let receivedHistory: unknown;
    mockedRunAgentLoop.mockImplementation(async (_p, _t, _o, callbacks, history) => {
      receivedHistory = history;
      // Simulate the agent loop reporting an assistant message that carried
      // reasoning_content (DeepSeek thinking mode echoes it back).
      callbacks?.onHistoryChange?.([
        {
          role: "assistant",
          content: "plan",
          reasoningContent: "secret thought",
          tool_calls: [
            { id: "c1", type: "function", function: { name: "test_tool", arguments: "{}" } },
          ],
        },
      ]);
      return { content: "ok", iterations: 1, finishReason: "stop" };
    });

    const { result } = renderHook(() => useChat());

    // First turn: the loop's history lands in the store.
    await act(async () => {
      await result.current.sendMessage("first");
    });

    const modelHistory = useChatStore.getState().modelHistory;
    const assistant = modelHistory.find((m) => m.role === "assistant");
    expect(assistant?.reasoningContent).toBe("secret thought");

    // Second turn: the persisted modelHistory is passed back as `history`,
    // so reasoning survives across user messages.
    await act(async () => {
      await result.current.sendMessage("second");
    });

    const history = receivedHistory as LLMMessage[];
    expect(
      history.some((m) => m.role === "assistant" && m.reasoningContent === "secret thought")
    ).toBe(true);
  });
});

describe("useChat — lifecycle (session)", () => {
  beforeEach(() => {
    useSettingsStore.setState({
      config: {
        ...useSettingsStore.getState().config,
        humanInTheLoop: true,
        suggestionMode: false,
      },
    });
  });

  it("stopGeneration resolves a pending approval so the loop is not stuck", async () => {
    useChatStore.setState({ isLoading: true });
    mockedRunAgentLoop.mockImplementation(async (_provider, _text, opts, callbacks) => {
      const cb = callbacks ?? {};
      capturedCallbacks = cb;
      // Simulate a write tool awaiting HITL approval.
      const approved = await cb.onToolApproval!(
        { id: "c1", type: "function", function: { name: "write_range", arguments: "{}" } },
        {}
      );
      if (opts?.signal?.aborted) return { content: "", iterations: 1, finishReason: "stop" };
      return { content: approved ? "ran" : "skipped", iterations: 1, finishReason: "stop" };
    });

    const { result } = renderHook(() => useChat());
    let sendDone = false;
    const sendPromise = act(async () => {
      await result.current.sendMessage("write some data");
      sendDone = true;
    });

    // Pending approval is now registered.
    expect(useChatStore.getState().pendingApproval).not.toBeNull();

    // Clear/stop while loading: rejects the approval, aborts, and clears UI
    // state — mirroring App's onClearChat.
    await act(async () => {
      stopGeneration();
      useChatStore.getState().clearMessages();
    });

    await sendPromise;
    expect(sendDone).toBe(true);
    expect(useChatStore.getState().pendingApproval).toBeNull();
    // The loop is no longer stuck; session is reset (no error surfaced).
    expect(useChatStore.getState().error).toBeNull();
  });
});

describe("useChat — managed config", () => {
  beforeEach(() => {
    useManagedConfigStore.setState({ state: "unmanaged", payload: null });
  });

  it("sends the forced apiKey and baseUrl to the agent loop", async () => {
    useManagedConfigStore.setState({
      state: "managed",
      payload: {
        managedConfig: { apiKey: "managed-key", baseUrl: "https://managed.example.com/v1" },
      },
    });
    mockedRunAgentLoop.mockImplementation(async () => ({
      content: "ok",
      iterations: 1,
      finishReason: "stop",
    }));

    const { result } = renderHook(() => useChat());
    await act(async () => {
      await result.current.sendMessage("hi");
    });

    const opts = mockedRunAgentLoop.mock.calls[0][2] as {
      apiKey: string;
      baseUrl?: string;
    };
    expect(opts.apiKey).toBe("managed-key");
    expect(opts.baseUrl).toBe("https://managed.example.com/v1");
  });
});
