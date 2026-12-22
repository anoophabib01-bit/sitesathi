// ═══════════════════════════════════════════════════════════════════
//  SITESATHI — useLiveSite
//  Realtime nervous system for the dashboard.
//  Subscribes to Supabase "live-<orgId>" + local echo, keeps a
//  rolling list of field events, and fires toast() for urgent items.
//
//  Usage:
//    const { events, live } = useLiveSite(orgId, {
//      onEvent: (ev) => {...},        // optional per-event hook
//    })
// ═══════════════════════════════════════════════════════════════════

import { useEffect, useRef, useState } from 'react'
import { supabase } from '../lib/supabase'
import { LIVE_CHANNEL, eventFromWhatsappMessage, fetchLiveEvents } from '../lib/livePipeline'
import { toast } from '../lib/toast'

const MAX_EVENTS = 50

export function useLiveSite(orgId, options = {}) {
  const onEventRef = useRef(options.onEvent)
  onEventRef.current = options.onEvent

  const [events, setEvents] = useState([])
  const [live, setLive] = useState(false) // true when a realtime channel is connected

  useEffect(() => {
    if (!orgId) return

    // Fresh state per org: drop the previous org's ticker and dedupe set
    setEvents([])
    setLive(false)
    const seen = new Set() // synchronous dedupe across backfill + realtime + local echo

    const push = (ev) => {
      if (!ev?.id || seen.has(ev.id)) return
      seen.add(ev.id)
      setEvents((prev) => [ev, ...prev].slice(0, MAX_EVENTS))
      if (ev.needsAttention) toast(`${ev.icon} ${ev.detail}`, ev.icon === '⚠️' ? 'warn' : 'success', 5000)
      onEventRef.current?.(ev)
    }

    // ── Backfill: recent inbound field events (the "last 10" seed) ──
    fetchLiveEvents(orgId).then((seed) => {
      seed.forEach((e) => push(e))
    }).catch(() => { /* offline: start with empty ticker */ })

    // ── Realtime channel: field events as they happen ──
    const channel = supabase
      .channel(LIVE_CHANNEL(orgId))
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'whatsapp_messages', filter: `org_id=eq.${orgId}` }, (payload) => {
        if (payload.new.direction !== 'inbound') return
        push(eventFromWhatsappMessage(payload.new))
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'notifications', filter: `org_id=eq.${orgId}` }, (payload) => {
        const n = payload.new
        if (!n) return
        if (n.type === 'shortage' || (n.type === 'approval' && n.data?.from_whatsapp)) {
          push({
            id: n.id,
            ts: n.created_at,
            who: 'site',
            icon: n.type === 'shortage' ? '⚠️' : '🧱',
            kind: n.type,
            needsAttention: true,
            detail: `${n.title} — ${n.message || ''}`.slice(0, 140),
            target: n.type === 'shortage' ? 'delivery' : 'materials',
          })
        }
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'attendance', filter: `org_id=eq.${orgId}` }, (payload) => {
        const a = payload.new
        push({
          id: `att_${a.id}`,
          ts: a.created_at,
          who: 'supervisor',
          icon: '👷',
          kind: 'attendance',
          needsAttention: false,
          detail: `Attendance logged — ${a.count || 0} workers`,
          target: 'attendance',
        })
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'deliveries', filter: `org_id=eq.${orgId}` }, (payload) => {
        const d = payload.new
        const short = Number(d.shortage || 0) > 0
        push({
          id: `del_${d.id}`,
          ts: d.created_at,
          who: 'storekeeper',
          icon: '🚚',
          kind: 'delivery',
          needsAttention: short,
          detail: `Delivery logged — ${d.received_good || 0} bags${d.vehicle_number ? ` · ${d.vehicle_number}` : ''}${short ? ` · ⚠️ ${d.shortage} short` : ''}`,
          target: 'delivery',
        })
      })
      .subscribe((status) => setLive(status === 'SUBSCRIBED'))

    // ── Local echo: in-app Field Simulator + other tabs (offline-safe) ──
    let bc = null
    try {
      bc = new BroadcastChannel(LIVE_CHANNEL(orgId))
      bc.onmessage = (e) => push(e.data)
    } catch { /* no BroadcastChannel in this browser */ }

    return () => {
      supabase.removeChannel(channel)
      if (bc) bc.close()
    }
  }, [orgId])

  return { events, live }
}
