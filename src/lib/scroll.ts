export interface ScrollMetrics {
  scrollTop: number;
  scrollHeight: number;
  clientHeight: number;
}

export interface SmoothFollow {
  stop: () => void;
}

/** Whether the viewport is close enough to the bottom to keep following it. */
export function isNearBottom(el: ScrollMetrics, threshold = 48): boolean {
  return el.scrollHeight - el.scrollTop - el.clientHeight <= threshold;
}

/**
 * Smoothly ease the viewport toward the bottom. The loop keeps running while
 * content grows (streaming), instead of restarting a native smooth scroll on
 * every token. Call `stop()` when the user scrolls away.
 */
export function startSmoothFollow(
  el: ScrollMetrics,
  onDone?: () => void
): SmoothFollow {
  let stopped = false;
  let frame: number | null = null;

  const step = () => {
    frame = null;
    if (stopped) return;

    const target = Math.max(0, el.scrollHeight - el.clientHeight);
    const distance = target - el.scrollTop;

    if (distance <= 1) {
      el.scrollTop = target;
      stopped = true;
      onDone?.();
      return;
    }

    el.scrollTop = Math.min(
      target,
      el.scrollTop + Math.max(1, Math.ceil(distance * 0.2))
    );
    frame = requestAnimationFrame(step);
  };

  frame = requestAnimationFrame(step);

  return {
    stop() {
      stopped = true;
      if (frame !== null) cancelAnimationFrame(frame);
      frame = null;
    },
  };
}
