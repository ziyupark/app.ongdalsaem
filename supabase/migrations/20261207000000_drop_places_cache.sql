-- 2.4 Eat this nearby was removed in v1 (app screens + the places-nearby Edge Function are gone),
-- so drop its Google Places cache and the weekly cleanup job.
select cron.unschedule(jobid) from cron.job where jobname = 'places-cache-cleanup';
drop table if exists places_cache;
