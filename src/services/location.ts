// Device location for weather — city level only (moved from _reference/services/location.ts).
import * as Location from 'expo-location';
import i18n, { SUPPORTED_LANGUAGES } from '../i18n';
import { supabase } from '../lib/supabase';

export type Coordinates = { latitude: number; longitude: number };

/**
 * Privacy: coordinates leave the device only rounded. 2 decimals ≈ 1.1 km (weather, ward name — BigDataCloud,
 * OpenWeather); 3 decimals ≈ 110 m (nearby places, where walking distance needs it). Exact GPS is never sent or stored.
 */
export const roundCoord = (v: number, decimals: 2 | 3 = 2) => {
  const k = 10 ** decimals;
  return Math.round(v * k) / k;
};
export type Place = { city: string; country?: string; countryCode?: string; district?: string };

export async function hasLocationPermission() {
  try {
    return (await Location.getForegroundPermissionsAsync()).status === Location.PermissionStatus.GRANTED;
  } catch {
    return false;
  }
}

/**
 * Asks for permission (system prompt) and returns coarse coordinates, or null when denied / unavailable.
 * Right after "Allow" on the system prompt, iOS often has no fix yet and the first position request fails — so it
 * tries once more, then the last known position, instead of reporting "no location" (which needed a second tap).
 */
export async function requestDeviceLocation(): Promise<Coordinates | null> {
  try {
    const { status } = await Location.requestForegroundPermissionsAsync();
    if (status !== Location.PermissionStatus.GRANTED) return null;
    if (!(await Location.hasServicesEnabledAsync())) return null;
  } catch {
    return null;
  }
  const position = (await currentPosition()) ?? (await wait(800).then(currentPosition)) ?? (await Location.getLastKnownPositionAsync().catch(() => null));
  return position ? { latitude: position.coords.latitude, longitude: position.coords.longitude } : null;
}

const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const currentPosition = () => Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Low }).catch(() => null);

/**
 * Ward-level names (one step under the city): 구/군 · 区/區 · -ku · District/Borough/Ward · Bezirk · Arrondissement ·
 * Distrito/Delegación/Alcaldía · Quận/Huyện · เขต/อำเภอ · Kecamatan/Kec. · Distretto/Municipio.
 */
const WARD = /((구|군|区|區)$|-gu$|-gun$|-ku$|\bdistrict\b|\bborough\b|\bward\b|bezirk|arrondissement|^distrito\b|delegaci[oó]n|alcald[ií]a|municipio|^qu[aậ]n\b|^huy[eệ]n\b|^เขต|^อำเภอ|^kecamatan\b|^kec\.|distretto)/i;

/**
 * Coordinates → city + ward ("Jung-gu, Seoul"), in the app language. Coordinates are never stored or sent to our server.
 * 1) BigDataCloud client reverse geocoding (free, no key; allowed only for the device's current location, called from
 *    the app) — it lists every administrative level, so the ward is found in any country.
 * 2) Fallback: the OS geocoder (Apple/Google), which often leaves the ward out (Korea: dong only).
 */
export async function reverseGeocodeCity(coordinates: Coordinates): Promise<Place | null> {
  return (await adminLevels(coordinates)) ?? (await osGeocode(coordinates));
}

type Admin = { name: string; adminLevel?: number; order?: number };
const BDC = 'https://api.bigdatacloud.net/data/reverse-geocode-client';

