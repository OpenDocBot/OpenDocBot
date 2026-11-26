/* eslint-disable @typescript-eslint/no-explicit-any */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { executeTool } from "../../tools/registry";

// Import registers the tool
import "../../tools/word/editDocText";

const g = globalThis as any;

function installWordMock(finalText: string, matchCount = 1) {
  const insertText = vi.fn(() => ({
    paragraphs: {
      getFirst: () => ({
        load: vi.fn(),
        text: finalText,
      }),
    },
  }));
  const range = { insertText };
  const searchResults = {
    load: vi.fn(),
    items: Array.from({ length: matchCount }, () => range),
  };

  g.Word = {
    run: async (fn: (ctx: any) => Promise<unknown>) =>
      fn({
        document: { body: { search: () => searchResults } },
        sync: async () => {},
      }),
  };
  g.Office = {
    onReady: vi.fn(),
    context: { host: "Word" },
    HostType: { Word: "Word", Excel: "Excel", PowerPoint: "PowerPoint" },
  };

  return { insertText };
}

beforeEach(() => {
  g.Office = undefined;
  g.Word = undefined;
});

afterEach(() => {
  g.Office = undefined;
  g.Word = undefined;
  vi.restoreAllMocks();
});

describe("edit_doc_text", () => {
  it("returns the final paragraph text after replacing", async () => {
    const { insertText } = installWordMock("Updated text");

    const result = JSON.parse(
      await executeTool("edit_doc_text", {
        old_text: "Old text",
        new_text: "Updated text",
      })
    );

    expect(result).toEqual({
      success: true,
      replaced: true,
      final_text: "Updated text",
    });
    expect(insertText).toHaveBeenCalledWith("Updated text", "Replace");
  });

  it("refuses ambiguous replacements before writing", async () => {
    const { insertText } = installWordMock("Updated text", 2);

    const result = JSON.parse(
      await executeTool("edit_doc_text", {
        old_text: "Repeated text",
        new_text: "Updated text",
      })
    );

    expect(result.error).toMatch(/matched 2 ranges/);
    expect(insertText).not.toHaveBeenCalled();
  });
});
