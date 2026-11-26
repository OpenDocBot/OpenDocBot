import type { ToolDefinition } from "../../providers/types";
import { toolRegistry } from "../registry";
import { isInsideOffice } from "../../office";
import { truncateChars } from "../../lib/text";

const searchDocText: ToolDefinition = {
  name: "search_doc_text",
  host: "word",
  description:
    "Find a literal phrase in the document body. Returns paragraph_index, char_offset and snippet for each match, " +
    "plus 0-based table_index, row_index and column_index when the match is inside a table. " +
    "Case-insensitive and whole-word by default; set match_case true for case-sensitive and whole_word false for substrings. " +
    "Use when you need to find text but don't know which heading or paragraph range it's in. " +
    "Chain the returned paragraph_index into read_doc_section for the full context.",
  parameters: {
    type: "object",
    properties: {
      query: {
        type: "string",
        description: "Literal text to find. Not a regex. Case-insensitive by default.",
      },
      max_results: {
        type: "number",
        description: "How many matches to return (default 10, max 50). total_matches reports the full count.",
      },
      match_case: {
        type: "boolean",
        description: "Match letter case (default false). Set true for case-sensitive search.",
      },
      whole_word: {
        type: "boolean",
        description: "Match whole words only (default true). Set false to allow substrings like 'the' inside 'therapy'.",
      },
      action_description: {
        type: "string",
        description: "Short human-readable description. E.g. 'Searching for section text', 'Finding heading references'.",
      },
    },
    required: ["query"],
  },
};

/** Find the nth occurrence of a literal query inside a paragraph. */
function findOccurrenceOffset(
  text: string,
  query: string,
  matchCase: boolean,
  wholeWord: boolean,
  occurrence: number
): number | undefined {
  if (!query) return undefined;
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = wholeWord ? `\\b${escaped}\\b` : escaped;
  const re = new RegExp(pattern, matchCase ? "g" : "gi");
  let match: RegExpExecArray | null;
  let seen = 0;
  while ((match = re.exec(text))) {
    if (seen === occurrence) return match.index;
    seen += 1;
    if (match.index === re.lastIndex) re.lastIndex += 1;
  }
  return undefined;
}

toolRegistry.register(searchDocText, async (args) => {
  const query = (args.query as string) || "";
  const maxResults = Math.max(1, Math.min((args.max_results as number) || 10, 50));
  const matchCase = args.match_case === true;
  const wholeWord = args.whole_word !== false;

  if (!query) {
    return JSON.stringify({ error: "query is required" });
  }

  if (isInsideOffice() && typeof Word !== "undefined") {
    try {
      return await Word.run(async (context) => {
        const body = context.document.body;
        const searchResults = body.search(query, {
          matchCase,
          matchWholeWord: wholeWord,
        });
        const allParas = body.paragraphs;
        const tables = body.tables;
        searchResults.load("items");
        allParas.load("items");
        tables.load("items");
        await context.sync();

        for (let i = 0; i < allParas.items.length; i++) {
          allParas.items[i].load("text");
        }
        await context.sync();

        const paragraphsByText = new Map<string, number[]>();
        for (let i = 0; i < allParas.items.length; i++) {
          const text = allParas.items[i].text;
          const indices = paragraphsByText.get(text);
          if (indices) indices.push(i);
          else paragraphsByText.set(text, [i]);
        }

        const totalMatches = searchResults.items.length;
        const occurrencesByParagraph = new Map<number, number>();
        const matches: Array<{
          paragraph_index: number;
          snippet: string;
          char_offset?: number;
          table_index?: number | null;
          row_index?: number;
          column_index?: number;
        }> = [];

        for (let i = 0; i < Math.min(totalMatches, maxResults); i++) {
          const sr = searchResults.items[i];
          const srRange = sr.getRange();
          const srPara = srRange.paragraphs.getFirst();
          srPara.load("text");
          const parentTable = srPara.parentTableOrNullObject;
          parentTable.load("isNullObject");
          const parentCell = srPara.parentTableCellOrNullObject;
          parentCell.load("isNullObject, rowIndex, cellIndex");
          await context.sync();

          const candidates = paragraphsByText.get(srPara.text) ?? [];
          let paraIdx = candidates.length === 1 ? candidates[0] : -1;

          // Repeated paragraph text (common in tables): compare the match range
          // with each candidate paragraph instead of always returning the first.
          if (candidates.length > 1) {
            const comparisons = candidates.map((index) =>
              srRange.compareLocationWith(allParas.items[index].getRange())
            );
            await context.sync();

            const containing = comparisons.findIndex((comparison) => {
              const relation = (comparison as unknown as { value?: string }).value;
              return (
                relation === "Equal" ||
                relation === "Inside" ||
                relation === "InsideStart" ||
                relation === "InsideEnd" ||
                relation === "Contains" ||
                relation === "ContainsStart" ||
                relation === "ContainsEnd"
              );
            });
            if (containing >= 0) paraIdx = candidates[containing];
          }

          if (paraIdx < 0) {
            // Fallback: find by text inclusion
            for (let j = 0; j < allParas.items.length; j++) {
              if (allParas.items[j].text.includes(query)) {
                paraIdx = j;
                break;
              }
            }
          }

          const snippet = truncateChars(srPara.text, 150);
          const occurrence = occurrencesByParagraph.get(paraIdx) ?? 0;
          occurrencesByParagraph.set(paraIdx, occurrence + 1);
          const charOffset =
            paraIdx >= 0
              ? findOccurrenceOffset(srPara.text, query, matchCase, wholeWord, occurrence)
              : undefined;

          const match: (typeof matches)[number] = { paragraph_index: paraIdx, snippet };
          if (charOffset !== undefined) match.char_offset = charOffset;

          if (!parentTable.isNullObject && !parentCell.isNullObject) {
            const tableRange = parentTable.getRange();
            const comparisons = tables.items.map((table) =>
              tableRange.compareLocationWith(table.getRange())
            );
            await context.sync();
            const tableIndex = comparisons.findIndex(
              (comparison) =>
                (comparison as unknown as { value?: string }).value === "Equal"
            );
            match.table_index = tableIndex >= 0 ? tableIndex : null;
            match.row_index = parentCell.rowIndex;
            match.column_index = parentCell.cellIndex;
          }

          matches.push(match);
        }

        return { matches, total_matches: totalMatches };
      }).then(JSON.stringify);
    } catch (err) {
      return JSON.stringify({ error: (err as Error).message });
    }
  }

  return JSON.stringify({
    matches: [{ paragraph_index: 0, snippet: "[Dev mode] Sample match text." }],
    total_matches: 1,
  });
});
