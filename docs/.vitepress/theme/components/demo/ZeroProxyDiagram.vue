<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref } from "vue";
import { useStageScale } from "./useStageScale";

const DESIGN_WIDTH = 860;
const DESIGN_HEIGHT = 420;
const PHASE_MS = [5000, 5600];
const TOTAL = PHASE_MS.reduce((total, value) => total + value, 0);

const root = ref<HTMLElement | null>(null);
const frame = ref<HTMLElement | null>(null);
const { scale } = useStageScale(frame, DESIGN_WIDTH);

const elapsed = ref(0);
const reduced = ref(false);
const active = ref(true);
const manual = ref(false);
const cycle = ref(0);

let inView = true;
let raf = 0;
let last = 0;
let observer: IntersectionObserver | null = null;
let media: MediaQueryList | null;
let onMedia: ((event: MediaQueryListEvent) => void) | null = null;
let onVisibility: (() => void) | null = null;

const phase = computed(() => (elapsed.value < PHASE_MS[0] ? 0 : 1));

const steps = [
  {
    n: "1/2",
    title: "Traditional SaaS add-in",
    text: "Document text passes through the add-in vendor's backend before reaching the LLM, adding a second data processor.",
  },
  {
    n: "2/2",
    title: "OpenDocBot zero-proxy path",
    text: "Document text travels straight from your Office client to your configured provider endpoint.",
  },
];

const current = computed(() => steps[phase.value]);

function tick(now: number) {
  raf = requestAnimationFrame(tick);
  if (!active.value || reduced.value || manual.value) {
    last = now;
    return;
  }
  const dt = Math.min(now - last, 100);
  last = now;
  elapsed.value = (elapsed.value + dt) % TOTAL;
}

function updateActive() {
  active.value = inView && !document.hidden;
  last = performance.now();
}

function goTo(index: number) {
  const start = [0, PHASE_MS[0]];
  const target = (index + steps.length) % steps.length;
  manual.value = true;
  elapsed.value = start[target];
  cycle.value += 1;
  last = performance.now();
  active.value = inView && !document.hidden;
}

onMounted(() => {
  if (typeof window === "undefined") return;
  last = performance.now();
  raf = requestAnimationFrame(tick);

  if (typeof window.matchMedia === "function") {
    media = window.matchMedia("(prefers-reduced-motion: reduce)");
    reduced.value = media.matches;
    onMedia = (event) => {
      reduced.value = event.matches;
      if (!event.matches) manual.value = false;
      last = performance.now();
    };
    media.addEventListener("change", onMedia);
  }

  onVisibility = updateActive;
  document.addEventListener("visibilitychange", onVisibility);

  if (typeof IntersectionObserver !== "undefined" && root.value) {
    observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        updateActive();
      },
      { threshold: 0.2 },
    );
    observer.observe(root.value);
  }
});

onBeforeUnmount(() => {
  cancelAnimationFrame(raf);
  observer?.disconnect();
  if (media && onMedia) media.removeEventListener("change", onMedia);
  if (onVisibility) document.removeEventListener("visibilitychange", onVisibility);
});
</script>

