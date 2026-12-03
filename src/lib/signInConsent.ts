// Sign-in agreements (1.2): both required boxes checked → one row in sign_in_consent_log after each sign-in.
import i18n from 'i18next';
import { myUserId, supabase } from './supabase';

/** Date the agreement wording (signIn.agreeAge · signIn.agreeTerms) or the Terms / Privacy / Location terms text last changed — bump it then. */
export const CONSENT_VERSION = '2026-12-03';

export async function recordSignInConsent() {
  const uid = await myUserId();
  if (!uid) throw new Error('Not signed in');
  const { error } = await supabase
    .from('sign_in_consent_log')
    .insert({ user_id: uid, age_14_plus: true, terms_privacy: true, consent_version: CONSENT_VERSION, language: i18n.language });
  if (error) throw error;
}
