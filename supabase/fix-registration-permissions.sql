-- Fix permissions used by the public registration Edge Function.
-- Run this in Supabase Dashboard > SQL Editor for project cjhohbjmxjuzbykvddsx.
grant usage on schema public to service_role;

grant select on table public.event_years, public.schools, public.branches to service_role;
grant select, insert, update, delete on table public.registrations to service_role;
grant select, insert, update, delete on table public.participants to service_role;

-- Explicitly ensure the service role can perform replacement operations.