/** 위치정보 이용 · 제공사실 확인자료: the rounded position goes to BigDataCloud from the device, so record it (signed in only). */
async function logReverseGeocode() {
  try {
    const { data } = await supabase.auth.getSession();
    if (data.session) await supabase.rpc('log_location_use', { p_purpose: 'reverse_geocode', p_recipient: 'bigdatacloud' });
  } catch {
    // never blocks the place name
  }
}
/** OSM admin levels: 2 country · 4 state/특별시 · 5–6 city/county/구 · 7–8 ward/구/区 · 9–10 dong/neighbourhood. */
async function adminLevels({ latitude, longitude }: Coordinates, lang = i18n.language.split('-')[0]): Promise<Place | null> {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), 4000);
  try {
    void logReverseGeocode();
    const res = await fetch(`${BDC}?latitude=${roundCoord(latitude)}&longitude=${roundCoord(longitude)}&localityLanguage=${lang}`, { signal: ctl.signal });
    if (!res.ok) return null;
    const j = (await res.json()) as { city?: string; principalSubdivision?: string; countryName?: string; countryCode?: string; localityInfo?: { administrative?: Admin[] } };
    const admin = (j.localityInfo?.administrative ?? []).filter((a) => a.name && a.adminLevel != null).sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
    let city = j.city || j.principalSubdivision || '';
    if (!city) return null;
    const at = admin.findIndex((a) => a.name === city);
    const cityLevel = at >= 0 ? admin[at].adminLevel! : 6;
    // The ward = the next level under the city that is still above neighbourhoods (≤ 8).
    let ward = admin.slice(at + 1).find((a) => a.adminLevel! > cityLevel && a.adminLevel! <= 8 && a.name !== city)?.name;
    // Tokyo-style: the "city" is itself a ward (渋谷区, level 7) → show it under the prefecture / metropolis.
    if (!ward && cityLevel >= 7) {
      const parent = [...admin.slice(0, Math.max(0, at))].reverse().find((a) => a.adminLevel! >= 4 && a.adminLevel! <= 6);
      if (parent) { ward = city; city = parent.name; }
    }
    return { city, country: j.countryName || undefined, countryCode: j.countryCode || undefined, district: ward };
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function osGeocode(coordinates: Coordinates): Promise<Place | null> {
  try {
    const [place] = await Location.reverseGeocodeAsync(coordinates);
    let city = place?.city ?? place?.subregion ?? place?.region;
    if (!city) return null;
    // The area shown everywhere is the ward level under the city (Figma 3.1 "Mapo-gu"), never the neighbourhood.
    // iOS spreads it across fields by country, so take whichever field names a ward.
    let ward = [place?.district, place?.subregion, place?.city, place?.name].find((v) => !!v && WARD.test(v.trim()))?.trim();
    // Japan / China: the ward can be the locality (渋谷区) with the real city one level up (東京都).
    if (ward && ward === city && place?.region && place.region !== city) city = place.region;
    if (ward === city) ward = undefined;
    return { city, country: place?.country ?? undefined, countryCode: place?.isoCountryCode ?? undefined, district: ward };
  } catch {
    return null;
  }
}

/** A post's place in every app language — { ko: { city: '서울', district: '마포구' }, en: { … } } (foods.place_names). */
export type PlaceNames = Partial<Record<string, { city: string; district?: string }>>;

/**
 * Coordinates → the place in all 9 app languages (one BigDataCloud call per language, in parallel), so each viewer
 * reads a post's place in their own language. Rounded coordinates only, as above. null when every call failed.
 */
export async function placeNames(coordinates: Coordinates): Promise<PlaceNames | null> {
  const found = await Promise.all(SUPPORTED_LANGUAGES.map(async (l) => [l, await adminLevels(coordinates, l.split('-')[0])] as const));
  const out: PlaceNames = {};
  for (const [l, p] of found) if (p) out[l] = p.district ? { city: p.city, district: p.district } : { city: p.city };
  return Object.keys(out).length ? out : null;
}

export const asPlaceNames = (v: unknown): PlaceNames | null => (v && typeof v === 'object' && !Array.isArray(v) ? (v as PlaceNames) : null);

/**
 * A post's place for display, in the viewer's app language when the post has it (place_names), else as saved
 * (the poster's language). Display only — filters and matching keep using the saved city / neighborhood.
 */
export function postPlace(d: { city: string | null; neighborhood: string | null; placeNames?: PlaceNames | null }, lang = i18n.language) {
  const own = d.placeNames?.[lang] ?? d.placeNames?.[lang.split('-')[0]];
  return own ? { city: own.city, district: own.district ?? null } : { city: d.city, district: d.neighborhood };
}

/** "Mapo-gu, Seoul" — ward, then city. */
export const postPlaceLine = (d: Parameters<typeof postPlace>[0], lang?: string) => {
  const p = postPlace(d, lang);
  return [p.district, p.city].filter(Boolean).join(', ');
};
