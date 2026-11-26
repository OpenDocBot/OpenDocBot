import { afterEach, describe, expect, it, vi } from "vitest";
import {
  isNearBottom,
  startSmoothFollow,
  type ScrollMetrics,
} from "../../lib/scroll";

function metrics(overrides: Partial<ScrollMetrics> = {}): ScrollMetrics {
  return {
    scrollTop: 0,
    scrollHeight: 1000,
    clientHeight: 400,
    ...overrides,
  };
}

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("isNearBottom", () => {
  it("is true at the bottom", () => {
    expect(isNearBottom(metrics({ scrollTop: 600 }))).toBe(true);
  });

  it("is true within the threshold", () => {
    expect(isNearBottom(metrics({ scrollTop: 570 }))).toBe(true);
  });

  it("is false when scrolled away", () => {
    expect(isNearBottom(metrics({ scrollTop: 0 }))).toBe(false);
  });
});

describe("startSmoothFollow", () => {
  it("eases to the bottom and calls onDone once", () => {
    const frames: FrameRequestCallback[] = [];
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      frames.push(cb);
      return frames.length;
    });
    vi.stubGlobal("cancelAnimationFrame", vi.fn());

    const el = metrics();
    const onDone = vi.fn();
    const follow = startSmoothFollow(el, onDone);

    for (let i = 0; i < 100 && frames.length > 0; i++) {
      frames.shift()!(0);
    }

    expect(el.scrollTop).toBe(600);
    expect(onDone).toHaveBeenCalledTimes(1);
    follow.stop();
  });

  it("does not move after stop", () => {
    const frames: FrameRequestCallback[] = [];
    vi.stubGlobal("requestAnimationFrame", (cb: FrameRequestCallback) => {
      frames.push(cb);
      return frames.length;
    });
    vi.stubGlobal("cancelAnimationFrame", vi.fn());

    const el = metrics();
    const onDone = vi.fn();
    const follow = startSmoothFollow(el, onDone);
    follow.stop();

    frames.shift()?.(0);

    expect(el.scrollTop).toBe(0);
    expect(onDone).not.toHaveBeenCalled();
  });
});
