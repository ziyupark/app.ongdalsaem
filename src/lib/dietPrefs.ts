// My diet & allergies — device-only (AsyncStorage), never sent to the server: the operator does not collect
// health information. Loaded once and kept in memory for picks, search and 7.1.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { ALLERGENS, DIETS, MAX_DIET_TAGS, NO_DIET, type Diet, type DietPrefs } from './allergens';

const KEY = 'ongdalsaem.dietPrefs';
let prefs: DietPrefs = NO_DIET;
let loading: Promise<DietPrefs> | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

const tags = (v: unknown) => (Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string' && !!x.trim()).slice(0, MAX_DIET_TAGS) : []);
const parse = (r: Partial<Record<keyof DietPrefs, unknown>> | null): DietPrefs => ({
  diet: DIETS.includes(r?.diet as Diet) ? (r!.diet as Diet) : null,
  allergies: Array.isArray(r?.allergies) ? ALLERGENS.filter((a) => (r!.allergies as unknown[]).includes(a)) : [],
  customDiet: tags(r?.customDiet),
  customAllergies: tags(r?.customAllergies),
});

/** Loads once. Never throws — no prefs on failure. */
function loadDietPrefs(): Promise<DietPrefs> {
  if (!loading) {
    loading = (async () => {
      try {
        const raw = await AsyncStorage.getItem(KEY);
        prefs = parse(raw ? JSON.parse(raw) : null);
        emit();
      } catch {
        loading = null; // try again next time
      }
      return prefs;
    })();
  }
  return loading;
}

/** Account deleted: forget the in-memory copy too (the stored one is already removed). */
export function resetDietPrefs() {
  prefs = NO_DIET;
  loading = null;
  emit();
}

function getDietPrefs() {
  return prefs;
}

export async function saveDietPrefs(next: DietPrefs) {
  const clean = parse(next);
  await AsyncStorage.setItem(KEY, JSON.stringify(clean));
  prefs = clean;
  loading = Promise.resolve(prefs);
  emit();
}

export function useDietPrefs(): DietPrefs {
  return useSyncExternalStore((l) => {
    listeners.add(l);
    loadDietPrefs();
    return () => { listeners.delete(l); };
  }, getDietPrefs);
}

export type { DietPrefs };
