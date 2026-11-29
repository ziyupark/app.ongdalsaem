// Air quality now and yesterday at this time — OpenWeather Air Pollution through the `weather` Edge Function
// (kinds air · air_history; the key stays on the server). PM10 / PM2.5 in µg/m³; the grade
// is worked out on the device (src/lib/airQuality.ts, 환경부 기준). Coordinates leave the device rounded to 2 decimals only.
import { owm } from './weather';
import { roundCoord, type Coordinates } from './location';

export type AirValues = { pm10: number | null; pm25: number | null };
export type AirReading = AirValues & {
  /** When the values were measured / modelled (ms). */
  observedAt: number;
  source: 'openweather';
  /** Yesterday at about this time — null when history couldn't be read. */
  yesterday: AirValues | null;
  /** Rounded coordinates the reading is for (2 decimals). */
  lat: number;
  lon: number;
};

type OwmPoint = { dt: number; components?: { pm10?: number; pm2_5?: number } };
type OwmAir = { list?: OwmPoint[] };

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
  const target = nowS - 24 * HOUR; // yesterday at this time
  const h = Math.floor(target / HOUR) * HOUR; // whole hours, so calls share the cache
  const [cur, hist] = await Promise.all([
    owm<OwmAir>({ kind: 'air', lat, lon }),
    owm<OwmAir>({ kind: 'air_history', lat, lon, start: h - HOUR, end: h + 2 * HOUR }),
  ]);
  const p = cur?.list?.[0];
  if (!p) return null;
  const v = values(p);
  if (v.pm10 == null && v.pm25 == null) return null;
  const y = nearest(hist?.list, target);
  const yv = y ? values(y) : null;

  return {
    ...v,
    observedAt: p.dt * 1000,
    source: 'openweather',
    yesterday: yv && (yv.pm10 != null || yv.pm25 != null) ? yv : null,
    lat,
    lon,
  };
}