<template>
  <figure
    ref="root"
    class="zp-demo"
    :class="{
      'zp-phase-0': phase === 0,
      'zp-phase-1': phase === 1,
      'zp-static': reduced,
    }"
  >
    <div class="zp-top">
      <span class="zp-top-title"><span class="zp-gt">&gt;</span> data path comparison</span>
      <div class="zp-tabs">
        <button
          type="button"
          class="zp-tab"
          :class="{ on: phase === 0 && !reduced }"
          @click="goTo(0)"
        >
          1. Proxy Add-in
        </button>
        <button
          type="button"
          class="zp-tab"
          :class="{ on: phase === 1 || reduced }"
          @click="goTo(1)"
        >
          2. OpenDocBot Zero-Proxy
        </button>
      </div>
    </div>

    <div class="zp-frame-wrap">
      <div ref="frame" class="zp-frame">
        <div class="zp-stage" :style="{ zoom: scale }" aria-hidden="true">
          <div class="zp-grid" />

          <svg class="zp-lines" :viewBox="`0 0 ${DESIGN_WIDTH} ${DESIGN_HEIGHT}`">
            <!-- Top lane: Traditional proxy path -->
            <path d="M 225 115 L 335 115" class="zp-path zp-warn-path" pathLength="100" />
            <path d="M 525 115 L 635 115" class="zp-path zp-warn-path" pathLength="100" />

            <g v-if="!reduced && phase === 0" :key="`w-${cycle}`">
              <path d="M 225 115 L 335 115" class="zp-pulse zp-warn-pulse" pathLength="100" />
              <path
                d="M 525 115 L 635 115"
                class="zp-pulse zp-warn-pulse"
                pathLength="100"
                style="animation-delay: -0.45s"
              />
            </g>

            <!-- Bottom lane: OpenDocBot direct path -->
            <path
              d="M 225 305 C 340 305 520 305 635 305"
              class="zp-path zp-good-path"
              pathLength="100"
            />

            <g v-if="!reduced && phase === 1" :key="`g-${cycle}`">
              <path
                d="M 225 305 C 340 305 520 305 635 305"
                class="zp-pulse zp-good-pulse"
                pathLength="100"
              />
            </g>

            <circle cx="225" cy="115" r="3" class="zp-node zp-warn-node" />
            <circle cx="335" cy="115" r="3" class="zp-node zp-warn-node" />
            <circle cx="525" cy="115" r="3" class="zp-node zp-warn-node" />
            <circle cx="635" cy="115" r="3" class="zp-node zp-warn-node" />

            <circle cx="225" cy="305" r="3.5" class="zp-node zp-good-node" />
            <circle cx="635" cy="305" r="3.5" class="zp-node zp-good-node" />
          </svg>

          <!-- Lane 1 Header -->
          <div class="zp-lane-label" style="top: 26px; left: 40px">
            <span class="zp-dot-warn" /> TYPICAL SAAS OFFICE ADD-IN (TWO PROCESSORS IN SCOPE)
          </div>

          <!-- Lane 1 Cards -->
          <div class="zp-card zp-card-warn" style="top: 62px; left: 40px; width: 185px">
            <div class="zp-kicker">WORKSTATION</div>
            <div class="zp-title">Word / Excel</div>
            <div class="zp-sub">Document + prompt</div>
          </div>

          <div class="zp-card zp-card-warn zp-middle-warn" style="top: 62px; left: 335px; width: 190px">
            <div class="zp-kicker zp-kicker-warn">INTERMEDIARY</div>
            <div class="zp-title">Add-in Backend</div>
            <div class="zp-sub">Vendor server, logs &amp; billing proxy</div>
            <div class="zp-badge zp-badge-warn">EXTRA BAA / DPA NEEDED</div>
          </div>

          <div class="zp-card zp-card-warn" style="top: 62px; left: 635px; width: 185px">
            <div class="zp-kicker">MODEL API</div>
            <div class="zp-title">AI Provider</div>
            <div class="zp-sub">Vendor-managed account</div>
          </div>

          <!-- Lane 2 Header -->
          <div class="zp-lane-label zp-lane-good" style="top: 216px; left: 40px">
            <span class="zp-dot-good" /> OPENDOCBOT CLIENT-SIDE ARCHITECTURE (DIRECT TO YOUR PROVIDER)
          </div>

          <!-- Lane 2 Cards -->
          <div class="zp-card zp-card-good" style="top: 252px; left: 40px; width: 185px">
            <div class="zp-kicker">WORKSTATION</div>
            <div class="zp-title">Office WebView</div>
            <div class="zp-sub">Key in localStorage · local OCR</div>
          </div>

          <div class="zp-bypass-pill" style="top: 268px; left: 335px; width: 190px">
            <span class="zp-bypass-tag">NO OPENDOCBOT BACKEND</span>
            <span class="zp-bypass-sub">Direct HTTPS from Office WebView</span>
          </div>

          <div class="zp-card zp-card-good" style="top: 252px; left: 635px; width: 185px">
            <div class="zp-kicker zp-kicker-good">YOUR CONTRACT</div>
            <div class="zp-title">Your AI Provider</div>
            <div class="zp-sub">OpenAI BAA · Bedrock · Ollama</div>
            <div class="zp-badge zp-badge-good">COVERED BY YOUR BAA / DPA</div>
          </div>
        </div>
      </div>
    </div>

    <div class="zp-caption">
      <span class="zp-gt">&gt;</span>
      <span class="zp-step">{{ current.n }}</span>
      <span class="zp-caption-title">{{ current.title }}</span>
      <span class="zp-caption-text">{{ current.text }}</span>
    </div>

    <figcaption class="zp-sr">
      Comparison diagram: a traditional SaaS Office add-in routes document prompts through the add-in
      vendor's backend server before reaching the AI provider, requiring a second BAA or DPA.
      OpenDocBot runs 100% client-side in Office and sends requests directly from your workstation to
      your configured AI provider.
    </figcaption>
  </figure>
