-- 위치정보 이용 · 제공사실 확인자료 (위치정보법 제16조 2항 · 위치기반서비스 이용약관 제4조 3항 · 제6조).
-- One row each time a signed-in user's location is used or handed to a provider. Never coordinates — only who,
-- what for, to whom and when. Kept 6 months, then deleted daily by pg_cron.
--   purpose    weather        current weather / forecast at the device's rounded position (`weather` Edge Function)
--              air            air quality at the device's rounded position (`weather` Edge Function)
--              places         nearby restaurants (`places-nearby` Edge Function)
--              reverse_geocode  ward / city name for the position (app → BigDataCloud, logged by log_location_use())
--              post_area      a dish saved with its ~1 km area cell (foods.geohash6)
--              question_area  a question saved with its ~5 km area cell (question_areas)
--              vote_area      a neighbourhood vote saved with its ~5 km area cell (neighborhood_votes)
--              daily_pick     rounded position saved for, or used by, the daily pick push (push_tokens.lat / lon)
--   recipient  openweather · google · bigdatacloud = handed to that provider · none = used on our server only
--              (cache hit, or stored as an area cell)
-- Clients can't read or change rows; the only client write is log_location_use() for the on-device reverse geocode.
-- Withdrawal (profiles.location_enabled → false) deletes the user's rows and the push coordinates right away;
-- account deletion removes them with the user (on delete cascade). Read-out requests are answered by the operator.

create table location_access_log (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users (id) on delete cascade,
  purpose text not null check (purpose in ('weather', 'air', 'places', 'reverse_geocode', 'post_area', 'question_area', 'vote_area', 'daily_pick')),
  recipient text not null check (recipient in ('openweather', 'google', 'bigdatacloud', 'none')),
  created_at timestamptz not null default now()
);
create index location_access_log_user_idx on location_access_log (user_id, created_at desc);
create index location_access_log_created_idx on location_access_log (created_at);

alter table location_access_log enable row level security;
-- no policies: not readable or writable by anon / authenticated
revoke all on location_access_log from anon, authenticated;

-- App → BigDataCloud reverse geocode happens on the device, so the app reports it here.
create or replace function log_location_use(p_purpose text, p_recipient text)
returns void
language plpgsql
security definer
set search_path = public
as $$
begin
  if auth.uid() is null then return; end if;
  if p_purpose <> 'reverse_geocode' or p_recipient <> 'bigdatacloud' then
    raise exception 'bad_request';
  end if;
  -- At most one row a minute per user, so a busy screen doesn't flood the table.
  if exists (select 1 from location_access_log
             where user_id = auth.uid() and purpose = p_purpose and created_at > now() - interval '1 minute') then
    return;
  end if;
  insert into location_access_log (user_id, purpose, recipient) values (auth.uid(), p_purpose, p_recipient);
end;
$$;
revoke all on function log_location_use(text, text) from public, anon;
grant execute on function log_location_use(text, text) to authenticated;

-- Area cells stored with content.
create or replace function log_location_area()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  who uuid;
  what text;
begin
  if tg_table_name = 'foods' then
    if new.geohash6 is null then return new; end if;
    who := new.creator_id; what := 'post_area';
  elsif tg_table_name = 'question_areas' then
    select author_id into who from questions where id = new.question_id; what := 'question_area';
  elsif tg_table_name = 'neighborhood_votes' then
    who := new.user_id; what := 'vote_area';
  elsif tg_table_name = 'push_tokens' then
    if new.lat is null or new.lon is null then return new; end if;
    if tg_op = 'UPDATE' and old.lat is not distinct from new.lat and old.lon is not distinct from new.lon then return new; end if;
    who := new.user_id; what := 'daily_pick';
  end if;
  if who is not null then
    insert into location_access_log (user_id, purpose, recipient) values (who, what, 'none');
  end if;
  return new;
end;
$$;

create trigger foods_location_log after insert on foods
  for each row execute function log_location_area();
create trigger foods_location_log_update after update of geohash6 on foods
  for each row when (new.geohash6 is distinct from old.geohash6) execute function log_location_area();
create trigger question_areas_location_log after insert on question_areas
  for each row execute function log_location_area();
create trigger neighborhood_votes_location_log after insert on neighborhood_votes
  for each row execute function log_location_area();
create trigger push_tokens_location_log after insert or update of lat, lon on push_tokens
  for each row execute function log_location_area();

-- Withdrawal: turning location off deletes the records and the saved push coordinates.
create or replace function forget_location_on_withdrawal()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if old.location_enabled is distinct from false and new.location_enabled = false then
    delete from location_access_log where user_id = new.id;
    update push_tokens set lat = null, lon = null where user_id = new.id and (lat is not null or lon is not null);
  end if;
  return new;
end;
$$;

create trigger profiles_location_withdrawal after update of location_enabled on profiles
  for each row execute function forget_location_on_withdrawal();

-- Keep 6 months.
create extension if not exists pg_cron with schema extensions;

select cron.unschedule(jobid) from cron.job where jobname = 'purge-location-access-log';

select cron.schedule(
  'purge-location-access-log',
  '41 3 * * *',
  $$ delete from public.location_access_log where created_at < now() - interval '6 months' $$
);
