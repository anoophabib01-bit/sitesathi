-- ═══════════════════════════════════════════════════════════════════
--  One-shot apply of the two pending local migrations + realtime
--  publication, against the remote DB (run via: supabase db query -f).
--  Idempotent — safe to re-run.
-- ═══════════════════════════════════════════════════════════════════

-- 1) 20261220120000_whatsapp_webhook_audit.sql — audit columns
alter table public.whatsapp_messages
  add column if not exists sender_name text,
  add column if not exists sender_role text,
  add column if not exists message_id text,
  add column if not exists in_reply_to text,
  add column if not exists parsed_action text;

-- 2) 20261222143000_delivery_vehicle_number.sql — delivery vehicle column
alter table public.deliveries
  add column if not exists vehicle_number text;

-- 3) realtime: LivePulse listens on these INSERTs — the tables must be
--    in the supabase_realtime publication or remote writes never pulse
do $$
declare
  t text;
begin
  foreach t in array array['whatsapp_messages','notifications','attendance','deliveries'] loop
    begin
      execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null;
    end;
  end loop;
end;
$$;

-- 4) client-side inserts (the in-app Field Simulator) — only if absent
do $$
begin
  if not exists (
    select 1 from pg_policies
    where schemaname = 'public' and tablename = 'whatsapp_messages'
      and policyname = 'whatsapp_client_insert'
  ) then
    execute 'create policy "whatsapp_client_insert" on public.whatsapp_messages
             for insert with check (is_super_admin() or org_id = user_org_id())';
  end if;
end;
$$;
