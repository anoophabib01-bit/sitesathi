-- ═══════════════════════════════════════════════════════════════════
--  Migration: whatsapp_messages audit columns for the Field Live pipeline
--  The shared command parser + webhook now log who sent what and which
--  command it resolved to, which powers the live ticker on the dashboard.
--
--  Apply:  supabase db push  (or paste into the Supabase SQL editor)
-- ═══════════════════════════════════════════════════════════════════

alter table public.whatsapp_messages
  add column if not exists sender_name text,
  add column if not exists sender_role text,
  add column if not exists message_id text,
  add column if not exists in_reply_to text,
  add column if not exists parsed_action text;

-- Realtime: the owner app listens on INSERTs to this table
alter publication supabase_realtime add table public.whatsapp_messages;
alter publication supabase_realtime add table public.notifications;
alter publication supabase_realtime add table public.attendance;
alter publication supabase_realtime add table public.deliveries;

-- Client-side inserts (the in-app Field Simulator)
create policy "whatsapp_client_insert" on public.whatsapp_messages
  for insert with check (is_super_admin() or org_id = user_org_id());
