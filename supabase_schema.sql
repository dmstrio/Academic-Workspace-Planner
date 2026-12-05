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
