<script setup lang="ts">
import { computed, ref } from "vue";

const props = withDefaults(
  defineProps<{
    currency?: "USD" | "EUR";
    maxSeats?: number;
  }>(),
  {
    currency: "USD",
    maxSeats: 100,
  },
);

const symbol = computed(() => (props.currency === "EUR" ? "€" : "$"));

const seats = ref(15);
const usage = ref<"light" | "typical" | "heavy">("typical");

const profiles = {
  light: {
    label: "Light (10 docs/mo per user)",
    apiPerUserMonth: 0.9,
  },
  typical: {
    label: "Typical (35 docs/mo per user)",
    apiPerUserMonth: 2.8,
  },
  heavy: {
    label: "Heavy (120 docs/mo per user)",
    apiPerUserMonth: 8.5,
  },
};

const copilotMonthly = computed(() => seats.value * 30);
const seatSaasMonthly = computed(() => seats.value * 25);

const odbLicenseMonthly = computed(() => {
  if (seats.value <= 30) return 0;
  if (props.currency === "EUR") {
    if (seats.value <= 100) return Math.round(5000 / 12);
    if (seats.value <= 250) return Math.round(10000 / 12);
    return Math.round(20000 / 12);
  }
  if (seats.value <= 100) return Math.round(5400 / 12);
  if (seats.value <= 250) return Math.round(10800 / 12);
  return Math.round(21600 / 12);
});

const odbApiMonthly = computed(() =>
  Math.round(seats.value * profiles[usage.value].apiPerUserMonth),
);

const odbTotalMonthly = computed(() => odbLicenseMonthly.value + odbApiMonthly.value);
const annualSavingsVsCopilot = computed(
  () => (copilotMonthly.value - odbTotalMonthly.value) * 12,
);

const odbLicenseLabel = computed(() => {
  if (seats.value <= 30) return `${fmt(0)} license (≤30 users)`;
  if (seats.value <= 100) return `${fmt(odbLicenseMonthly.value)}/mo Team license`;
  if (seats.value <= 250) return `${fmt(odbLicenseMonthly.value)}/mo Business license`;
  return `${fmt(odbLicenseMonthly.value)}/mo Enterprise license`;
});

const seatPresets = computed(() => {
  const base = [1, 5, 15, 30, 50, 100];
  if (props.maxSeats >= 250) return [...base, 250];
  return base.filter((n) => n <= props.maxSeats);
});

function fmt(n: number): string {
  return symbol.value + n.toLocaleString("en-US");
}
</script>

<template>
  <figure class="calc-demo">
    <div class="calc-head">
      <span class="calc-title"><span class="calc-gt">&gt;</span> seat subscription vs pay-per-token calculator</span>
      <span class="calc-badge">FREE UP TO 30 USERS</span>
    </div>

    <div class="calc-controls">
      <div class="calc-control">
        <label for="calc-seats-range" class="calc-label">
          Team size: <strong>{{ seats }} {{ seats === 1 ? "user" : "users" }}</strong>
        </label>
        <input
          id="calc-seats-range"
          v-model.number="seats"
          type="range"
          min="1"
          :max="maxSeats"
          step="1"
          class="calc-range"
        />
        <div class="calc-presets">
          <button
            v-for="n in seatPresets"
            :key="n"
            type="button"
            class="calc-chip"
            :class="{ on: seats === n }"
            @click="seats = n"
          >
            {{ n }}
          </button>
        </div>
      </div>

      <div class="calc-control">
        <span class="calc-label">Monthly usage per person:</span>
        <div class="calc-presets">
          <button
            v-for="(p, key) in profiles"
            :key="key"
            type="button"
            class="calc-chip"
            :class="{ on: usage === key }"
            @click="usage = key"
          >
            {{ p.label }}
          </button>
        </div>
      </div>
    </div>

    <div class="calc-grid">
      <div class="calc-card">
        <div class="calc-kicker">PER-SEAT ADD-ON</div>
        <div class="calc-name">M365 Copilot</div>
        <div class="calc-price">{{ fmt(copilotMonthly) }}<span>/mo</span></div>
        <div class="calc-sub">{{ fmt(copilotMonthly * 12) }}/year · $30/seat</div>
      </div>

      <div class="calc-card">
        <div class="calc-kicker">PER-SEAT TEAM PLAN</div>
        <div class="calc-name">ChatGPT / Claude Team</div>
        <div class="calc-price">{{ fmt(seatSaasMonthly) }}<span>/mo</span></div>
        <div class="calc-sub">{{ fmt(seatSaasMonthly * 12) }}/year · $25/seat</div>
      </div>

      <div class="calc-card calc-card-brand">
        <div class="calc-kicker calc-kicker-brand">BYOK · PAY PER TOKEN</div>
        <div class="calc-name">OpenDocBot + API Key</div>
        <div class="calc-price calc-price-brand">{{ fmt(odbTotalMonthly) }}<span>/mo</span></div>
        <div class="calc-sub">
          {{ fmt(odbApiMonthly) }}/mo API tokens + {{ odbLicenseLabel }}
        </div>
      </div>
    </div>

    <div class="calc-footer">
      <span class="calc-gt">&gt;</span>
      Estimated annual difference vs M365 Copilot:
      <strong class="calc-save">{{ fmt(annualSavingsVsCopilot) }}/year saved</strong>
      <span class="calc-note">(assuming automatic prompt caching on multi-turn edits)</span>
    </div>
  </figure>
