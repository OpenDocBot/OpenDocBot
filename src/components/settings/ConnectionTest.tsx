import { useState } from "react";
import { type ProviderConfig } from "../../store/settingsStore";
import { getProvider } from "../../providers/registry";
import { getPresetInfo, getStoreOption } from "../../lib/effectiveConfig";
import { isProxyEnabled } from "../../lib/proxyEnabled";
import { Button } from "@/components/ui/button";
import { Loader2, X } from "lucide-react";
import { ProviderDocsLink } from "./ProviderDocsLink";

type TestStatus = "idle" | "testing" | "success" | "error";

const ENTERPRISE_HINT_KEY = "opendocbot-enterprise-hint-seen";

function hasSeenEnterpriseHint(): boolean {
  try {
    return localStorage.getItem(ENTERPRISE_HINT_KEY) === "1";
  } catch {
    return false;
  }
}

function markEnterpriseHintSeen() {
  try {
    localStorage.setItem(ENTERPRISE_HINT_KEY, "1");
  } catch {
    // Ignore storage failures (private mode, blocked storage).
  }
}

/** OpenCode has no preset, so detect it from the configured endpoint. */
function isOpenCodeEndpoint(baseUrl?: string): boolean {
  if (!baseUrl) return false;
  try {
    const host = new URL(baseUrl).hostname.toLowerCase();
    return host === "opencode.ai" || host.endsWith(".opencode.ai");
  } catch {
    return false;
  }
}

interface ConnectionTestProps {
  config: ProviderConfig;
  showEnterpriseHint?: boolean;
}

export function ConnectionTest({ config, showEnterpriseHint = true }: ConnectionTestProps) {
  const [status, setStatus] = useState<TestStatus>("idle");
  const [latency, setLatency] = useState<number | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [enterpriseHintVisible, setEnterpriseHintVisible] = useState(false);
  const [enterpriseHintPreset, setEnterpriseHintPreset] = useState<string | null>(null);
  const presetId = getPresetInfo(config).presetId;
  const openCodeEndpoint = isOpenCodeEndpoint(config.baseUrl);
  const hintVisible =
    showEnterpriseHint &&
    enterpriseHintVisible &&
    enterpriseHintPreset === presetId &&
    status === "success";

  async function testConnection() {
    if (!config.model) {
      setErrorMsg("Select a model first — the test was skipped (no model was sent).");
      setStatus("error");
      return;
    }

    setStatus("testing");
    setLatency(null);
    setErrorMsg(null);
    setEnterpriseHintVisible(false);
    setEnterpriseHintPreset(null);

    if (openCodeEndpoint) {
      if (!isProxyEnabled()) {
        setStatus("error");
        setErrorMsg(
          "OpenCode requires the self-hosted proxy. The hosted Marketplace add-in cannot connect to OpenCode. Self-host OpenDocBot or choose another provider."
        );
        return;
      }
      if (!config.proxyRequests) {
        setStatus("error");
        setErrorMsg(
          'OpenCode requires "Proxy API requests through this server". Enable it in Advanced and try again.'
        );
        return;
      }
    }

    const provider = getProvider(config.providerId);
    // Custom headers only apply to the Custom preset (matches useChat).
    const customHeaders =
      getPresetInfo(config).presetId === "custom"
        ? config.customHeaders
        : undefined;

    const start = performance.now();
    try {
      await provider.chat(
        [{ role: "user", content: "Hello" }],
        [],
        {
          apiKey: config.apiKey,
          model: config.model,
          baseUrl: config.baseUrl || undefined,
          maxTokens: 10,
          useLegacyChatCompletions: config.useLegacyChatCompletions,
          store: getStoreOption(config),
          reasoningEffort: config.reasoningEffort,
          proxyRequests: config.proxyRequests,
          cacheTtl: config.anthropicCacheTtl,
          customHeaders,
          region: config.bedrockRegion,
        }
      );
      setLatency(Math.round(performance.now() - start));
      setStatus("success");

      const isEnterpriseProvider = presetId === "bedrock" || presetId === "foundry";
      if (showEnterpriseHint && isEnterpriseProvider && !hasSeenEnterpriseHint()) {
        setEnterpriseHintVisible(true);
        setEnterpriseHintPreset(presetId ?? null);
        markEnterpriseHintSeen();
      }
    } catch (err) {
      setErrorMsg((err as Error).message);
      setStatus("error");
    }
  }

  return (
    <div className="space-y-2 font-mono">
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={testConnection}
          disabled={status === "testing"}
        >
          {status === "testing" && (
            <Loader2 className="w-3.5 h-3.5 mr-1.5 animate-spin" />
          )}
          Test Connection
        </Button>
        {status === "success" && (
          <span className="text-xs text-primary">
            Connected ({latency}ms)
          </span>
        )}
        {status === "error" && (
          <span className="text-xs text-destructive">
            Failed
          </span>
        )}
      </div>
      {errorMsg && (
        <div className="space-y-1.5">
          <div className="border border-destructive/30 bg-black/40 p-2.5 max-h-40 overflow-y-auto">
            <pre className="text-xs text-destructive font-mono whitespace-pre-wrap break-all m-0">{errorMsg}</pre>
          </div>
          <ProviderDocsLink
            presetId={openCodeEndpoint ? "opencode" : presetId}
            label="Check the setup guide"
          />
        </div>
      )}
      {hintVisible && (
        <div className="flex items-start justify-between gap-2 border border-border bg-muted/30 px-2.5 py-2 text-[11px] text-muted-foreground">
          <span>
            Using OpenDocBot with a team?{" "}
            <a
              href="https://opendocbot.com/enterprise"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setEnterpriseHintVisible(false)}
              className="text-primary underline decoration-primary/50 hover:decoration-primary"
            >
              Enterprise use
            </a>
          </span>
          <button
            type="button"
            onClick={() => setEnterpriseHintVisible(false)}
            aria-label="Dismiss enterprise hint"
            title="Dismiss"
            className="shrink-0 text-muted-foreground/70 hover:text-foreground"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
