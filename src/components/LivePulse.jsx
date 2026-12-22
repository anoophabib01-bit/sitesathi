// ═══════════════════════════════════════════════════════════════════
//  SITESATHI — LivePulse
//  The "site is breathing" strip on the owner's dashboard:
//   • pulsing LIVE indicator (realtime connected vs local-echo mode)
//   • horizontal ticker of the last field events (swipe to scroll back)
//   • amber rows for events that need the owner, with a jump link
//  Fed by useLiveSite() — realtime Supabase channel + local echo.
// ═══════════════════════════════════════════════════════════════════

import { useMemo, useState } from 'react'

const TERRACOTTA = '#C85A3E'
const GREEN = '#10B981'
const AMBER = '#F59E0B'

function timeAgo(ts) {
  if (!ts) return ''
  const diff = Date.now() - new Date(ts).getTime()
  const mins = Math.floor(diff / 60000)
  if (mins < 1) return 'now'
  if (mins < 60) return `${mins}m`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h`
  return `${Math.floor(hrs / 24)}d`
}

function PulseDot({ live }) {
  return (
    <span className="relative flex h-2.5 w-2.5">
      {live && (
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-60" style={{ backgroundColor: GREEN }} />
      )}
      <span className="relative inline-flex rounded-full h-2.5 w-2.5" style={{ backgroundColor: live ? GREEN : AMBER }} />
    </span>
  )
}

export default function LivePulse({ events = [], live, onOpenTarget, onSimulate }) {
  const [expanded, setExpanded] = useState(false)

  const ticker = useMemo(() => events.slice(0, expanded ? 10 : 5), [events, expanded])
  const attention = useMemo(
    () => events.filter((e) => e.needsAttention).slice(0, 3),
    [events]
  )

  if (events.length === 0) {
    // Compact silent state: the strip is still visible so the owner knows
    // the site is being watched, without cluttering an empty day.
    return (
      <section className="bg-white rounded-2xl shadow-sm border border-gray-100 px-4 py-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <PulseDot live={live} />
            <span className="text-[11px] font-semibold text-ink uppercase tracking-wide">Site Live</span>
            <span className="text-[10px] text-muted truncate">
              {live ? 'connected — waiting for field events' : 'local mode — events appear when the field posts'}
            </span>
          </div>
          {onSimulate && (
            <button
              onClick={onSimulate}
              className="shrink-0 text-[10px] font-bold px-2.5 py-1 rounded-lg text-white active:scale-95 transition-transform"
              style={{ backgroundColor: TERRACOTTA }}
            >
              Simulate field
            </button>
          )}
        </div>
      </section>
    )
  }

  return (
    <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* ── Header: LIVE indicator ── */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-50">
        <div className="flex items-center gap-2">
          <PulseDot live={live} />
          <span className="text-[11px] font-bold text-ink uppercase tracking-wide">Site Live</span>
          <span className="text-[10px] text-muted">{events.length} events today</span>
        </div>
        <div className="flex items-center gap-2">
          {onSimulate && (
            <button
              onClick={onSimulate}
              className="text-[10px] font-bold px-2 py-0.5 rounded-lg active:scale-95 transition-transform"
              style={{ backgroundColor: TERRACOTTA, color: 'white' }}
            >
              Simulate
            </button>
          )}
          {events.length > 5 && (
            <button onClick={() => setExpanded((v) => !v)} className="text-[10px] font-medium text-muted hover:text-ink">
              {expanded ? 'Show less' : `All ${events.length}`}
            </button>
          )}
        </div>
      </div>

      {/* ── Ticker: swipable chips, newest first ── */}
      <div className="flex gap-2 overflow-x-auto px-4 py-2.5 no-scrollbar" style={{ scrollbarWidth: 'none' }}>
        {ticker.map((ev) => (
          <button
            key={ev.id}
            onClick={() => onOpenTarget?.(ev.target)}
            className={`shrink-0 rounded-xl border px-2.5 py-1.5 text-left max-w-[220px] active:scale-[0.98] transition-transform ${
              ev.needsAttention ? 'border-amber-200 bg-amber-50' : 'border-gray-100 bg-gray-50'
            }`}
          >
            <span className="text-[11px] leading-tight text-ink line-clamp-2">
              {ev.icon} {ev.detail}
            </span>
            <span className="text-[9px] text-muted block mt-0.5">{timeAgo(ev.ts)}{ev.who && ` · ${ev.who}`}</span>
          </button>
        ))}
      </div>

      {/* ── Needs-attention rows with jump links ── */}
      {attention.length > 0 && (
        <div className="border-t border-amber-100 bg-amber-50/50 divide-y divide-amber-100/70">
          {attention.map((ev) => (
            <div key={ev.id} className="flex items-center gap-2.5 px-4 py-2.5">
              <span className="text-sm">{ev.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-[11px] font-medium text-ink truncate">{ev.detail}</p>
              </div>
              <button
                onClick={() => onOpenTarget?.(ev.target)}
                className="text-[10px] font-bold px-2.5 py-1 rounded-lg text-white shrink-0 active:scale-95 transition-transform"
                style={{ backgroundColor: TERRACOTTA }}
              >
                Open
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
