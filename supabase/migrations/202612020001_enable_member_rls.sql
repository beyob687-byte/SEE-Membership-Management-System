-- The user-scoped policies already exist on these tables. Enable RLS so that
-- Supabase enforces those policies for API and direct client queries.
alter table public.applications enable row level security;
alter table public.certificates enable row level security;
alter table public.membership_types enable row level security;
alter table public.payments enable row level security;

-- Keep inactive historical membership types visible to the account whose
-- application references them, while the existing public policy exposes only
-- active types to anonymous visitors.
create policy "membership_types_select_own_application"
  on public.membership_types
  for select
  to authenticated
  using (
    exists (
      select 1
      from public.applications as application
      where application.membership_type_id = membership_types.id
        and application.user_id = (select auth.uid())
    )
  );
