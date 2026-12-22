// ═══════════════════════════════════════════════════════════════════
//  SITESATHI — LIVE FIELD PIPELINE
//  One path from "field event" to "owner's live dashboard":
//
//    Field Simulator (in-app)  ─┐
//    WhatsApp webhook (remote)  ─┴→ whatsapp_messages (+ notifications)
//                                   → Supabase realtime "live-<org>"
//                                   → useLiveSite() → LivePulse strip
//
//  simulateInbound() plays the role of the webhook for local/offline
//  demos: same DB writes, same event shape, plus a local echo so the
//  dashboard reacts even when Supabase isn't reachable.
// ═══════════════════════════════════════════════════════════════════

import { parseBotCommand } from '../../supabase/functions/whatsapp-webhook/parser.js'
import { supabase } from './supabase.js'

const LIVE_CHANNEL = (orgId) => `live-${orgId}`
const LOCAL_EVENT_CHANNEL = 'sitesathi-live-local'

// ── Event shape (drives the LivePulse ticker) ─────────────────────
// { id, kind, icon, title, detail, ts, action?, needsAttention? }

// Keyed by the shared parser's action names (parser.js)
const KIND_META = {
  material_request: { icon: '🧱', kind: 'material_request', needsAttention: true,  target: 'materials' },
  attendance_log:       { icon: '👷', kind: 'attendance', needsAttention: false, target: 'attendance' },
  attendance_total:     { icon: '👷', kind: 'attendance', needsAttention: false, target: 'attendance' },
  attendance_absent:    { icon: '👷', kind: 'attendance', needsAttention: false, target: 'attendance' },
  attendance_summary:   { icon: '👷', kind: 'attendance', needsAttention: false, target: 'attendance' },
  delivery_log:         { icon: '🚚', kind: 'delivery', needsAttention: false, target: 'delivery' },
  delivery_summary:     { icon: '🚚', kind: 'delivery', needsAttention: false, target: 'delivery' },
  shortage_log:         { icon: '⚠️', kind: 'shortage', needsAttention: true,  target: 'delivery' },
  status:           { icon: '📊', kind: 'status', needsAttention: false, target: 'reports' },
  bill_summary:     { icon: '🧾', kind: 'bills', needsAttention: false, target: 'bills' },
  bill_detail:      { icon: '🧾', kind: 'bills', needsAttention: false, target: 'bills' },
  worker_balance:   { icon: '💰', kind: 'worker_self_service', needsAttention: false, target: 'workers' },
  advance_request:  { icon: '💰', kind: 'advance', needsAttention: true, target: 'bills' },
  worker_attendance:{ icon: '👷', kind: 'worker_self_service', needsAttention: false, target: 'workers' },
  unknown:          { icon: '💬', kind: 'field_message', needsAttention: false, target: 'reports' },
}

// Readable one-liner from parsed params (used when content is JSON)
function paramsSummary(params) {
  return [
    params.material || null,
    params.quantity || params.count ? `${params.quantity || params.count}${params.unit ? ' ' + params.unit : ''}` : null,
    params.vehicle || null,
    params.floor || null,
    params.priority === 'urgent' ? '🔴 urgent' : null,
  ].filter(Boolean).join(' · ')
}

export function eventFromWhatsappMessage(row) {
  // row: whatsapp_messages record (direction = 'inbound')
  let params = null
  if (row.content) {
    try {
      const parsed = JSON.parse(row.content)
      if (parsed && typeof parsed === 'object') params = parsed.params || parsed
    } catch {
      /* content is plain text */
    }
  }
  const action = row.parsed_action || 'unknown'
  const meta = KIND_META[action] || KIND_META.unknown
  const who = row.sender_name ? String(row.sender_name) : (row.phone || 'field')
  const text = params ? paramsSummary(params) : (row.content || '').trim()
  return {
    id: row.id,
    ts: row.created_at,
    who,
    ...meta,
    action,
    detail: `${who} → ${text}`,
    target: meta.target,
  }
}

function eventFromSimulated(parsed, params, senderName) {
  const meta = KIND_META[parsed.action] || KIND_META.unknown
  return {
    id: `sim_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    ts: new Date().toISOString(),
    who: senderName,
    ...meta,
    action: parsed.action,
    detail: `${senderName} → ${paramsSummary(params) || parsed.action}`,
    target: meta.target,
  }
}

// ── Local echo (offline-safe delivery to other tabs/components) ────
export function publishLocalEvent(event, orgId) {
  try {
    if (typeof BroadcastChannel !== 'undefined' && orgId) {
      const bc = new BroadcastChannel(LIVE_CHANNEL(orgId))
      bc.postMessage(event)
      bc.close()
    }
  } catch {
    /* no BroadcastChannel — realtime path covers online case */
  }
}

// ── SIMULATE (in-app Field Simulator → same pipeline as the webhook)
/**
 * Log a simulated field message: parse → DB insert (resilient) → local echo.
 * Returns { action, ok, event }. ok=false when DB is unreachable (offline
 * demo still works via the local echo).
 */
export async function simulateInbound({ orgId, phone, senderName, text }) {
  const parsed = parseBotCommand(text)
  const event = eventFromSimulated(parsed, parsed.params, senderName)

  let ok = false
  try {
    const { error } = await supabase.from('whatsapp_messages').insert({
      org_id: orgId,
      direction: 'inbound',
      phone,
      sender_name: senderName,
      sender_role: 'simulated',
      message_type: 'text',
      content: text,
      parsed_action: parsed.action,
      status: 'simulated',
    })
    if (error) throw error
    ok = true
  } catch {
    ok = false // offline: local echo still delivers
  }

  publishLocalEvent(event, orgId)
  return { action: parsed.action, ok, event, parsed }
}

// ── SEED: recent inbound field events (ticker backfill on mount) ───
export async function fetchLiveEvents(orgId, limit = 10) {
  const { data, error } = await supabase
    .from('whatsapp_messages')
    .select('id, created_at, content, parsed_action, sender_name, phone')
    .eq('org_id', orgId)
    .eq('direction', 'inbound')
    .order('created_at', { ascending: false })
    .limit(limit)
  if (error) return []
  return (data || []).map(eventFromWhatsappMessage).reverse()
}

export { LIVE_CHANNEL }
