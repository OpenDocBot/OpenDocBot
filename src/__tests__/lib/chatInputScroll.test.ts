import { describe, expect, it } from "vitest";
import {
  syncChatInputScroll,
  type ChatInputScrollTarget,
} from "../../lib/chatInputScroll";

function textarea(
  overrides: Partial<ChatInputScrollTarget> = {}
): ChatInputScrollTarget {
  return {
    value: "hello",
    selectionStart: 5,
    scrollTop: 0,
    scrollHeight: 120,
    ...overrides,
  };
}

describe("syncChatInputScroll", () => {
  it("follows the caret to the bottom when it is at the end", () => {
    const el = textarea();
    const mirror = { scrollTop: 0 };

    syncChatInputScroll(el, mirror);

    expect(el.scrollTop).toBe(120);
    expect(mirror.scrollTop).toBe(120);
  });

  it("preserves the scroll position when editing earlier text", () => {
    const el = textarea({ selectionStart: 2, scrollTop: 40 });
    const mirror = { scrollTop: 0 };

    syncChatInputScroll(el, mirror);

    expect(el.scrollTop).toBe(40);
    expect(mirror.scrollTop).toBe(40);
  });

  it("does not require a mirror", () => {
    const el = textarea();

    expect(() => syncChatInputScroll(el, null)).not.toThrow();
    expect(el.scrollTop).toBe(120);
  });
});
