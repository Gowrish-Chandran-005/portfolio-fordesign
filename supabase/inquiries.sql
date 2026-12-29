-- Portfolio Project Inquiries Table & Row Level Security
-- Run this in your Supabase SQL Editor before enabling VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY.

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(trim(name)) between 2 and 120),
  email text not null check (email ~* '^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$'),
  company text check (company is null or char_length(company) <= 140),
  project_type text not null check (
    project_type in (
      'Social Media Design',
      'Poster / Event Design',
      'Brand Visuals',
      'Video Editing / Motion Graphics',
      'Internship Opportunity',
      'Other'
    )
  ),
  budget text not null check (char_length(trim(budget)) between 2 and 80),
  deadline text check (deadline is null or char_length(deadline) <= 120),
  description text not null check (char_length(trim(description)) between 10 and 3000)
);

create index if not exists inquiries_created_at_idx
  on public.inquiries (created_at desc);

-- Least-privilege table grants + Row Level Security
revoke all on table public.inquiries from anon, authenticated, public;
grant insert on table public.inquiries to anon, authenticated;

alter table public.inquiries enable row level security;

drop policy if exists "Allow public inquiry inserts" on public.inquiries;

-- Allow anonymous portfolio visitors to submit inquiries (INSERT only)
create policy "Allow public inquiry inserts"
  on public.inquiries
  for insert
  to anon, authenticated
  with check (true);

-- No SELECT/UPDATE/DELETE policies exist for anon/authenticated:
-- Unauthorized public reads, edits, and deletions are blocked.
