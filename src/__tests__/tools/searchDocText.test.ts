/* eslint-disable @typescript-eslint/no-explicit-any */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { executeTool } from "../../tools/registry";

// Import registers the tool
import "../../tools/word/searchDocText";

const g = globalThis as any;

const ITEMS_ERROR =
  "The property 'items' is not available. Before reading the property's value, call the load method on the containing object and call \"context.sync()\" on the associated request context.";

function installSearchWordMock(
  paragraphTexts: string[],
  matchesByQuery: Record<string, number[]>,
  tableByParagraph: Record<
    number,
    { tableIndex: number; rowIndex: number; cellIndex: number }
  > = {}
) {
  const pendingLoads: Array<() => void> = [];
  const searchCalls: Array<Record<string, unknown>> = [];

  function makeParagraph(text: string, paragraphIndex: number) {
    let loaded = false;
    const table = tableByParagraph[paragraphIndex];
    return {
      load: vi.fn(() => {
        pendingLoads.push(() => {
          loaded = true;
        });
      }),
      getRange: vi.fn(() => ({ __paragraphIndex: paragraphIndex })),
      parentTableOrNullObject: {
        load: vi.fn(),
        isNullObject: !table,
        getRange: () => ({
          __tableIndex: table?.tableIndex ?? -1,
          compareLocationWith: (other: { __tableIndex: number }) => ({
            value:
              other.__tableIndex === table?.tableIndex ? "Equal" : "Unrelated",
          }),
        }),
      },
      parentTableCellOrNullObject: {
        load: vi.fn(),
        isNullObject: !table,
        rowIndex: table?.rowIndex ?? 0,
        cellIndex: table?.cellIndex ?? 0,
      },
      get text() {
        if (!loaded) throw new Error("The property 'text' is not available.");
        return text;
      },
    };
  }

  function makeCollection<T>(items: T[]) {
    let loaded = false;
    return {
      load: vi.fn(() => {
        pendingLoads.push(() => {
          loaded = true;
        });
      }),
      get items() {
        if (!loaded) throw new Error(ITEMS_ERROR);
        return items;
      },
    };
  }

  const paragraphs = paragraphTexts.map((text, index) => makeParagraph(text, index));
  const allParagraphs = makeCollection(paragraphs);
  const maxTableIndex = Math.max(
    -1,
    ...Object.values(tableByParagraph).map((table) => table.tableIndex)
  );
  const tableIndices = Array.from(
    { length: maxTableIndex + 1 },
    (_, index) => index
  );
  const tables = {
    load: vi.fn(),
    items: tableIndices.map((tableIndex) => ({
      getRange: () => ({ __tableIndex: tableIndex }),
    })),
  };

  const context = {
    document: {
      body: {
        paragraphs: allParagraphs,
        tables,
        search: (query: string, options: Record<string, unknown>) => {
          searchCalls.push(options);
          const indices = matchesByQuery[query] ?? [];
          const results = indices.map((paragraphIndex) => ({
            getRange: () => ({
              paragraphs: {
                getFirst: () => paragraphs[paragraphIndex],
              },
              compareLocationWith: (other: { __paragraphIndex: number }) => ({
                value:
                  other.__paragraphIndex === paragraphIndex ? "Inside" : "Unrelated",
              }),
            }),
          }));
          return makeCollection(results);
        },
      },
    },
    sync: async () => {
      while (pendingLoads.length > 0) pendingLoads.shift()!();
    },
  };

  g.Word = {
    run: async (fn: (ctx: any) => Promise<unknown>) => fn(context),
  };

  g.Office = {
    onReady: vi.fn(),
    context: { host: "Word" },
    HostType: { Word: "Word", Excel: "Excel", PowerPoint: "PowerPoint" },
  };

  return { searchCalls };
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

describe("search_doc_text", () => {
  it("loads paragraphs before reading items and returns matches", async () => {
    installSearchWordMock(
      ["Introduction", "GAD-7 moderate anxiety", "PHQ-9"],
      { "GAD-7": [1] }
    );

    const result = JSON.parse(
      await executeTool("search_doc_text", { query: "GAD-7" })
    );

    expect(result.error).toBeUndefined();
    expect(result.total_matches).toBe(1);
    expect(result.matches).toEqual([
      { paragraph_index: 1, snippet: "GAD-7 moderate anxiety", char_offset: 0 },
    ]);
  });

  it("caps returned matches with max_results", async () => {
    installSearchWordMock(["A", "B", "C"], { x: [0, 1, 2] });

    const result = JSON.parse(
      await executeTool("search_doc_text", { query: "x", max_results: 2 })
    );

    expect(result.total_matches).toBe(3);
    expect(result.matches).toHaveLength(2);
  });

  it("maps repeated paragraph text to the actual match location", async () => {
    installSearchWordMock(
      ["Low acute risk", "Moderate", "Moderate"],
      { Moderate: [1, 2] }
    );

    const result = JSON.parse(
      await executeTool("search_doc_text", { query: "Moderate" })
    );

    expect(result.matches.map((m: { paragraph_index: number }) => m.paragraph_index)).toEqual([
      1, 2,
    ]);
  });

  it("passes matchCase and matchWholeWord through to Word.search", async () => {
    const { searchCalls } = installSearchWordMock(
      ["Therapy", "the"],
      { the: [0, 1] }
    );

    await executeTool("search_doc_text", {
      query: "the",
      match_case: false,
      whole_word: true,
    });

    expect(searchCalls[0]).toMatchObject({
      matchCase: false,
      matchWholeWord: true,
    });
  });

  it("uses case-insensitive whole-word defaults", async () => {
    const { searchCalls } = installSearchWordMock(["Therapy", "the"], { the: [1] });

    await executeTool("search_doc_text", { query: "the" });

    expect(searchCalls[0]).toMatchObject({
      matchCase: false,
      matchWholeWord: true,
    });
  });

  it("returns a distinct char_offset for repeated matches in one paragraph", async () => {
    const text = "Moderate risk. Moderate concern.";
    installSearchWordMock([text], { Moderate: [0, 0] });

    const result = JSON.parse(
      await executeTool("search_doc_text", { query: "Moderate" })
    );

    expect(result.matches.map((m: { char_offset: number }) => m.char_offset)).toEqual([
      0,
      text.indexOf("Moderate", 1),
    ]);
  });

  it("returns table, row and column context for table matches", async () => {
    installSearchWordMock(
      ["Moderate"],
      { Moderate: [0] },
      { 0: { tableIndex: 1, rowIndex: 0, cellIndex: 2 } }
    );

    const result = JSON.parse(
      await executeTool("search_doc_text", { query: "Moderate" })
    );

    expect(result.matches[0]).toMatchObject({
      paragraph_index: 0,
      table_index: 1,
      row_index: 0,
      column_index: 2,
    });
  });

  it("returns zero matches without failing", async () => {
    installSearchWordMock(["Introduction"], {});

    const result = JSON.parse(
      await executeTool("search_doc_text", { query: "missing" })
    );

    expect(result.error).toBeUndefined();
    expect(result.total_matches).toBe(0);
    expect(result.matches).toEqual([]);
  });
});
