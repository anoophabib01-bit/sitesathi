-- ═══════════════════════════════════════════════════════════════════
--  Pre-test fixes (apply via: supabase db query -f pre-test-fixes.sql --remote --yes)
--  Idempotent — safe to re-run.
--
--  Bug 6: notifications_read only showed rows whose user_id is in the
--    team. The WhatsApp webhook writes notifications with user_id = NULL,
--    so the owner couldn't see his own urgent notifications (Phase E
--    attention rows + LivePulse notification events were dead).
--  Bug 7: attendance + material_requests were missing from the
--    supabase_realtime publication, so LivePulse didn't pulse on them.
-- ═══════════════════════════════════════════════════════════════════

-- ── Bug 6: org-scoped notifications the owner can always see ──
drop policy if exists "notifications_read" on public.notifications;
create policy "notifications_read" on public.notifications for select
  using (
    is_super_admin()
    or org_id = user_org_id()
    or (user_id is not null and user_id in (select id from team_members where org_id = user_org_id()))
  );

-- ── Bug 7: put the remaining live tables in realtime ──
do $$
declare
  t text;
begin
  foreach t in array array['attendance','material_requests'] loop
    begin
      execute format('alter publication supabase_realtime add table public.%I', t);
    exception when duplicate_object then null;
    end;
  end loop;
end;
$$;
