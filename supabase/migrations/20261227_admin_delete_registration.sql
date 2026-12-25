-- Controlled deletion of a registration and its linked participants.
-- Apply this migration in Supabase SQL Editor.

create or replace function public.admin_delete_registration_and_participants(p_registration_id uuid)
returns jsonb
language plpgsql
security definer
set search_path=public
as $$
declare
  actor_id uuid;
  registration_year_id uuid;
  participants_count bigint;
begin
  actor_id := auth.uid();
  if actor_id is null then
    raise exception 'Authentication required.';
  end if;

  if not exists (
    select 1 from public.user_profiles
    where id=actor_id and role='admin' and active=true
  ) then
    raise exception 'Only an active admin can delete registration data.';
  end if;

  select event_year_id into registration_year_id
  from public.registrations
  where id=p_registration_id
  for update;

  if registration_year_id is null then
    raise exception 'Registration not found.';
  end if;

  select count(*) into participants_count
  from public.participants
  where registration_id=p_registration_id;

  delete from public.participants
  where registration_id=p_registration_id;

  delete from public.registrations
  where id=p_registration_id;

  return jsonb_build_object(
    'registration_deleted', true,
    'participants_deleted', participants_count
  );
end;
$$;

revoke all on function public.admin_delete_registration_and_participants(uuid) from public;
grant execute on function public.admin_delete_registration_and_participants(uuid) to authenticated;
