// Air quality card copy (docs/05-behavior.md §6.11): English only for the English-first launch.
// For another language later, add airquality-copy.<lang>.json (same ids and rules) and list it here.
import type { AirCopy } from '../lib/airQuality';
import en from './airquality-copy.en.json';

const COPIES: Record<string, AirCopy> = { en: en as AirCopy };

/** Copy for the app language — English until a file for that language exists. */
export function airCopyFor(appLanguage: string): { copy: AirCopy; lang: string } {
  const base = appLanguage.split('-')[0];
  const lang = COPIES[appLanguage] ? appLanguage : COPIES[base] ? base : 'en';
  return { copy: COPIES[lang], lang };
}