</template>

<style scoped>
.zp-demo {
  margin: 2rem 0;
}

.zp-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  max-width: 860px;
  margin: 0 auto 10px;
  flex-wrap: wrap;
}

.zp-top-title {
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  letter-spacing: 0.04em;
}

.zp-gt {
  margin-right: 6px;
  color: var(--vp-c-brand-1);
}

.zp-tabs {
  display: flex;
  gap: 6px;
}

.zp-tab {
  appearance: none;
  padding: 4px 10px;
  border: 1px solid var(--vp-c-border);
  border-radius: 4px;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  cursor: pointer;
  transition: border-color 0.18s, color 0.18s;
}

.zp-tab.on,
.zp-tab:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.zp-frame-wrap {
  max-width: 860px;
  margin: 0 auto;
  overflow-x: auto;
}

.zp-frame {
  position: relative;
  width: 100%;
  max-width: 860px;
  aspect-ratio: 860 / 420;
  margin: 0 auto;
  overflow: hidden;
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  background: #080a08;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.4), 0 14px 34px rgba(0, 0, 0, 0.4);
}

.zp-stage {
  position: absolute;
  top: 0;
  left: 0;
  width: 860px;
  height: 420px;
  transform-origin: top left;
}

.zp-grid {
  position: absolute;
  inset: 0;
  background-image: linear-gradient(rgba(61, 220, 132, 0.035) 1px, transparent 1px),
    linear-gradient(90deg, rgba(61, 220, 132, 0.035) 1px, transparent 1px);
  background-size: 34px 34px;
  mask-image: radial-gradient(ellipse at center, black 25%, transparent 78%);
  pointer-events: none;
}

.zp-lines {
  position: absolute;
  inset: 0;
  width: 860px;
  height: 420px;
}

.zp-path {
  fill: none;
  stroke-width: 1.6;
}

.zp-warn-path {
  stroke: rgba(217, 164, 65, 0.35);
}

.zp-good-path {
  stroke: rgba(61, 220, 132, 0.45);
}

.zp-pulse {
  fill: none;
  stroke-width: 2.4;
  stroke-linecap: round;
  stroke-dasharray: 4 96;
  animation: zp-dash 1.2s linear infinite;
}

.zp-warn-pulse {
  stroke: #d9a441;
  filter: drop-shadow(0 0 5px rgba(217, 164, 65, 0.75));
}

.zp-good-pulse {
  stroke: var(--vp-c-brand-1);
  filter: drop-shadow(0 0 5px rgba(61, 220, 132, 0.85));
}

