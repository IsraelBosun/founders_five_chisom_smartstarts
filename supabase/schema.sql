-- Run this once in the Supabase SQL editor (Dashboard -> SQL Editor -> New query).

create table if not exists site_content (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table site_content enable row level security;

-- Anyone (including the public website, using the anon key) can read content.
create policy "public can read site content"
  on site_content for select
  using (true);

-- Only signed-in users (the site owner) can create or edit content.
create policy "authenticated can write site content"
  on site_content for insert
  with check (auth.role() = 'authenticated');

create policy "authenticated can update site content"
  on site_content for update
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Storage bucket for images uploaded from the admin panel.
insert into storage.buckets (id, name, public)
values ('site-images', 'site-images', true)
on conflict (id) do nothing;

create policy "public can view site images"
  on storage.objects for select
  using (bucket_id = 'site-images');

create policy "authenticated can upload site images"
  on storage.objects for insert
  with check (bucket_id = 'site-images' and auth.role() = 'authenticated');

create policy "authenticated can update site images"
  on storage.objects for update
  using (bucket_id = 'site-images' and auth.role() = 'authenticated')
  with check (bucket_id = 'site-images' and auth.role() = 'authenticated');

create policy "authenticated can delete site images"
  on storage.objects for delete
  using (bucket_id = 'site-images' and auth.role() = 'authenticated');
