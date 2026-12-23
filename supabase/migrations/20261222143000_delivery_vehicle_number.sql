-- ═══════════════════════════════════════════════════════════════════
--  Migration: deliveries.vehicle_number
--
--  The WhatsApp delivery_log command (shared parser → `vehicle` param)
--  writes a vehicle number, and the live dashboard shows it
--  (src/hooks/useLiveSite.js). But the base deliveries table never had
--  the column, so live delivery_log fails with:
--    "Could not find the 'vehicle_number' column of 'deliveries'".
--
--  Applies idempotently; rides the same `supabase db push` as the
--  pending whatsapp_webhook_audit migration.
-- ═══════════════════════════════════════════════════════════════════

alter table public.deliveries
  add column if not exists vehicle_number text;
