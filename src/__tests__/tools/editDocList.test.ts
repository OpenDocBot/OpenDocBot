/* eslint-disable @typescript-eslint/no-explicit-any */
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { executeTool } from "../../tools/registry";

// Import registers the tool
import "../../tools/word/editDocList";

const g = globalThis as any;

interface Entry {
  text: string;
  isListItem: boolean;
  level: number;
  deleted: boolean;
  styleBuiltIn?: string;
}

interface MockOptions {
  anchorText: string;
  paragraphs: string[];
  anchorIsList?: boolean;
  failNativeList?: boolean;
}

function installWordMock({
  anchorText,
  paragraphs,
  anchorIsList = false,
  failNativeList = false,
}: MockOptions) {
  void anchorText;
  const store: Entry[] = paragraphs.map((text, index) => ({
    text,
    isListItem: anchorIsList && index === 0,
    level: 0,
    deleted: false,
  }));
  const calls = {
    startNewList: 0,
    setLevelNumbering: [] as Array<[number, string]>,
    setLevelBullet: [] as Array<[number, string]>,
    setLevelIndents: [] as Array<[number, number, number]>,
    insertText: [] as Array<[string, string]>,
    listInsertParagraph: [] as Array<[string, string]>,
    attachToList: [] as Array<[number, number]>,
    styles: [] as string[],
  };

  function makeParagraph(entry: Entry) {
    const p: any = {
      load: vi.fn(),
      get text() {
        return entry.text;
      },
      get isListItem() {
        return entry.isListItem;
      },
      get listItem() {
        return {
          load: vi.fn(),
          level: entry.level,
        };
      },
      get list() {
        return makeList();
      },
      getRange: () => ({ paragraphs: { getFirst: () => p } }),
      delete: vi.fn(() => {
        entry.deleted = true;
      }),
      insertText: vi.fn((text: string, location: string) => {
        calls.insertText.push([text, location]);
        entry.text = text;
        return p;
      }),
      insertParagraph: vi.fn((text: string, location: string) => {
        const inserted: Entry = {
          text,
          isListItem: false,
          level: 0,
          deleted: false,
        };
        const index = store.indexOf(entry);
        store.splice(location === "After" ? index + 1 : index, 0, inserted);
        return makeParagraph(inserted);
      }),
      startNewList: vi.fn(() => {
        calls.startNewList += 1;
        if (failNativeList) throw new Error("InvalidRequest");
        entry.isListItem = true;
        return makeList();
      }),
      attachToList: vi.fn((listId: number, level: number) => {
        calls.attachToList.push([listId, level]);
        entry.isListItem = true;
        entry.level = level;
      }),
    };
    Object.defineProperty(p, "styleBuiltIn", {
      get: () => entry.styleBuiltIn,
      set: (value: string) => {
        calls.styles.push(value);
        entry.styleBuiltIn = value;
      },
    });
    return p;
  }

  function makeList() {
    return {
      id: 1,
      load: vi.fn(),
      setLevelNumbering: vi.fn((level: number, format: string) => {
        calls.setLevelNumbering.push([level, format]);
      }),
      setLevelBullet: vi.fn((level: number, bullet: string) => {
        calls.setLevelBullet.push([level, bullet]);
      }),
      setLevelIndents: vi.fn((level: number, textIndent: number, bulletIndent: number) => {
        calls.setLevelIndents.push([level, textIndent, bulletIndent]);
      }),
      insertParagraph: vi.fn((text: string, location: string) => {
        calls.listInsertParagraph.push([text, location]);
        const entry: Entry = { text, isListItem: true, level: 0, deleted: false };
        store.push(entry);
        return makeParagraph(entry);
      }),
    };
  }

  function makeCollection<T>(items: T[]) {
    return {
      load: vi.fn(),
      items,
    };
  }

  const context = {
    document: {
      body: {
        search: (query: string) => {
          const matches = store
            .filter((entry) => !entry.deleted && entry.text === query)
            .map((entry) => ({ getRange: () => ({ paragraphs: { getFirst: () => makeParagraph(entry) } }) }));
          return makeCollection(matches);
        },
      },
    },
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

  return { store, calls };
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

describe("edit_doc_list", () => {
  it("creates a native numbered list without using rejected built-in styles", async () => {
    const { calls } = installWordMock({
      anchorText: "Anchor",
      paragraphs: ["Anchor"],
    });

    const result = JSON.parse(
      await executeTool("edit_doc_list", {
        action: "create_list",
        anchor_text: "Anchor",
        items: ["One", "Two"],
        list_style: "number",
      })
    );

    expect(result).toMatchObject({
      success: true,
      action: "create_list",
      itemCount: 2,
      mode: "native",
    });
    expect(calls.startNewList).toBe(1);
    expect(calls.setLevelNumbering).toEqual([[0, "Arabic"]]);
    expect(calls.listInsertParagraph).toEqual([["Two", "End"]]);
    expect(calls.styles).not.toContain("List Number");
    expect(calls.styles).not.toContain("List Bullet");
  });

  it("creates a native bullet list", async () => {
    const { calls } = installWordMock({
      anchorText: "Anchor",
      paragraphs: ["Anchor"],
    });

    const result = JSON.parse(
      await executeTool("edit_doc_list", {
        action: "create_list",
        anchor_text: "Anchor",
        items: ["One", "Two"],
        list_style: "bullet",
      })
    );

    expect(result.success).toBe(true);
    expect(calls.setLevelBullet).toEqual([[0, "Solid"]]);
  });

  it("removes the marker paragraph when native list creation fails", async () => {
    const { store } = installWordMock({
      anchorText: "Anchor",
      paragraphs: ["Anchor"],
      failNativeList: true,
    });

    const result = JSON.parse(
      await executeTool("edit_doc_list", {
        action: "create_list",
        anchor_text: "Anchor",
        items: ["One", "Two"],
        list_style: "number",
      })
    );

    expect(result.error).toMatch(/Could not create the list/);
    expect(
      store.some((entry) => !entry.deleted && entry.text.includes("__ODB_LIST_"))
    ).toBe(false);
    expect(store.some((entry) => !entry.deleted && entry.text === "One")).toBe(false);
  });

  it("inserts an item into a native list and attaches it when needed", async () => {
    const { calls } = installWordMock({
      anchorText: "Item 1",
      paragraphs: ["Item 1", "Item 2"],
      anchorIsList: true,
    });

    const result = JSON.parse(
      await executeTool("edit_doc_list", {
        action: "insert_item",
        anchor_item_text: "Item 1",
        new_item_text: "New item",
        position: "After",
      })
    );

    expect(result).toMatchObject({
      success: true,
      action: "insert_item",
      mode: "native",
    });
    expect(calls.attachToList).toEqual([[1, 0]]);
  });

  it("rejects insert_item when the anchor is not a real list item", async () => {
    installWordMock({
      anchorText: "Anchor",
      paragraphs: ["Anchor"],
    });

    const result = JSON.parse(
      await executeTool("edit_doc_list", {
        action: "insert_item",
        anchor_item_text: "Anchor",
        new_item_text: "New item",
      })
    );

    expect(result.error).toMatch(/not a Word list item/);
  });

  it("rejects multi-line items before touching the document", async () => {
    installWordMock({
      anchorText: "Anchor",
      paragraphs: ["Anchor"],
    });

    const result = JSON.parse(
      await executeTool("edit_doc_list", {
        action: "create_list",
        anchor_text: "Anchor",
        items: ["One\nTwo"],
        list_style: "number",
      })
    );

    expect(result.error).toMatch(/single line/);
  });
});
