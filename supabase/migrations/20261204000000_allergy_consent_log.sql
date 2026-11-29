-- Allergy consent (1.3c Diet & allergies): when the user picks an allergy in onboarding, both boxes
-- ("Allergy disclaimer" · "Consent to use health data") must be checked before Continue. Each agreement
-- is recorded here with the time, the wording version and the app language, as proof of consent.
--   * Insert-only for the user (own rows); read own rows. No update / delete from the app.
--   * Rows go with the account (on delete cascade), like the rest of the user's data.
--   * consent_version = the date the wording was last changed (src/lib/allergyConsent.ts CONSENT_VERSION).

create table allergy_consent_log (
  id bigint generated always as identity primary key,
  user_id uuid not null references profiles (id) on delete cascade,
  disclaimer boolean not null check (disclaimer),
  health_data boolean not null check (health_data),
  consent_version text not null check (char_length(consent_version) between 1 and 20),
  language text check (char_length(language) <= 20),
  agreed_at timestamptz not null default now()
);
create index allergy_consent_log_user_idx on allergy_consent_log (user_id, agreed_at desc);

alter table allergy_consent_log enable row level security;

create policy "record own allergy consent" on allergy_consent_log for insert
  with check (user_id = auth.uid());
create policy "read own allergy consent" on allergy_consent_log for select
  using (user_id = auth.uid());
