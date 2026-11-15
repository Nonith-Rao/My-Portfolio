-- Run this whole file once in the existing Supabase project's SQL Editor.
-- Existing SvgForge rows and future inserts that omit site retain 'svgforge'.
begin;

alter table public.website_visits
  add column if not exists site text not null default 'svgforge';

create index if not exists website_visits_site_time_idx
  on public.website_visits (site, visited_at desc);

alter table public.website_visits enable row level security;
revoke all on public.website_visits from public, anon, authenticated;
grant insert, select on public.website_visits to service_role;

commit;
