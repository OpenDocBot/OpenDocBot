export interface ChatInputScrollTarget {
  value: string;
  selectionStart: number;
  scrollTop: number;
  scrollHeight: number;
}

export interface ChatInputScrollMirror {
  scrollTop: number;
}

/**
 * Keep the transparent highlight mirror aligned with the textarea.
 *
 * When the caret is at the end, follow it to the bottom so a new line is not
 * clipped by the input's max height. When editing earlier text, preserve the
 * current scroll position instead of jumping away from the caret.
 */
export function syncChatInputScroll(
  textarea: ChatInputScrollTarget,
  mirror: ChatInputScrollMirror | null
): void {
  if (textarea.selectionStart === textarea.value.length) {
    textarea.scrollTop = textarea.scrollHeight;
  }
  if (mirror) mirror.scrollTop = textarea.scrollTop;
}
