// Air quality now, yesterday at this time and the trend around now — OpenWeather Air Pollution through the `weather`
// Edge Function (kinds air · air_history · air_forecast; the key stays on the server). PM10 / PM2.5 in µg/m³; the grade
// is worked out on the device (src/lib/airQuality.ts, 환경부 기준). Coordinates leave the device rounded to 2 decimals only.
import { barPosition } from '../lib/airQuality';
import { owm } from './weather';
import { roundCoord, type Coordinates } from './location';

export type AirValues = { pm10: number | null; pm25: number | null };
/**
 * Card trend line (Figma Air Quality Card · Air trend): the reading's place on the grade scale (0 good … 1 very bad,
 * `barPosition`) hour by hour — `past` = the last 18 hours ending with now, `next` = the coming 6 hours (forecast).
 */
export type AirTrend = { past: number[]; next: number[] };
export type AirReading = AirValues & {
  /** When the values were measured / modelled (ms). */
  observedAt: number;
  source: 'openweather';
  /** Yesterday at about this time — null when history couldn't be read. */
  yesterday: AirValues | null;
  /** null when history couldn't be read (then the card draws a flat line). */
  trend: AirTrend | null;
  /** Rounded coordinates the reading is for (2 decimals). */
  lat: number;
  lon: number;
};

type OwmPoint = { dt: number; components?: { pm10?: number; pm2_5?: number } };
type OwmAir = { list?: OwmPoint[] };

export const TREND_PAST_HOURS = 18;
export const TREND_NEXT_HOURS = 6;
const HOUR = 3600;

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v >= 0 ? v : null);
const values = (p: OwmPoint): AirValues => ({ pm10: num(p.components?.pm10), pm25: num(p.components?.pm2_5) });
const nearest = (list: OwmPoint[] | undefined, t: number, within = HOUR) => {
  if (!list?.length) return null;
  const b = list.reduce((x, y) => (Math.abs(y.dt - t) < Math.abs(x.dt - t) ? y : x));
  return Math.abs(b.dt - t) <= within ? b : null;
};

/** null when the air can't be read (offline, server error, no values). */
export async function fetchAirQuality(at: Coordinates, now = Date.now()): Promise<AirReading | null> {
  const lat = roundCoord(at.latitude);
  const lon = roundCoord(at.longitude);
  const nowS = Math.floor(now / 1000);
  const hourNow = Math.floor(nowS / HOUR) * HOUR;
  const target = nowS - 24 * HOUR; // yesterday at this time
  // One history window covers yesterday-at-this-time and the last 18 hours (whole hours, so calls share the cache).
  const [cur, histLong, fc] = await Promise.all([
    owm<OwmAir>({ kind: 'air', lat, lon }),
    owm<OwmAir>({ kind: 'air_history', lat, lon, start: hourNow - 25 * HOUR, end: hourNow + HOUR }),
    owm<OwmAir>({ kind: 'air_forecast', lat, lon }),
  ]);
  const p = cur?.list?.[0];
  if (!p) return null;
  const v = values(p);
  if (v.pm10 == null && v.pm25 == null) return null;

  // A server that still allows only short history windows: read just yesterday ±1 h (no trend then).
  const hist = histLong?.list?.length ? histLong : await owm<OwmAir>({ kind: 'air_history', lat, lon, start: Math.floor(target / HOUR) * HOUR - HOUR, end: Math.floor(target / HOUR) * HOUR + 2 * HOUR });
  const y = nearest(hist?.list, target);
  const yv = y ? values(y) : null;

  let trend: AirTrend | null = null;
  if (histLong?.list?.length) {
    const pos = (pt: OwmPoint | null) => (pt ? barPosition(values(pt)) : null);
    const past: number[] = [];
    for (let k = TREND_PAST_HOURS; k >= 1; k--) { const q = pos(nearest(histLong.list, hourNow - k * HOUR, HOUR / 2)); if (q != null) past.push(q); }
    past.push(barPosition(v) ?? 0);
    const next: number[] = [];
    for (let k = 1; k <= TREND_NEXT_HOURS; k++) { const q = pos(nearest(fc?.list, hourNow + k * HOUR, HOUR / 2)); if (q != null) next.push(q); }
    if (past.length >= 3) trend = { past, next };
  }

  return {
    ...v,
    observedAt: p.dt * 1000,
    source: 'openweather',
    yesterday: yv && (yv.pm10 != null || yv.pm25 != null) ? yv : null,
    trend,
    lat,
    lon,
  };
}
