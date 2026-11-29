-- ongdalsaem — SAMPLE DATA v5 (dev only). Run after sample_posts.sql. Safe to re-run (fixed ids, on conflict do nothing).
-- 3 more sample cooks (a…021–023, no sign-in: no password) · 2 dishes each (b…0331–0336, short recipes) · acorns · follows · comments.
-- Photos and avatars: Unsplash (free to use under the Unsplash License). Remove with supabase/seed/sample_posts_cleanup.sql.

insert into auth.users (instance_id, id, aud, role, email, encrypted_password, email_confirmed_at,
                        raw_app_meta_data, raw_user_meta_data, created_at, updated_at,
                        confirmation_token, recovery_token, email_change_token_new, email_change)
select '00000000-0000-0000-0000-000000000000', u.id::uuid, 'authenticated', 'authenticated', u.email, '', now(),
       '{"provider":"email","providers":["email"]}', '{"sample":true}', now() - interval '14 days', now(), '', '', '', ''
from (values
  ('a0000000-0000-4000-8000-000000000021', 'sample+lucia@ongdalsaem.dev'),
  ('a0000000-0000-4000-8000-000000000022', 'sample+krit@ongdalsaem.dev'),
  ('a0000000-0000-4000-8000-000000000023', 'sample+liam@ongdalsaem.dev')
) as u(id, email)
on conflict (id) do nothing;

insert into profiles (id) select id from auth.users where id::text like 'a0000000-0000-4000-8000-%' on conflict (id) do nothing;

update profiles as prof set
  display_name = v.display_name, username = v.username, city = v.city, country = v.country, bio = v.bio,
  avatar_url = v.avatar_url, location_enabled = true