</template>

<style scoped>
.calc-demo {
  margin: 2rem 0;
  padding: 18px 20px;
  border: 1px solid var(--vp-c-border);
  border-radius: 8px;
  background: #080a08;
  box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.4), 0 14px 34px rgba(0, 0, 0, 0.4);
  font-family: var(--vp-font-family-mono);
}

.calc-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  padding-bottom: 12px;
  border-bottom: 1px solid var(--vp-c-border);
  flex-wrap: wrap;
}

.calc-title {
  color: var(--vp-c-text-3);
  font-size: 11px;
  letter-spacing: 0.04em;
}

.calc-gt {
  margin-right: 6px;
  color: var(--vp-c-brand-1);
}

.calc-badge {
  padding: 2px 7px;
  border: 1px solid rgba(61, 220, 132, 0.45);
  border-radius: 4px;
  background: rgba(61, 220, 132, 0.12);
  color: var(--vp-c-brand-1);
  font-size: 9.5px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.calc-controls {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 16px;
}

.calc-control {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.calc-label {
  color: var(--vp-c-text-2);
  font-size: 12px;
}

.calc-label strong {
  color: var(--vp-c-brand-1);
}

.calc-range {
  width: 100%;
  accent-color: var(--vp-c-brand-1);
  cursor: pointer;
}

.calc-presets {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.calc-chip {
  appearance: none;
  padding: 4px 9px;
  border: 1px solid var(--vp-c-border);
  border-radius: 4px;
  background: var(--vp-c-bg-alt);
  color: var(--vp-c-text-2);
  font-family: var(--vp-font-family-mono);
  font-size: 11px;
  cursor: pointer;
  transition: border-color 0.15s, color 0.15s, background 0.15s;
}

.calc-chip.on,
.calc-chip:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  background: rgba(61, 220, 132, 0.08);
}

.calc-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 18px;
}

.calc-card {
  padding: 14px;
  border: 1px solid var(--vp-c-border);
  border-radius: 6px;
  background: var(--vp-c-bg-alt);
}

.calc-card-brand {
  border-color: rgba(61, 220, 132, 0.5);
  background: rgba(61, 220, 132, 0.04);
  box-shadow: 0 0 22px rgba(61, 220, 132, 0.08);
}

.calc-kicker {
  color: var(--vp-c-text-3);
  font-size: 9px;
  letter-spacing: 0.08em;
}

.calc-kicker-brand {
  color: var(--vp-c-brand-1);
}

.calc-name {
  margin-top: 4px;
  color: var(--vp-c-text-1);
  font-size: 13px;
  font-weight: 700;
}

.calc-price {
  margin-top: 8px;
  color: var(--vp-c-text-1);
  font-size: 22px;
  font-weight: 700;
}

.calc-price span {
  color: var(--vp-c-text-3);
  font-size: 12px;
  font-weight: 400;
}

.calc-price-brand {
  color: var(--vp-c-brand-1);
}

.calc-sub {
  margin-top: 6px;
  color: var(--vp-c-text-3);
  font-size: 10.5px;
  line-height: 1.45;
}

.calc-footer {
  margin-top: 14px;
  padding-top: 12px;
  border-top: 1px dashed var(--vp-c-divider);
  color: var(--vp-c-text-2);
  font-size: 12px;
}

.calc-save {
  color: var(--vp-c-brand-1);
}

.calc-note {
  margin-left: 6px;
  color: var(--vp-c-text-3);
  font-size: 11px;
}

@media (max-width: 720px) {
  .calc-controls,
  .calc-grid {
    grid-template-columns: 1fr;
  }
}
</style>
