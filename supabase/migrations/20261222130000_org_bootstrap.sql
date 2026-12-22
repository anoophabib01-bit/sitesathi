-- Org bootstrap: atomically create a first-time user's organization and
-- owner membership. The team_write RLS policy (org_id = user_org_id())
-- cannot be satisfied on first run — user_org_id() is NULL for a user with
-- no membership yet — so this flow runs as a security definer function.
-- Idempotent: returns the existing membership when the user already belongs
-- to an org.
--
-- Client: supabase.rpc('create_org_for_user', { p_name, p_phone })

create or replace function public.create_org_for_user(p_name text, p_phone text)
returns table (org_id uuid, member_id uuid, role text)
language plpgsql
security definer
set search_path = public
as $$
declare
  v_user uuid := auth.uid();
  v_org record;
  v_member record;
begin
  if v_user is null then
    raise exception 'not authenticated';
  end if;

  -- Already in an org? Return it (also guards against double-click races)
  select org_id, id, role into v_member
  from team_members
  where user_id = v_user
  limit 1;
  if found then
    return query select v_member.org_id, v_member.id, v_member.role;
  end if;

  insert into organizations (name, slug, phone, category, plan_id, settings)
  values (
    coalesce(nullif(trim(p_name), ''), 'My Site'),
    'org-' || substr(md5(v_user::text), 1, 10),
    coalesce(nullif(trim(p_phone), ''), v_user::text),
    'construction',
    (select id from plans where name = 'Free' limit 1),
    '{"brand_color":"#C85A3E","welcome_message":"Welcome to SiteSathi!"}'::jsonb
  )
  returning id into v_org;

  insert into team_members (org_id, user_id, name, phone, role, joined_at)
  values (
    v_org.id,
    v_user,
    coalesce(nullif(trim(p_name), ''), 'Owner'),
    coalesce(nullif(trim(p_phone), ''), v_user::text),
    'owner',
    now()
  )
  returning id into v_member;

  return query select v_org.id, v_member.id, 'owner'::text;
end;
$$;

revoke execute on function public.create_org_for_user(text, text) from public;
grant execute on function public.create_org_for_user(text, text) to authenticated;
