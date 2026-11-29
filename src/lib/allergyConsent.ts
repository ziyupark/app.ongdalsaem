// Allergy consent record (1.3c): both onboarding boxes checked → one row in allergy_consent_log.
import i18n from 'i18next';
import { myUserId, supabase } from './supabase';

/** Date the consent wording (diet.consent.*) last changed — bump it whenever the text changes. */
export const CONSENT_VERSION = '2026-11-29';

export async function recordAllergyConsent() {
  const uid = await myUserId();
  if (!uid) throw new Error('Not signed in');
  const { error } = await supabase
    .from('allergy_consent_log')
    .insert({ user_id: uid, disclaimer: true, health_data: true, consent_version: CONSENT_VERSION, language: i18n.language });
  if (error) throw error;
}
