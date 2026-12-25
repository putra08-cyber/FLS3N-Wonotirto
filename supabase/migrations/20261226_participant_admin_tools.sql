-- FLS3N-Wonotirto: annual registration numbering and guarded participant reset
-- Apply in Supabase SQL Editor. This preserves records from other event years.

create table if not exists public.fls3n_registration_counters (
  event_year integer primary key,
  last_number bigint not null default 0 check (last_number >= 0),
  updated_at timestamptz not null default now()
);

-- Seed each event year's counter from the largest already assigned suffix.
insert into public.fls3n_registration_counters(event_year,last_number)
select y.year,
       coalesce(max(nullif(regexp_replace(r.registration_number,
          '^FLS3N-' || y.year::text || '-', ''), '')::bigint),0)
from public.event_years y
left join public.registrations r on r.event_year_id=y.id
  and r.registration_number like 'FLS3N-' || y.year::text || '-%'
group by y.year
on conflict(event_year) do update
set last_number=greatest(public.fls3n_registration_counters.last_number,excluded.last_number),
    updated_at=now();

create or replace function public.assign_fls3n_registration_number()
returns trigger
language plpgsql
security definer
set search_path=public
as $$
declare
  event_year_value integer;
  next_number bigint;
begin
  if new.registration_number is null or btrim(new.registration_number)='' then
    select year into event_year_value from public.event_years where id=new.event_year_id;
    if event_year_value is null then
      raise exception 'Event year not found for registration.';
    end if;

    insert into public.fls3n_registration_counters(event_year,last_number)
    values(event_year_value,0)
    on conflict(event_year) do nothing;

    update public.fls3n_registration_counters
    set last_number=last_number+1, updated_at=now()
    where event_year=event_year_value
    returning last_number into next_number;

    new.registration_number := 'FLS3N-' || event_year_value::text || '-' ||
      lpad(next_number::text,4,'0');
  end if;
  return new;
end;
$$;

drop trigger if exists trg_assign_fls3n_registration_number on public.registrations;
create trigger trg_assign_fls3n_registration_number
before insert on public.registrations
for each row execute function public.assign_fls3n_registration_number();

create or replace function public.admin_reset_participants_for_year(p_event_year_id uuid)
returns jsonb
language plpgsql
security definer
set search_path=public
as $$
declare
  actor_id uuid;
  year_value integer;
  registration_count bigint;
  participant_count bigint;
begin
  actor_id := auth.uid();
  if actor_id is null then
    raise exception 'Authentication required.';
  end if;

  if not exists (
    select 1 from public.user_profiles
    where id=actor_id and role='admin' and active=true
  ) then
    raise exception 'Only an active admin can reset participant data.';
  end if;

  select year into year_value from public.event_years where id=p_event_year_id;
  if year_value is null then
    raise exception 'Event year not found.';
  end if;

  select count(*) into registration_count
  from public.registrations where event_year_id=p_event_year_id;
  select count(*) into participant_count
  from public.participants where event_year_id=p_event_year_id;

  delete from public.participants where event_year_id=p_event_year_id;
  delete from public.registrations where event_year_id=p_event_year_id;

  insert into public.fls3n_registration_counters(event_year,last_number)
  values(year_value,0)
  on conflict(event_year) do update
    set last_number=0, updated_at=now();

  return jsonb_build_object(
    'event_year',year_value,
    'registrations_deleted',registration_count,
    'participants_deleted',participant_count
  );
end;
$$;

revoke all on function public.admin_reset_participants_for_year(uuid) from public;
grant execute on function public.admin_reset_participants_for_year(uuid) to authenticated;
