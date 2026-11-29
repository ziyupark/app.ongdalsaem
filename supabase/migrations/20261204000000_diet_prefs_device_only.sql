-- Diet & allergies now stay on the device only (src/lib/dietPrefs.ts, AsyncStorage) — the operator does not
-- collect health information. Matching already ran on the device; no server feature read these columns.
-- Drops the stored values and the columns (20261116000000 · 20261129000000).
alter table profiles
  drop column if exists diet,
  drop column if exists allergies,
  drop column if exists custom_diet,
  drop column if exists custom_allergies;

drop function if exists diet_tags_ok(text[]);
