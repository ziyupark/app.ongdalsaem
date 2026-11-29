// Air quality → grade → home-cooking sentence (docs/05-behavior.md §6.11). Pure logic, no React Native imports, so tests/airQuality.test.ts
// runs it in plain Node. All words come from src/copy/airquality-copy.<lang>.json.

export const AIR_GRADES = ['good', 'normal', 'bad', 'veryBad'] as const;
export type AirGrade = (typeof AIR_GRADES)[number];
export type AirCompare = 'better' | 'worse' | 'same';

export type AirTimeSlot = 'morning' | 'lunch' | 'dinner' | 'night';
export type AirTemplate = { id: string; text: string; action?: string };

/** What the card reads from src/copy/airquality-copy.<lang>.json (English only for now). */
export type AirCopy = {
  version: number;
  /** "{menu}" — replaced by a dish name. */
  placeholder: string;
  timeSlots: Record<AirTimeSlot, { label: string; from: string; to: string }>;
  grades: Record<AirGrade, {
    label: string;
    status: string;
    /** Cooking method labels (values of `methods`), or ["*"] for any dish. */
    allowedMethods: string[];
    templates: Record<AirTimeSlot, AirTemplate[]>;
    fallback: AirTemplate;
  }>;
  compare: Record<AirCompare, string>;
  states: Record<'locationDenied' | 'noData', { text: string; button: string | null }>;
  /** `value` = the full reading for screen readers ("{value} µg/m³"); on screen the number and `unit` are two texts. */
  labels: Record<'title' | 'pm10' | 'pm25' | 'value' | 'unit' | 'basedAt' | 'loading', string>;
  /** Cooking method key (foods.cooking_methods) → its label in this language. */
  methods: Record<string, string>;
};

// ------------------------------------------------------------------------------------------- grade

/** 환경부 기준 (µg/m³, upper bound of each grade): PM10 30 · 80 · 150, PM2.5 15 · 35 · 75. */
const PM10_MAX = [30, 80, 150] as const;
const PM25_MAX = [15, 35, 75] as const;
/** AQI-only sources (0–500 scale): 50 · 100 · 200. */
const AQI_MAX = [50, 100, 200] as const;

const valid = (v: number | null | undefined): v is number => typeof v === 'number' && Number.isFinite(v) && v >= 0;

/** Values are compared as whole numbers — the same rounding the card shows, so "30" is always 좋음. */
function bucket(v: number, max: readonly [number, number, number]): AirGrade {
  const n = Math.round(v);
  return n <= max[0] ? 'good' : n <= max[1] ? 'normal' : n <= max[2] ? 'bad' : 'veryBad';
}

export const gradePm10 = (v: number) => bucket(v, PM10_MAX);
export const gradePm25 = (v: number) => bucket(v, PM25_MAX);
export const gradeAqi = (v: number) => bucket(v, AQI_MAX);

export const worseGrade = (a: AirGrade, b: AirGrade): AirGrade => (AIR_GRADES.indexOf(a) >= AIR_GRADES.indexOf(b) ? a : b);

/**
 * Concentrations first (the worse of PM10 and PM2.5); only when neither is there, a 0–500 AQI. null = no usable value.
 * (OpenWeather's own `main.aqi` is a 1–5 scale — never pass it here.)
 */
export function airGrade(r: { pm10?: number | null; pm25?: number | null; aqi?: number | null }): AirGrade | null {
  const g = [valid(r.pm10) ? gradePm10(r.pm10) : null, valid(r.pm25) ? gradePm25(r.pm25) : null].filter((x): x is AirGrade => !!x);
  if (g.length) return g.reduce(worseGrade);
  return valid(r.aqi) ? gradeAqi(r.aqi) : null;
}

/** Yesterday at this time vs now, by grade. */
export function compareGrades(now: AirGrade, yesterday: AirGrade): AirCompare {
  const d = AIR_GRADES.indexOf(now) - AIR_GRADES.indexOf(yesterday);
  return d < 0 ? 'better' : d > 0 ? 'worse' : 'same';
}

/**
 * Where the marker sits on the gradient bar, 0–1. Each grade owns a quarter (good 0–¼ · normal ¼–½ · bad ½–¾ ·
 * very bad ¾–1); inside it the value moves linearly (very bad tops out at twice its lower bound). The worse of PM10 and
 * PM2.5 wins, as for the grade; AQI only when there are no concentrations.
 */
const SCALE = { pm10: [0, 30, 80, 150, 300], pm25: [0, 15, 35, 75, 150], aqi: [0, 50, 100, 200, 400] } as const;
function along(v: number, s: readonly number[]) {
  const n = Math.round(v);
  for (let i = 0; i < 4; i++) {
    const lo = i === 0 ? s[0] : s[i] + 1;
    if (n <= s[i + 1] || i === 3) return Math.min(1, (i + Math.max(0, Math.min(1, (n - lo) / (s[i + 1] - lo)))) / 4);
  }
  return 1;
}
export function barPosition(r: { pm10?: number | null; pm25?: number | null; aqi?: number | null }): number | null {
  const p = [valid(r.pm10) ? along(r.pm10, SCALE.pm10) : null, valid(r.pm25) ? along(r.pm25, SCALE.pm25) : null].filter((x): x is number => x != null);
  if (p.length) return Math.max(...p);
  return valid(r.aqi) ? along(r.aqi, SCALE.aqi) : null;
}

/**
 * The card's vertical gauge (Figma Air Quality Card · Gauge): which track it shows and where the dot sits, 0 = top · 1 = bottom.
 * **Up = cleaner.** Good and Very bad each fill their own track; Moderate and Unhealthy share one (green → grey → amber):
 * Moderate in its top half, Unhealthy in its bottom half. Inside a grade the dot follows `barPosition`.
 */
