import type { ToolDefinition } from "../../providers/types";
import { toolRegistry } from "../registry";
import { isInsideOffice } from "../../office";

const editDocList: ToolDefinition = {
  name: "edit_doc_list",
  host: "word",
  description:
    "Create a real Word bullet/number list or insert an item into an existing list. " +
    "Uses native list APIs (not built-in List Bullet/List Number styles, which some hosts reject). " +
    "For multi-level (a)(i) or custom numbering schemes, use execute_office_js instead.",
  parameters: {
    type: "object",
    properties: {
      action: {
        type: "string",
        enum: ["create_list", "insert_item"],
        description:
          "create_list: inserts a new list after anchor_text. insert_item: adds an item to an existing real list near anchor_item_text.",
      },
      anchor_text: {
        type: "string",
        description: "[create_list] Unique text from the paragraph the list should follow.",
      },
      items: {
        type: "array",
        items: { type: "string" },
        description:
          "[create_list] Item texts in order, one line each. Do not include bullet or number prefixes.",
      },
      list_style: {
        type: "string",
        enum: ["bullet", "number"],
        description: "[create_list] List style.",
      },
      anchor_item_text: {
        type: "string",
        description: "[insert_item] Unique text from an existing real list item to insert next to.",
      },
      new_item_text: {
        type: "string",
        description: "[insert_item] New item text, one line. Do not include a bullet or number prefix.",
      },
      position: {
        type: "string",
        enum: ["Before", "After"],
        description: "[insert_item] Position relative to the anchor item. Default: After.",
      },
      action_description: {
        type: "string",
        description: "Short human-readable description. E.g. 'Creating bullet list', 'Adding item to list'.",
      },
    },
    required: ["action"],
  },
};

/** Best-effort cleanup for a list that failed while being created. */
async function deleteListMarker(marker: string): Promise<void> {
  try {
    await Word.run(async (context) => {
      const results = context.document.body.search(marker, { matchCase: true });
      results.load("items");
      await context.sync();
      for (const result of results.items) {
        result.getRange().paragraphs.getFirst().delete();
      }
      await context.sync();
    });
  } catch {
    // Best effort: the original error is the one worth surfacing.
  }
}

function validateItems(items: string[] | undefined): string | null {
  if (!items || items.length === 0) return "items array is required for create_list";
  if (items.some((item) => !item.trim())) return "items cannot contain empty strings";
  if (items.some((item) => /[\r\n]/.test(item))) {
    return "each item must be a single line; create separate list calls for multiple paragraphs";
  }
  return null;
}

toolRegistry.register(editDocList, async (args) => {
  const action = (args.action as string) || "";
  if (!isInsideOffice() || typeof Word === "undefined") {
    return JSON.stringify({ success: true, dev_note: `[Dev mode] ${action}` });
  }

  try {
    if (action === "create_list") {
      const anchorText = args.anchor_text as string;
      const items = args.items as string[] | undefined;
      const listStyle = (args.list_style as string) || "bullet";

      if (!anchorText) {
        return JSON.stringify({ error: "anchor_text is required for create_list" });
      }
      const itemError = validateItems(items);
      if (itemError) return JSON.stringify({ error: itemError });
      if (listStyle !== "bullet" && listStyle !== "number") {
        return JSON.stringify({ error: "list_style must be 'bullet' or 'number'" });
      }

      const marker = `__ODB_LIST_${crypto.randomUUID()}__`;

      try {
        const result = await Word.run(async (context) => {
          const searchResults = context.document.body.search(anchorText, { matchCase: false });
          searchResults.load("items");
          await context.sync();

          if (searchResults.items.length === 0) {
            return { error: `anchor_text "${anchorText}" not found.` };
          }
          if (searchResults.items.length > 1) {
            return { error: `anchor_text matched ${searchResults.items.length} ranges — must be unique.` };
          }

          const anchorPara = searchResults.items[0].getRange().paragraphs.getFirst();
          const placeholder = anchorPara.insertParagraph(marker, "After");
          const list = placeholder.startNewList();

          if (listStyle === "number") {
            list.setLevelNumbering(0, "Arabic");
          } else {
            list.setLevelBullet(0, "Solid");
          }
          list.setLevelIndents(0, 18, -18);

          // Verify list creation before writing user content into it. If the
          // host rejects the native list API, the marker paragraph is easy to
          // remove and no user text is left behind.
          await context.sync();

          placeholder.insertText(items![0], "Replace");
          for (let i = 1; i < items!.length; i++) {
            list.insertParagraph(items![i], "End");
          }
          await context.sync();

          return {
            success: true,
            action: "create_list",
            itemCount: items!.length,
            mode: "native",
          };
        });

        return JSON.stringify(result);
      } catch (err) {
        await deleteListMarker(marker);
        return JSON.stringify({
          error: `Could not create the list: ${(err as Error).message}. No content was kept.`,
        });
      }
    }

    if (action === "insert_item") {
      const anchorItemText = args.anchor_item_text as string;
      const newItemText = args.new_item_text as string;
      const position = (args.position as string) || "After";

      if (!anchorItemText) {
        return JSON.stringify({ error: "anchor_item_text is required for insert_item" });
      }
      if (!newItemText.trim()) {
        return JSON.stringify({ error: "new_item_text is required for insert_item" });
      }
      if (/[\r\n]/.test(newItemText)) {
        return JSON.stringify({ error: "new_item_text must be a single line" });
      }
      if (position !== "Before" && position !== "After") {
        return JSON.stringify({ error: "position must be 'Before' or 'After'" });
      }

      return JSON.stringify(
        await Word.run(async (context) => {
          const searchResults = context.document.body.search(anchorItemText, { matchCase: false });
          searchResults.load("items");
          await context.sync();

          if (searchResults.items.length === 0) {
            return { error: `anchor_item_text "${anchorItemText}" not found.` };
          }
          if (searchResults.items.length > 1) {
            return { error: `anchor_item_text matched ${searchResults.items.length} ranges — must be unique.` };
          }

          const anchorPara = searchResults.items[0].getRange().paragraphs.getFirst();
          anchorPara.load("isListItem");
          await context.sync();

          if (!anchorPara.isListItem) {
            return {
              error:
                "Anchor paragraph is not a Word list item. insert_item only works on lists created by create_list (or existing native Word lists).",
            };
          }

          const list = anchorPara.list;
          list.load("id");
          const anchorListItem = anchorPara.listItem;
          anchorListItem.load("level");
          await context.sync();

          const inserted = anchorPara.insertParagraph(
            newItemText,
            position as Word.InsertLocation
          );
          inserted.load("isListItem");
          await context.sync();

          if (!inserted.isListItem) {
            inserted.attachToList(list.id, anchorListItem.level);
            await context.sync();
          }

          return {
            success: true,
            action: "insert_item",
            position,
            mode: "native",
          };
        })
      );
    }

    return JSON.stringify({ error: `Unknown action: ${action}` });
  } catch (err) {
    return JSON.stringify({ error: (err as Error).message });
  }
});
