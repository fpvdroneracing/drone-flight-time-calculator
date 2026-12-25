// Generated from the fpv-calculators core (https://github.com/fpvdroneracing/fpv-calculators). Do not edit by hand.
// Input checks, result lines with the rounding and wording of fpvdrone.racing/tools/flight-time-calculator, and `report`.
import { flightMinutes, hoverCurrentA, packVoltage, packWh, type Chemistry } from "./flighttime.js";
import { LABELS } from "./labels.js";
import { TEXTS, type Locale } from "./texts.js";

export type ComputeError = "invalid" | "overlapInvalid" | "usableInvalid" | "rateInvalid" | "packsInvalid";
export type Computed<T> = { ok: true; value: T } | { ok: false; error: ComputeError };

const bad = (error: ComputeError = "invalid"): { ok: false; error: ComputeError } => ({ ok: false, error });
const num = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const pos = (v: unknown): v is number => num(v) && v > 0;

export type FlightInput = {
  capacityMah: number;
  cells: number; // cells in series, 1–14
  chemistry?: Chemistry; // default "lipo"
  usablePct?: number; // 10–100, default 80
} & ({ mode: "current"; avgCurrentA: number } | { mode: "weight"; weightG: number; efficiencyGPerW: number });

export interface FlightResult {
  minutes: number;
  clock: string; // m:ss
  voltage: number;
  wh: number;
  amps: number;
}

export function computeFlight(i: FlightInput): Computed<FlightResult> {
  const usable = i.usablePct ?? 80;
  const chemistry = i.chemistry ?? "lipo";
  let voltage: number;
  try {
    voltage = packVoltage(i.cells, chemistry);
  } catch {
    return bad();
  }
  if (!pos(voltage) || !pos(i.capacityMah)) return bad();
  if (!num(usable) || usable < 10 || usable > 100) return bad("usableInvalid");
  let amps: number;
  if (i.mode === "current") amps = i.avgCurrentA;
  else if (i.mode === "weight") {
    if (!pos(i.weightG) || !pos(i.efficiencyGPerW)) return bad();
    amps = hoverCurrentA(i.weightG, i.efficiencyGPerW, voltage);
  } else return bad();
  if (!pos(amps)) return bad();
  const minutes = flightMinutes(i.capacityMah, usable / 100, amps);
  const total = Math.round(minutes * 60);
  return {
    ok: true,
    value: {
      minutes,
      clock: `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`,
      voltage,
      wh: packWh(i.capacityMah, voltage),
      amps,
    },
  };
}

export interface Row { label: string; value: string }
export interface Lines { rows: Row[]; notes: string[] }

const tag = (l: Locale) => (l === "ro" ? "ro-RO" : "en-GB");
const fmt = (l: Locale, n: number, digits: number) =>
  new Intl.NumberFormat(tag(l), { maximumFractionDigits: digits, minimumFractionDigits: digits }).format(n);

/** Fills "{name}" and "{name, plural, one {# x} other {# y}}" placeholders. */
export function fill(template: string, values: Record<string, number>, locale: Locale): string {
  const plural = template.replace(/\{(\w+), plural, ((?:\w+ \{[^{}]*\}\s*)+)\}/g, (_, name: string, forms: string) => {
    const n = values[name];
    const map: Record<string, string> = {};
    for (const m of forms.matchAll(/(\w+) \{([^{}]*)\}/g)) map[m[1]] = m[2];
    const form = map[new Intl.PluralRules(tag(locale)).select(n)] ?? map.other ?? "";
    return form.replace(/#/g, String(n));
  });
  return plural.replace(/\{(\w+)\}/g, (_, name: string) => String(values[name]));
}

export function flightLines(r: FlightResult, l: Locale): Lines {
  const t = LABELS[l].flight;
  return {
    rows: [
      { label: t.time, value: `${fmt(l, r.minutes, 1)} min` },
      { label: t.timeClock, value: `${r.clock} ${t.clockUnit}` },
      { label: t.voltage, value: `${fmt(l, r.voltage, 1)} V` },
      { label: t.energy, value: `${fmt(l, r.wh, 1)} Wh` },
      { label: t.currentUsed, value: `${fmt(l, r.amps, 1)} A` },
    ],
    notes: [],
  };
}

export interface Report {
  title: string;
  ok: boolean;
  /** Present when ok is false: what to fix. */
  message?: string;
  values?: FlightResult;
  rows: Row[];
  notes: string[];
  factorsTitle: string;
  factors: readonly string[];
  disclaimer: string;
  url: string;
}

/** Checks the input, runs the maths and returns the values, the formatted lines, the factors that change real results and the no-liability note. */
export function report(input: FlightInput, locale: Locale = "en"): Report {
  const text = TEXTS[locale];
  const base = { title: text.title, factorsTitle: text.factorsTitle, factors: text.factors, disclaimer: text.disclaimer, url: TEXTS.url[locale] };
  const c: Computed<FlightResult> = typeof input === "object" && input !== null ? computeFlight(input) : { ok: false, error: "invalid" };
  if (!c.ok) {
    const L = LABELS[locale];
    return { ...base, ok: false, message: c.error === "usableInvalid" ? L.flight.usableInvalid : L.invalid, rows: [], notes: [] };
  }
  return { ...base, ok: true, values: c.value, ...flightLines(c.value, locale) };
}
