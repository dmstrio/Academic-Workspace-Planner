-- Run this SQL in your Supabase Dashboard -> SQL Editor

create table if not exists public.academic_workspaces (
  id text primary key,
  state jsonb not null,
  updated_at timestamptz not null default now()
);

alter table public.academic_workspaces enable row level security;

-- Allow read/write access for the workspace
create policy "Allow public workspace access"
  on public.academic_workspaces
  for all
  using (true)
  with check (true);

-- Storage bucket for My Files (1 GB Free Tier)
insert into storage.buckets (id, name, public)
values ('academic-files', 'academic-files', true)
on conflict (id) do nothing;

create policy "Allow public file uploads"
  on storage.objects
  for all
  using (bucket_id = 'academic-files')
  with check (bucket_id = 'academic-files');
