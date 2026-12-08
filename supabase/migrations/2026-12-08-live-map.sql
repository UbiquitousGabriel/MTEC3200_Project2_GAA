-- 2026-12-08: the map became a live OpenStreetMap, so requests store real coordinates.
-- Run once in Supabase → SQL Editor on a project that was set up before this date.
-- (New projects get this from schema.sql and seed.sql already.)

alter table public.requests add column lat double precision, add column lng double precision;

-- Demo requests: real spots in Bed-Stuy, Clinton Hill and Fort Greene.
update public.requests set lat = 40.6890, lng = -73.9446 where title = 'Groceries up 4 flights';
update public.requests set lat = 40.6840, lng = -73.9505 where title = 'Set up a new phone';
update public.requests set lat = 40.6872, lng = -73.9600 where title = 'Move a couch to the curb';
update public.requests set lat = 40.6913, lng = -73.9745 where title = 'Walk my dog this week';
update public.requests set lat = 40.6805, lng = -73.9490 where title = 'Pick up a prescription';
update public.requests set lat = 40.6858, lng = -73.9361 where title = 'Return my library books';

-- Anything posted before today: place it around Bed-Stuy, spread out the way it was on the old drawing.
update public.requests set lat = 40.6872 + (0.5 - map_y) * 0.02, lng = -73.9418 + (map_x - 0.5) * 0.03 where lat is null;

alter table public.requests
  alter column lat set not null,
  alter column lng set not null,
  add constraint requests_lat_check check (lat between -90 and 90),
  add constraint requests_lng_check check (lng between -180 and 180),
  drop column map_x,
  drop column map_y;
