-- Sign-in agreements (1.2 Sign in): "[Required] I am 14 years of age or older." and "[Required] I agree to the
-- Terms of Use and Privacy Policy." must both be checked before Apple / Google sign-in. After each successful
-- sign-in the agreement is recorded here with the time, the wording version and the app language, as proof of consent.
--   * Insert-only for the user (own rows); read own rows. No update / delete from the app.
--   * Rows go with the account (on delete cascade), like the rest of the user's data.
--   * consent_version = the date the wording / documents last changed (src/lib/signInConsent.ts CONSENT_VERSION).

create table sign_in_consent_log (
  id bigint generated always as identity primary key,
  user_id uuid not null references profiles (id) on delete cascade,
  age_14_plus boolean not null check (age_14_plus),
  terms_privacy boolean not null check (terms_privacy),
  consent_version text not null check (char_length(consent_version) between 1 and 20),
  language text check (char_length(language) <= 20),
  agreed_at timestamptz not null default now()
);
create index sign_in_consent_log_user_idx on sign_in_consent_log (user_id, agreed_at desc);

alter table sign_in_consent_log enable row level security;

create policy "record own sign-in consent" on sign_in_consent_log for insert
  with check (user_id = auth.uid());
create policy "read own sign-in consent" on sign_in_consent_log for select
  using (user_id = auth.uid());