from (values
  ('a0000000-0000-4000-8000-000000000021', 'Lucía', 'lucia.valencia', 'Valencia', 'ES', 'Sunday paella, always on the fire, never with chorizo.', 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&crop=faces&w=400&h=400&q=80'),
  ('a0000000-0000-4000-8000-000000000022', 'Krit', 'krit.chiangmai', 'Chiang Mai', 'TH', 'Night markets, mortar and pestle, too many chillies.', 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&crop=faces&w=400&h=400&q=80'),
  ('a0000000-0000-4000-8000-000000000023', 'Liam', 'liam.melbourne', 'Melbourne', 'AU', 'Four seasons in a day, one bowl at a time.', 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&crop=faces&w=400&h=400&q=80')
) as v(id, display_name, username, city, country, bio, avatar_url)
where prof.id = v.id::uuid;

insert into foods (id, creator_id, image_url, image_type, name, description, weather_condition, temperature_c,
                   temperature_tags, mood_tags, meal_type, city, country, neighborhood, geohash6, landscape,
                   dish_type, visibility, status, cooking_methods, ingredients, steps, calories, servings, cook_minutes,
                   created_at, taken_at)
values
  ('b0000000-0000-4000-8000-000000000331'::uuid, 'a0000000-0000-4000-8000-000000000021'::uuid, 'https://images.unsplash.com/photo-1534080564583-6be75777b70a?auto=format&fit=crop&w=1080&q=80', 'photo', 'Seafood paella on the terrace', 'Saffron rice, prawns and mussels for the whole family. The crispy bottom went first.', 'clear', 19, array['mild']::text[], array['together','celebrating']::text[], array['lunch']::text[], 'ES', 'Sunday paella, always on the fire, never with chorizo.', 'Ruzafa', null, 'city', 'home', 'everyone', 'published', array['simmer']::text[], '[{"name": "Bomba rice", "amount": "400 g"}, {"name": "Prawns", "amount": "8"}, {"name": "Mussels", "amount": "500 g"}, {"name": "Saffron", "amount": "a pinch"}, {"name": "Fish stock", "amount": "1.2 L"}, {"name": "Tomato, grated", "amount": "2"}]'::jsonb, '[{"text": "Fry the prawns in olive oil and set aside."}, {"text": "Add the tomato and saffron, then the rice, and stir once."}, {"text": "Pour in the hot stock and simmer without stirring.", "timer_sec": 1080}, {"text": "Add the mussels and prawns, then rest under a towel.", "timer_sec": 300}]'::jsonb, 620, 6, 50, now() - interval '3 hours', now() - interval '3 hours'),
  ('b0000000-0000-4000-8000-000000000332'::uuid, 'a0000000-0000-4000-8000-000000000021'::uuid, 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=1080&q=80', 'photo', 'Garlic prawn spaghetti, quick weeknight', 'Leftover prawns from the weekend, lots of garlic and cherry tomatoes. Done in twenty minutes.', 'cloudy', 16, array['mild']::text[], array['lazy','energized']::text[], array['dinner']::text[], 'ES', 'Sunday paella, always on the fire, never with chorizo.', 'Ruzafa', null, null, 'home', 'everyone', 'published', array['boil','quick']::text[], '[{"name": "Spaghetti", "amount": "250 g"}, {"name": "Prawns", "amount": "12"}, {"name": "Garlic", "amount": "5 cloves"}, {"name": "Cherry tomatoes", "amount": "1 cup"}, {"name": "Chilli flakes", "amount": "½ tsp"}]'::jsonb, '[{"text": "Cook the spaghetti until al dente.", "timer_sec": 540}, {"text": "Sizzle garlic and chilli in olive oil, add the prawns and tomatoes."}, {"text": "Toss in the pasta with a splash of pasta water and parsley."}]'::jsonb, 560, 2, 20, now() - interval '30 hours', now() - interval '30 hours'),
  ('b0000000-0000-4000-8000-000000000333'::uuid, 'a0000000-0000-4000-8000-000000000022'::uuid, 'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?auto=format&fit=crop&w=1080&q=80', 'photo', 'Red curry with Thai basil', 'Pounded the paste myself this time. Coconut milk, chicken, aubergine and a big handful of basil.', 'rain', 24, array['warm']::text[], array['comforting','cozy']::text[], array['dinner']::text[], 'TH', 'Night markets, mortar and pestle, too many chillies.', 'Nimman', null, null, 'home', 'everyone', 'published', array['simmer']::text[], '[{"name": "Red curry paste", "amount": "3 tbsp"}, {"name": "Coconut milk", "amount": "400 ml"}, {"name": "Chicken thigh", "amount": "400 g"}, {"name": "Thai aubergine", "amount": "6"}, {"name": "Thai basil", "amount": "a handful"}, {"name": "Fish sauce", "amount": "1 tbsp"}]'::jsonb, '[{"text": "Fry the paste in the thick coconut cream until the oil splits."}, {"text": "Add the chicken, then the rest of the coconut milk."}, {"text": "Simmer with the aubergine until soft.", "timer_sec": 600}, {"text": "Season with fish sauce and palm sugar, finish with basil."}]'::jsonb, 540, 3, 35, now() - interval '8 hours', now() - interval '8 hours'),
  ('b0000000-0000-4000-8000-000000000334'::uuid, 'a0000000-0000-4000-8000-000000000022'::uuid, 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1080&q=80', 'photo', 'Grilled beef salad from the night market', 'Charred beef, lime, chilli and toasted rice powder. Ate it standing up next to the stall.', 'clear-night', 22, array['warm']::text[], array['fresh','energized']::text[], array['dinner']::text[], 'TH', 'Night markets, mortar and pestle, too many chillies.', 'Old City', null, 'city', 'travel', 'everyone', 'published', '{}'::text[], '{}'::text[], '{}'::text[], null, null, null, now() - interval '33 hours', now() - interval '33 hours'),
  ('b0000000-0000-4000-8000-000000000335'::uuid, 'a0000000-0000-4000-8000-000000000023'::uuid, 'https://images.unsplash.com/photo-1547592180-85f17399055?auto=format&fit=crop&w=1080&q=80', 'photo', 'Salmon and quinoa bowl after the beach', 'Sunny one minute, windy the next. Something fresh with roast salmon, beans and tomatoes.', 'windy', 18, array['mild']::text[], array['fresh','calm']::text[], array['lunch']::text[], 'AU', 'Four seasons in a day, one bowl at a time.', 'St Kilda', null, 'sea', 'home', 'everyone', 'published', array['grill']::text[], '[{"name": "Salmon fillet", "amount": "2"}, {"name": "Quinoa", "amount": "1 cup"}, {"name": "Green beans", "amount": "1 handful"}, {"name": "Cherry tomatoes", "amount": "1 cup"}, {"name": "Lemon", "amount": "1"}]'::jsonb, '[{"text": "Simmer the quinoa until fluffy.", "timer_sec": 900}, {"text": "Grill the salmon skin-side down with lemon and salt.", "timer_sec": 480}, {"text": "Blanch the beans and build the bowl."}]'::jsonb, 510, 2, 30, now() - interval '6 hours', now() - interval '6 hours'),
  ('b0000000-0000-4000-8000-000000000336'::uuid, 'a0000000-0000-4000-8000-000000000023'::uuid, 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=1080&q=80', 'photo', 'Prawn ramen for a cold snap', 'Dropped to nine degrees in November. Quick miso broth, jammy eggs and snow peas.', 'drizzle', 9, array['cool']::text[], array['comforting','cozy']::text[], array['dinner']::text[], 'AU', 'Four seasons in a day, one bowl at a time.', 'Fitzroy', null, null, 'home', 'everyone', 'published', array['boil']::text[], '[{"name": "Ramen noodles", "amount": "2 portions"}, {"name": "Prawns", "amount": "8"}, {"name": "Eggs", "amount": "2"}, {"name": "White miso", "amount": "2 tbsp"}, {"name": "Chicken stock", "amount": "1 L"}, {"name": "Snow peas", "amount": "1 handful"}]'::jsonb, '[{"text": "Boil the eggs, then into ice water.", "timer_sec": 390}, {"text": "Warm the stock and whisk in the miso."}, {"text": "Cook the noodles and prawns in the broth.", "timer_sec": 180}, {"text": "Top with halved eggs and snow peas."}]'::jsonb, 580, 2, 25, now() - interval '52 hours', now() - interval '52 hours')
on conflict (id) do nothing;

insert into food_images (food_id, user_id, image_url, image_type, display_order)
select id, creator_id, image_url, 'photo', 0 from foods
where id between 'b0000000-0000-4000-8000-000000000331' and 'b0000000-0000-4000-8000-000000000336'
on conflict (food_id, display_order) do nothing;

insert into likes (food_id, user_id) values
  ('b0000000-0000-4000-8000-000000000331', 'a0000000-0000-4000-8000-000000000012'),
  ('b0000000-0000-4000-8000-000000000331', 'a0000000-0000-4000-8000-000000000017'),
  ('b0000000-0000-4000-8000-000000000331', 'a0000000-0000-4000-8000-000000000001'),
  ('b0000000-0000-4000-8000-000000000331', 'a0000000-0000-4000-8000-000000000015'),
  ('b0000000-0000-4000-8000-000000000331', 'a0000000-0000-4000-8000-000000000008'),
  ('b0000000-0000-4000-8000-000000000331', 'a0000000-0000-4000-8000-000000000011'),
  ('b0000000-0000-4000-8000-000000000331', 'a0000000-0000-4000-8000-000000000018'),
  ('b0000000-0000-4000-8000-000000000331', 'a0000000-0000-4000-8000-000000000003'),
  ('b0000000-0000-4000-8000-000000000331', 'a0000000-0000-4000-8000-000000000002'),
  ('b0000000-0000-4000-8000-000000000331', 'a0000000-0000-4000-8000-000000000006'),
  ('b0000000-0000-4000-8000-000000000332', 'a0000000-0000-4000-8000-000000000008'),
  ('b0000000-0000-4000-8000-000000000332', 'a0000000-0000-4000-8000-000000000013'),
  ('b0000000-0000-4000-8000-000000000332', 'a0000000-0000-4000-8000-000000000018'),
  ('b0000000-0000-4000-8000-000000000332', 'a0000000-0000-4000-8000-000000000004'),
  ('b0000000-0000-4000-8000-000000000332', 'a0000000-0000-4000-8000-000000000020'),
  ('b0000000-0000-4000-8000-000000000332', 'a0000000-0000-4000-8000-000000000001'),
  ('b0000000-0000-4000-8000-000000000332', 'a0000000-0000-4000-8000-000000000012'),
  ('b0000000-0000-4000-8000-000000000332', 'a0000000-0000-4000-8000-000000000017'),
  ('b0000000-0000-4000-8000-000000000332', 'a0000000-0000-4000-8000-000000000007'),
  ('b0000000-0000-4000-8000-000000000332', 'a0000000-0000-4000-8000-000000000005'),
  ('b0000000-0000-4000-8000-000000000332', 'a0000000-0000-4000-8000-000000000003'),
  ('b0000000-0000-4000-8000-000000000332', 'a0000000-0000-4000-8000-000000000014'),
  ('b0000000-0000-4000-8000-000000000332', 'a0000000-0000-4000-8000-000000000010'),
  ('b0000000-0000-4000-8000-000000000333', 'a0000000-0000-4000-8000-000000000005'),
  ('b0000000-0000-4000-8000-000000000333', 'a0000000-0000-4000-8000-000000000015'),
  ('b0000000-0000-4000-8000-000000000333', 'a0000000-0000-4000-8000-000000000020'),
  ('b0000000-0000-4000-8000-000000000333', 'a0000000-0000-4000-8000-000000000018'),
  ('b0000000-0000-4000-8000-000000000333', 'a0000000-0000-4000-8000-000000000001'),
  ('b0000000-0000-4000-8000-000000000333', 'a0000000-0000-4000-8000-000000000014'),
  ('b0000000-0000-4000-8000-000000000333', 'a0000000-0000-4000-8000-000000000016'),
  ('b0000000-0000-4000-8000-000000000334', 'a0000000-0000-4000-8000-000000000007'),
  ('b0000000-0000-4000-8000-000000000334', 'a0000000-0000-4000-8000-000000000006'),
  ('b0000000-0000-4000-8000-000000000334', 'a0000000-0000-4000-8000-000000000019'),
  ('b0000000-0000-4000-8000-000000000334', 'a0000000-0000-4000-8000-000000000010'),
  ('b0000000-0000-4000-8000-000000000334', 'a0000000-0000-4000-8000-000000000011'),
  ('b0000000-0000-4000-8000-000000000334', 'a0000000-0000-4000-8000-000000000004'),
  ('b0000000-0000-4000-8000-000000000334', 'a0000000-0000-4000-8000-000000000009'),
  ('b0000000-0000-4000-8000-000000000334', 'a0000000-0000-4000-8000-000000000016'),
  ('b0000000-0000-4000-8000-000000000334', 'a0000000-0000-4000-8000-000000000013'),
  ('b0000000-0000-4000-8000-000000000335', 'a0000000-0000-4000-8000-000000000006'),
  ('b0000000-0000-4000-8000-000000000335', 'a0000000-0000-4000-8000-000000000007'),
  ('b0000000-0000-4000-8000-000000000335', 'a0000000-0000-4000-8000-000000000013'),
  ('b0000000-0000-4000-8000-000000000335', 'a0000000-0000-4000-8000-000000000010'),
  ('b0000000-0000-4000-8000-000000000335', 'a0000000-0000-4000-8000-000000000001'),
  ('b0000000-0000-4000-8000-000000000335', 'a0000000-0000-4000-8000-000000000020'),
  ('b0000000-0000-4000-8000-000000000335', 'a0000000-0000-4000-8000-000000000019'),
  ('b0000000-0000-4000-8000-000000000335', 'a0000000-0000-4000-8000-000000000003'),
  ('b0000000-0000-4000-8000-000000000335', 'a0000000-0000-4000-8000-000000000018'),
  ('b0000000-0000-4000-8000-000000000336', 'a0000000-0000-4000-8000-000000000003'),
  ('b0000000-0000-4000-8000-000000000336', 'a0000000-0000-4000-8000-000000000011'),
  ('b0000000-0000-4000-8000-000000000336', 'a0000000-0000-4000-8000-000000000010'),
  ('b0000000-0000-4000-8000-000000000336', 'a0000000-0000-4000-8000-000000000001'),
  ('b0000000-0000-4000-8000-000000000336', 'a0000000-0000-4000-8000-000000000019'),
  ('b0000000-0000-4000-8000-000000000336', 'a0000000-0000-4000-8000-000000000002'),
  ('b0000000-0000-4000-8000-000000000336', 'a0000000-0000-4000-8000-000000000005'),
  ('b0000000-0000-4000-8000-000000000336', 'a0000000-0000-4000-8000-000000000006'),
  ('b0000000-0000-4000-8000-000000000336', 'a0000000-0000-4000-8000-000000000014'),
  ('b0000000-0000-4000-8000-000000000336', 'a0000000-0000-4000-8000-000000000008')
on conflict do nothing;

insert into follows (follower_id, followee_id) values
  ('a0000000-0000-4000-8000-000000000011', 'a0000000-0000-4000-8000-000000000021'),
  ('a0000000-0000-4000-8000-000000000006', 'a0000000-0000-4000-8000-000000000021'),
  ('a0000000-0000-4000-8000-000000000016', 'a0000000-0000-4000-8000-000000000021'),
  ('a0000000-0000-4000-8000-000000000018', 'a0000000-0000-4000-8000-000000000021'),
  ('a0000000-0000-4000-8000-000000000019', 'a0000000-0000-4000-8000-000000000021'),
  ('a0000000-0000-4000-8000-000000000002', 'a0000000-0000-4000-8000-000000000022'),
  ('a0000000-0000-4000-8000-000000000009', 'a0000000-0000-4000-8000-000000000022'),
  ('a0000000-0000-4000-8000-000000000001', 'a0000000-0000-4000-8000-000000000022'),
  ('a0000000-0000-4000-8000-000000000012', 'a0000000-0000-4000-8000-000000000022'),
  ('a0000000-0000-4000-8000-000000000013', 'a0000000-0000-4000-8000-000000000022'),
  ('a0000000-0000-4000-8000-000000000001', 'a0000000-0000-4000-8000-000000000023'),
  ('a0000000-0000-4000-8000-000000000018', 'a0000000-0000-4000-8000-000000000023'),
  ('a0000000-0000-4000-8000-000000000014', 'a0000000-0000-4000-8000-000000000023'),
  ('a0000000-0000-4000-8000-000000000012', 'a0000000-0000-4000-8000-000000000023'),
  ('a0000000-0000-4000-8000-000000000013', 'a0000000-0000-4000-8000-000000000023'),
  ('a0000000-0000-4000-8000-000000000021', 'a0000000-0000-4000-8000-000000000019'),
  ('a0000000-0000-4000-8000-000000000021', 'a0000000-0000-4000-8000-000000000001'),
  ('a0000000-0000-4000-8000-000000000021', 'a0000000-0000-4000-8000-000000000015'),
  ('a0000000-0000-4000-8000-000000000021', 'a0000000-0000-4000-8000-000000000002'),
  ('a0000000-0000-4000-8000-000000000022', 'a0000000-0000-4000-8000-000000000006'),
  ('a0000000-0000-4000-8000-000000000022', 'a0000000-0000-4000-8000-000000000007'),
  ('a0000000-0000-4000-8000-000000000022', 'a0000000-0000-4000-8000-000000000004'),
  ('a0000000-0000-4000-8000-000000000022', 'a0000000-0000-4000-8000-000000000008'),
  ('a0000000-0000-4000-8000-000000000023', 'a0000000-0000-4000-8000-000000000015'),
  ('a0000000-0000-4000-8000-000000000023', 'a0000000-0000-4000-8000-000000000012'),
  ('a0000000-0000-4000-8000-000000000023', 'a0000000-0000-4000-8000-000000000017'),
  ('a0000000-0000-4000-8000-000000000023', 'a0000000-0000-4000-8000-000000000019')
on conflict do nothing;

insert into comments (food_id, user_id, body, created_at)
select v.food::uuid, v.who::uuid, v.body, now() - (v.hours || ' hours')::interval
from (values
  ('b0000000-0000-4000-8000-000000000331', 'a0000000-0000-4000-8000-000000000008', 'The socarrat looks perfect. No chorizo, respect 😄', '2'),
  ('b0000000-0000-4000-8000-000000000331', 'a0000000-0000-4000-8000-000000000009', 'Paella on a terrace is the dream.', '1.5'),
  ('b0000000-0000-4000-8000-000000000333', 'a0000000-0000-4000-8000-000000000006', 'Homemade paste makes all the difference!', '6'),
  ('b0000000-0000-4000-8000-000000000334', 'a0000000-0000-4000-8000-000000000020', 'Toasted rice powder is the secret. Miss this.', '30'),
  ('b0000000-0000-4000-8000-000000000335', 'a0000000-0000-4000-8000-000000000018', 'Melbourne weather in one sentence 😂', '5'),
  ('b0000000-0000-4000-8000-000000000336', 'a0000000-0000-4000-8000-000000000003', 'Jammy eggs on point. Perfect for the cold.', '48')
) as v(food, who, body, hours)
where not exists (select 1 from comments as old where old.food_id = v.food::uuid and old.user_id = v.who::uuid and old.body = v.body);