.zp-node {
  transition: fill 0.3s;
}

.zp-warn-node {
  fill: #d9a441;
}

.zp-good-node {
  fill: var(--vp-c-brand-1);
}

.zp-lane-label {
  position: absolute;
  display: flex;
  align-items: center;
  gap: 7px;
  color: #8d988d;
  font-family: var(--vp-font-family-mono);
  font-size: 9px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
}

.zp-lane-good {
  color: #bff2cf;
}

.zp-dot-warn,
.zp-dot-good {
  width: 6px;
  height: 6px;
  border-radius: 50%;
}

.zp-dot-warn {
  background: #d9a441;
}

.zp-dot-good {
  background: var(--vp-c-brand-1);
  box-shadow: 0 0 8px rgba(61, 220, 132, 0.8);
}

.zp-card {
  position: absolute;
  box-sizing: border-box;
  padding: 12px 14px;
  border-radius: 8px;
  background: #0b0e0b;
  font-family: var(--vp-font-family-mono);
  transition: border-color 0.3s, opacity 0.3s, box-shadow 0.3s;
}

.zp-card-warn {
  border: 1px solid rgba(217, 164, 65, 0.32);
}

.zp-phase-1 .zp-card-warn {
  opacity: 0.55;
}

.zp-card-good {
  border: 1px solid rgba(61, 220, 132, 0.45);
  box-shadow: 0 0 22px rgba(61, 220, 132, 0.1);
}

.zp-phase-0 .zp-card-good {
  opacity: 0.65;
}

.zp-kicker {
  color: #6d7a6d;
  font-size: 8.5px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
}

.zp-kicker-warn {
  color: #d9a441;
}

.zp-kicker-good {
  color: var(--vp-c-brand-1);
}

.zp-title {
  margin-top: 4px;
  color: #e8ede8;
  font-size: 13.5px;
  font-weight: 700;
}

.zp-sub {
  margin-top: 4px;
  color: #9aa69a;
  font-size: 9.5px;
  line-height: 1.4;
}

.zp-badge {
  display: inline-block;
  margin-top: 8px;
  padding: 2px 6px;
  border-radius: 3px;
  font-size: 8px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.zp-badge-warn {
  background: rgba(217, 164, 65, 0.14);
  border: 1px solid rgba(217, 164, 65, 0.4);
  color: #f0c36d;
}

.zp-badge-good {
  background: rgba(61, 220, 132, 0.14);
  border: 1px solid rgba(61, 220, 132, 0.45);
  color: var(--vp-c-brand-1);
}

.zp-bypass-pill {
  position: absolute;
  box-sizing: border-box;
  padding: 8px 10px;
  border: 1px dashed rgba(61, 220, 132, 0.45);
  border-radius: 6px;
  background: rgba(11, 16, 11, 0.92);
  text-align: center;
  font-family: var(--vp-font-family-mono);
}

.zp-bypass-tag {
  display: block;
  color: var(--vp-c-brand-1);
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.zp-bypass-sub {
  display: block;
  margin-top: 3px;
  color: #9aa69a;
  font-size: 8.5px;
}

.zp-caption {
  display: flex;
  flex-wrap: wrap;
  gap: 2px 10px;
  max-width: 860px;
  margin: 12px auto 0;
  color: var(--vp-c-text-3);
  font-family: var(--vp-font-family-mono);
  font-size: 12px;
  line-height: 1.55;
}

.zp-step {
  color: var(--vp-c-brand-1);
  font-weight: 700;
}

.zp-caption-title {
  color: var(--vp-c-text-1);
  font-weight: 700;
}

.zp-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

@keyframes zp-dash {
  from {
    stroke-dashoffset: 100;
  }
  to {
    stroke-dashoffset: 0;
  }
}

@media (max-width: 640px) {
  .zp-frame {
    width: 620px;
    max-width: none;
    margin: 0;
  }
}
</style>
