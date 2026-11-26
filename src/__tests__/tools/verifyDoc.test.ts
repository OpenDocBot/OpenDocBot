/* eslint-disable @typescript-eslint/no-explicit-any */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { executeTool } from "../../tools/registry";

// Import registers the tool
import "../../tools/word/verifyDoc";

const g = globalThis as any;

interface ListData {
  listId: number;
  listString: string;
  level: number;
}

function makeParagraph(
  text: string,
  list: ListData | null
) {
  let listItemLoaded = false;
  let listLoaded = false;

  return {
    text,
    styleBuiltIn: "Normal",
    style: "",
    pageBreakBefore: false,
    load: vi.fn(),
    listItemOrNullObject: {
      load: vi.fn(() => {
        listItemLoaded = true;
      }),
      get isNullObject() {
        if (!listItemLoaded) throw new Error("listItemOrNullObject not loaded");
        return list === null;
      },
      get listString() {
        if (!listItemLoaded) throw new Error("listString not loaded");
        return list?.listString ?? "";
      },
      get level() {
        if (!listItemLoaded) throw new Error("level not loaded");
        return list?.level ?? 0;
      },
    },
    listOrNullObject: {
      load: vi.fn(() => {
        listLoaded = true;
      }),
      get isNullObject() {
        if (!listLoaded) throw new Error("listOrNullObject not loaded");
        return list === null;
      },
      get id() {
        if (!listLoaded) throw new Error("list id not loaded");
        return list?.listId ?? 0;
      },
    },
  };
}

function installWordMock(paragraphs: ReturnType<typeof makeParagraph>[]) {
  const collection = {
    load: vi.fn(),
    items: paragraphs,
  };
  const tables = {
    load: vi.fn(),
    items: [],
  };
  const context = {
    document: { body: { paragraphs: collection, tables } },
    sync: async () => {},
  };
  g.Word = {
    run: async (fn: (ctx: any) => Promise<unknown>) => fn(context),
  };
  g.Office = {
    onReady: vi.fn(),
    context: { host: "Word" },
    HostType: { Word: "Word", Excel: "Excel", PowerPoint: "PowerPoint" },
  };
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

describe("verify_doc — lists", () => {
  it("loads and reports list id, number and level", async () => {
    installWordMock([
      makeParagraph("Introduction", null),
      makeParagraph("First item", { listId: 7, listString: "1.", level: 0 }),
      makeParagraph("Second item", { listId: 7, listString: "2.", level: 0 }),
    ]);

    const result = JSON.parse(await executeTool("verify_doc", {}));

    expect(result.error).toBeUndefined();
    expect(result.list_items).toEqual([
      { paragraph_index: 1, list_id: 7, list_string: "1.", level: 0 },
      { paragraph_index: 2, list_id: 7, list_string: "2.", level: 0 },
    ]);
  });

  it("reports an empty list when the document has no list items", async () => {
    installWordMock([
      makeParagraph("Introduction", null),
      makeParagraph("Body", null),
    ]);

    const result = JSON.parse(await executeTool("verify_doc", {}));

    expect(result.error).toBeUndefined();
    expect(result.list_items).toEqual([]);
  });
});
