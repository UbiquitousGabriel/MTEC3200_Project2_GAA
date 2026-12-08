-- HereToHelp sample data: five demo neighbors and their requests.
-- Paste into Supabase → SQL Editor → Run after schema.sql.
-- Safe to run again: it puts the demo requests back to how they started (handy before a usability test).
-- Names are made up. They are not research participants. Nobody can sign in as them.

insert into public.profiles (id, name, neighborhood, is_demo, demo_reply) values
  ('00000000-0000-4000-8000-000000000001', 'Rosa', 'Bed-Stuy', true, 'Oh, thank you! The elevator is still out. Meet me by the mailboxes in the lobby?'),
  ('00000000-0000-4000-8000-000000000002', 'Dev', 'Bed-Stuy', true, 'That would be a huge help. Does tomorrow around noon work?'),
  ('00000000-0000-4000-8000-000000000003', 'Sam', 'Clinton Hill', true, 'Amazing, thanks! Saturday morning works best for me.'),
  ('00000000-0000-4000-8000-000000000004', 'Ana', 'Fort Greene', true, 'Thank you! She is very gentle. I can introduce you two first.'),
  ('00000000-0000-4000-8000-000000000005', 'Lou', 'Bed-Stuy', true, 'Bless you. It is under my name at the counter.')
on conflict (id) do update set name = excluded.name, neighborhood = excluded.neighborhood, is_demo = true, demo_reply = excluded.demo_reply;

-- Start the demo requests over (their chats go too).
delete from public.requests where owner_id in (select id from public.profiles where is_demo);

insert into public.requests (owner_id, title, details, category, when_needed, area, lat, lng, status, helper_id, created_at) values
  ('00000000-0000-4000-8000-000000000001', 'Groceries up 4 flights', 'My knee is acting up and the elevator is out. About six bags to bring up from the lobby.', 'Errands', 'Today', 'Near Tompkins Ave', 40.6890, -73.9446, 'open', null, now() - interval '20 minutes'),
  ('00000000-0000-4000-8000-000000000002', 'Set up a new phone', 'Need someone patient to move my contacts and photos over and show me the basics.', 'Tech', 'This week', 'Near Nostrand Ave', 40.6840, -73.9505, 'open', null, now() - interval '1 hour'),
  ('00000000-0000-4000-8000-000000000003', 'Move a couch to the curb', 'One more pair of hands to carry an old couch down two flights for bulk pickup.', 'Moving', 'This week', 'Near Classon Ave', 40.6872, -73.9600, 'open', null, now() - interval '3 hours'),
  ('00000000-0000-4000-8000-000000000004', 'Walk my dog this week', 'Working late Wednesday and Thursday. My dog is friendly and walks slowly.', 'Pets', 'This week', 'Near Fort Greene Park', 40.6913, -73.9745, 'open', null, now() - interval '5 hours'),
  ('00000000-0000-4000-8000-000000000005', 'Pick up a prescription', 'It is ready at the pharmacy on the corner. I can pay you back right away.', 'Errands', 'Today', 'Near Fulton St', 40.6805, -73.9490, 'open', null, now() - interval '2 hours'),
  -- A finished request, so there is one "done" row next to the open ones. It isn't shown on the map.
  ('00000000-0000-4000-8000-000000000002', 'Return my library books', 'Three books due back at the Macon branch.', 'Errands', 'This week', 'Near Lewis Ave', 40.6858, -73.9361, 'done', '00000000-0000-4000-8000-000000000004', now() - interval '2 days');
