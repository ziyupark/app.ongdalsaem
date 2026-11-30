// Terms · Privacy · Location terms · Community guidelines · Help center (9.8c) — the published web pages.
// Published on Notion (docs/legal/README.md) — page id links on the public notion.site domain.
// `ko` is the official version for users in Korea; every other app language opens `en`.
// A document without a link still opens the 9.8c sheet (the "Coming before launch" notice), so fill all of them
// before submitting to the App Store / Play Store.
import { router } from 'expo-router';
import * as WebBrowser from 'expo-web-browser';
import i18n from '../i18n';

export type LegalDoc = 'terms' | 'privacy' | 'location' | 'guidelines' | 'help';

export const LEGAL_URLS: Record<LegalDoc, { en: string; ko: string }> = {
  terms: { en: 'https://nickel-baboon-3ba.notion.site/42874c63e821817a9cd0db6ad7881eb9', ko: 'https://nickel-baboon-3ba.notion.site/42874c63e8218138bf8ce80c027eef74' },
  privacy: { en: 'https://nickel-baboon-3ba.notion.site/42874c63e82181b7bf2ede0c9222232e', ko: 'https://nickel-baboon-3ba.notion.site/42874c63e82181e58145d7aef25bc5b5' },
  location: { en: 'https://nickel-baboon-3ba.notion.site/42874c63e82181698859df6780066591', ko: 'https://nickel-baboon-3ba.notion.site/42874c63e821811397b3c9feb9a456b8' },
  guidelines: { en: 'https://nickel-baboon-3ba.notion.site/42874c63e82181b6af1edd23e9a1c996', ko: 'https://nickel-baboon-3ba.notion.site/42874c63e82181bb9e2bd25cfcee0e75' },
  help: { en: 'https://nickel-baboon-3ba.notion.site/42874c63e82181fca2e1ddbc1d5929ed', ko: 'https://nickel-baboon-3ba.notion.site/42874c63e82181d0a9c7e39f0b523f01' },
};

export function legalUrl(doc: LegalDoc): string | null {
  const urls = LEGAL_URLS[doc];
  const url = i18n.language.startsWith('ko') ? urls.ko || urls.en : urls.en || urls.ko;
  return url || null;
}

/** Opens the published document in the in-app browser, or the 9.8c sheet when it has no link yet. */
export async function openLegal(doc: LegalDoc) {
  const url = legalUrl(doc);
  if (!url) {
    if (__DEV__) console.warn(`[legal] no link for "${doc}" yet — set it in src/lib/legal.ts`);
    router.push(`/settings/document?doc=${doc}`);
    return;
  }
  try {
    await WebBrowser.openBrowserAsync(url, { presentationStyle: WebBrowser.WebBrowserPresentationStyle.PAGE_SHEET });
  } catch {
    router.push(`/settings/document?doc=${doc}`);
  }
}