export type GaugeTrack = 'good' | 'middle' | 'veryBad';
export function gaugeDot(position: number, grade: AirGrade): { track: GaugeTrack; y: number } {
  const p = Math.max(0, Math.min(1, position));
  // The grade decides the track (a value right on a boundary, e.g. PM2.5 15 = 0.25, is still Good).
  const i = AIR_GRADES.indexOf(grade);
  const f = Math.max(0, Math.min(1, p * 4 - i));
  if (i === 0) return { track: 'good', y: f };
  if (i === 3) return { track: 'veryBad', y: f };
  return { track: 'middle', y: (i - 1 + f) / 2 };
}

// ------------------------------------------------------------------------------------------- time slot

const minutes = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + (m || 0);
};

/** The copy's time slot for a local time — `from` inclusive, `to` exclusive; a slot may wrap past midnight (night). */
export function timeSlotAt(date: Date, slots: AirCopy['timeSlots']): AirTimeSlot {
  const t = date.getHours() * 60 + date.getMinutes();
  for (const [key, s] of Object.entries(slots) as [AirTimeSlot, AirCopy['timeSlots'][AirTimeSlot]][]) {
    const from = minutes(s.from);
    const to = minutes(s.to);
    if (from <= to ? t >= from && t < to : t >= from || t < to) return key;
  }
  return 'night';
}

// ------------------------------------------------------------------------------------------- menus

/** Cooking method keys a grade allows, or 'any' (["*"]). Labels are mapped back to keys through `copy.methods`. */
export function allowedMethodKeys(copy: AirCopy, grade: AirGrade): string[] | 'any' {
  const labels = copy.grades[grade].allowedMethods;
  if (labels.includes('*')) return 'any';
  const byLabel = new Map(Object.entries(copy.methods).map(([k, label]) => [label, k]));
  return labels.map((l) => byLabel.get(l)).filter((k): k is string => !!k);
}

export type MenuDish = { id: string; name: string; methods: string[]; acorns: number; neighborhood: string | null; city: string | null; createdAt: number };
export type MenuPick = { id: string; name: string };

/**
 * Dishes whose cooking methods fit the grade, most popular in my neighborhood first: same ward → same city → elsewhere,
 * then acorns, then newer. One entry per dish name (the most popular one).
 */
export function rankMenus(dishes: MenuDish[], allowed: string[] | 'any', place?: { city?: string | null; neighborhood?: string | null }): MenuPick[] {
  const fits = (d: MenuDish) => (allowed === 'any' ? true : d.methods.some((m) => allowed.includes(m)));
  const near = (d: MenuDish) => (place?.neighborhood && d.neighborhood === place.neighborhood ? 0 : place?.city && d.city === place.city ? 1 : 2);
  const sorted = dishes.filter((d) => fits(d) && d.name.trim()).sort((a, b) => near(a) - near(b) || b.acorns - a.acorns || b.createdAt - a.createdAt);
  const seen = new Set<string>();
  const out: MenuPick[] = [];
  for (const d of sorted) {
    const key = d.name.trim().toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    out.push({ id: d.id, name: d.name.trim() });
  }
  return out;
}

// ------------------------------------------------------------------------------------------- line

export type AirLast = { templateId: string; menu: string | null };
/** The card's sentence (text only — no button). `dish` = the dish it names, null when it names none (fallback …). */
export type AirLine = { templateId: string; text: string; dish: MenuPick | null };

const fill = (s: string, placeholder: string, menu: string | null) => (menu == null ? s : s.split(placeholder).join(menu));

/** A dish's cooking methods don't clash with the grade: untagged (unknown) or any shared method — so a grilled dish never meets "windows shut". */
export const fitsGrade = (methods: string[], allowed: string[] | 'any') => allowed === 'any' || !methods.length || methods.some((m) => allowed.includes(m));

/**
 * One sentence for this grade and time slot (copy.rules): the template and the menu shown last time for the same grade ·
 * slot are not picked again; no menu fitting allowedMethods (after that) → the grade's fallback sentence.
 * The menu = `pinned` (the Weather card's Now dish — always used, even if shown last time), else the top of `menus`
 * (already ranked by rankMenus); the template = random among the rest of the slot's 3.
 */
export function chooseLine(copy: AirCopy, grade: AirGrade, slot: AirTimeSlot, menus: MenuPick[], last: AirLast | null, random: () => number = Math.random, pinned: MenuPick | null = null): AirLine {
  const g = copy.grades[grade];
  const lastMenu = last?.menu?.trim().toLowerCase() ?? null;
  const dish = (pinned?.name.trim() ? pinned : null) ?? menus.find((m) => m.name.trim().toLowerCase() !== lastMenu) ?? null;
  const pool = g.templates[slot].filter((tpl) => tpl.id !== last?.templateId);
  const tpl = dish && pool.length ? pool[Math.min(pool.length - 1, Math.floor(random() * pool.length))] : g.fallback;
  // A template that never names the menu (e.g. "See what your neighbors cooked at home today?") doesn't count as showing it.
  const menu = tpl !== g.fallback && tpl.text.includes(copy.placeholder) ? dish!.name : null;
  return { templateId: tpl.id, text: fill(tpl.text, copy.placeholder, menu), dish: menu ? dish : null };
}

/** "{hours}" · "{time}" · "{value}" style fills for labels and states. */
export const format = (s: string, vars: Record<string, string | number>) => s.replace(/\{(\w+)\}/g, (all, k: string) => (k in vars ? String(vars[k]) : all));
