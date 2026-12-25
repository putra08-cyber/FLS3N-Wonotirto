-- FLS3N Wonotirto 2027: official registration numbers
-- Run once in Supabase SQL Editor before deploying the updated Edge Functions.
create sequence if not exists public.fls3n_2027_registration_number_seq start 1;
alter table public.registrations add column if not exists registration_number text;

with numbered as (
  select r.id, coalesce((select max(nullif(regexp_replace(existing.registration_number, '^FLS3N-2027-', ''), '')::bigint) from public.registrations existing where existing.registration_number like 'FLS3N-2027-%'), 0) + row_number() over (order by r.submitted_at asc nulls last, r.created_at asc nulls last, r.id asc) as rn
  from public.registrations r join public.event_years y on y.id = r.event_year_id
  where y.year = 2027 and r.registration_number is null
)
update public.registrations r
set registration_number = 'FLS3N-2027-' || lpad(numbered.rn::text, 4, '0')
from numbered where r.id = numbered.id;

select setval('public.fls3n_2027_registration_number_seq',
  greatest(coalesce((select max(nullif(regexp_replace(registration_number, '^FLS3N-2027-', ''), '')::bigint)
    from public.registrations where registration_number like 'FLS3N-2027-%'), 0), 1), true);

-- Generate year-aware numbers for newly created registrations (counter is sequence-backed).
alter table public.registrations alter column registration_number drop default;

create or replace function public.assign_fls3n_registration_number()
returns trigger
language plpgsql
as $
declare
  event_year_value integer;
begin
  if new.registration_number is null or btrim(new.registration_number) = '' then
    select year into event_year_value from public.event_years where id = new.event_year_id;
    if event_year_value is null then
      raise exception 'Event year not found for registration.';
    end if;
    new.registration_number := 'FLS3N-' || event_year_value::text || '-' ||
      lpad(nextval('public.fls3n_2027_registration_number_seq')::text, 4, '0');
  end if;
  return new;
end;
$;

drop trigger if exists trg_assign_fls3n_registration_number on public.registrations;
create trigger trg_assign_fls3n_registration_number
before insert on public.registrations
for each row execute function public.assign_fls3n_registration_number();

create unique index if not exists registrations_registration_number_unique
  on public.registrations (registration_number) where registration_number is not null;
