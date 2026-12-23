// ═══════════════════════════════════════════════════════════
//  SiteSathi — Site Command Center
//  Owner's big-picture dashboard across all sites
// ═══════════════════════════════════════════════════════════

import { useState, useMemo, useCallback, useEffect } from 'react'
import { useSiteStore, useBudget, useNotifications, useSiteContext, useAttendance, useDeliveries, useMaterials, useBOQ } from '../lib/siteStore'
import { useLiveSite } from '../hooks/useLiveSite'
import LivePulse from './LivePulse'
import { getSites, getNotifications, markNotificationRead, getMaterialRequests, getAttendance, getDeliveries } from '../lib/supabase'

const TERRACOTTA = '#C85A3E'
const WHATSAPP_GREEN = '#25D366'
const RED = '#EF4444'
const AMBER = '#F59E0B'
const BLUE = '#3B82F6'
const GRAY = '#6B7280'

const SITES = [
  { id: 'site_001', name: 'Krishna House — 30×40', address: 'Yelahanka, Bangalore', progress: 50, budgetTotal: 13_00_000, workersToday: 6, lastActivity: Date.now() - 1200000, pendingActions: 3, quickStats: { materials: 1, deliveries: 1, bills: 1 } },
]

const ACTION_ITEMS = [
  { id: 1, urgency: 'urgent', icon: '📋', title: 'Cement request pending', description: 'OPC 53 Cement — 100 bags for GF+1 slab — needs approval', site: 'Krishna House', actionLabel: 'Approve', actionUrl: 'materials' },
  { id: 2, urgency: 'info', icon: '🧾', title: 'Weekly bills ready', description: '7 labour bills totaling ₹78,450 — Dec 1-22', site: 'Krishna House', actionLabel: 'Review Bills', actionUrl: 'bills' },
  { id: 3, urgency: 'info', icon: '💰', title: 'Client payment pending', description: 'INV-001 — Krishna — ₹2.12L for RCC footing+columns', site: 'Krishna House', actionLabel: 'View Invoice', actionUrl: 'client_invoices' },
  { id: 4, urgency: 'fyi', icon: '📐', title: 'BOQ at 50% measured', description: '6 of 12 BOQ items in progress. GF+1 slab next.', site: 'Krishna House', actionLabel: 'View BOQ', actionUrl: 'boq' },
  { id: 5, urgency: 'info', icon: '📋', title: 'PF challan due soon', description: 'December PF ₹37,380 due by 15th January', site: 'Krishna House', actionLabel: 'View Statutory', actionUrl: 'statutory' },
]

const URGENCY_CONFIG = {
  overdue: { color: RED, bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', label: 'Overdue', dot: 'bg-red-500' },
  urgent: { color: AMBER, bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', label: 'Due soon', dot: 'bg-amber-500' },
  info: { color: BLUE, bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700', label: 'Action needed', dot: 'bg-blue-500' },
  fyi: { color: GRAY, bg: 'bg-gray-50', border: 'border-gray-200', text: 'text-gray-600', label: 'FYI', dot: 'bg-gray-400' },
}

function fmt(n) {
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)}Cr`
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)}L`
  if (n >= 1e3) return `₹${(n / 1e3).toFixed(1)}K`
  return `₹${n}`
}

function timeAgo(ms) {
  const mins = Math.floor(ms / 60000)
  if (mins < 60) return `${mins}m ago`
  const hrs = Math.floor(mins / 60)
  if (hrs < 24) return `${hrs}h ago`
  return `${Math.floor(hrs / 24)}d ago`
}

// ═══════════════════════════════════════════════════════════
//  PHASE E — live data layer
//  When the owner is signed in, "Your Sites" + "What Needs Your
//  Attention" come from the DB (sites, pending material requests,
//  attendance, deliveries, notifications). Demo arrays are the
//  signed-out fallback only.
// ═══════════════════════════════════════════════════════════

const NOTIF_ACTION_MAP = {
  approval: { icon: '🧱', actionUrl: 'materials', label: 'Approve' },
  shortage: { icon: '⚠️', actionUrl: 'delivery', label: 'Review' },
  delivery: { icon: '🚚', actionUrl: 'delivery', label: 'View' },
}

function notifToAction(n, siteName) {
  const m = NOTIF_ACTION_MAP[n.type] || { icon: '🔔', actionUrl: 'notifications', label: 'View' }
  const urgent = n.type === 'shortage' || (n.type === 'approval' && n.data?.from_whatsapp)
  return {
    id: `n_${n.id}`,
    urgency: urgent ? 'urgent' : 'info',
    icon: m.icon,
    title: n.title || 'Site update',
    description: n.message || '',
    site: siteName,
    actionLabel: m.label,
    actionUrl: m.actionUrl,
    notifId: n.id,
  }
}

function useLiveCommandData(db) {
  const live = !!(db?.dbAuthed && db?.orgId)
  const [cards, setCards] = useState(null) // null = still loading / not live
  const [notifs, setNotifs] = useState([])

  useEffect(() => {
    if (!live) return
    let cancelled = false
    const today = new Date().toISOString().slice(0, 10)
    const load = async () => {
      try {
        const [sites, notifications] = await Promise.all([getSites(), getNotifications()])
        if (cancelled) return
        const stats = {}
        await Promise.all((sites || []).map(async (s) => {
          try {
            const [reqs, att, dels] = await Promise.all([
              getMaterialRequests(s.id),
              getAttendance(s.id, today, today),
              getDeliveries(s.id),
            ])
            // attendance rows are per worker-type with a `count` of present workers
            stats[s.id] = {
              pending: (reqs || []).filter(r => r.status === 'pending').length,
              workers: (att || []).reduce((sum, a) => sum + (Number(a.count) || 0), 0),
              deliveriesToday: (dels || []).filter(d => String(d.created_at || '').slice(0, 10) === today).length,
            }
          } catch { stats[s.id] = {} }
        }))
        if (cancelled) return
        setCards((sites || []).map((s) => ({
          id: s.id,
          name: s.name,
          address: [s.address, s.city].filter(Boolean).join(', ') || '—',
          progress: s.progress_percent || 0,
          budgetTotal: s.budget_total || null, // live sites may not carry a budget yet
          lastActivity: Date.parse(s.updated_at || s.created_at) || Date.now(),
          workersToday: stats[s.id]?.workers || 0,
          pendingActions: stats[s.id]?.pending || 0,
          quickStats: { materials: stats[s.id]?.pending || 0, deliveries: stats[s.id]?.deliveriesToday || 0, bills: 0 },
        })))
        setNotifs(notifications || [])
      } catch {
        /* offline — keep whatever we have */
      }
    }
    load()
    return () => { cancelled = true }
  }, [live, db?.orgId, db?.siteId])

  return { live, cards, notifs }
}

function BudgetRing({ spent, total, size = 64, show = true }) {
  if (!show || !(total > 0)) {
    return (
      <div className="relative flex items-center justify-center rounded-full bg-cream" style={{ width: size, height: size }}>
        <span className="text-[10px] text-muted">No budget set</span>
      </div>
    )
  }
  const radius = (size - 8) / 2
  const circumference = 2 * Math.PI * radius
  const percent = total > 0 ? Math.min(spent / total, 1) : 0
  const strokeDashoffset = circumference * (1 - percent)
  const color = percent > 1 ? RED : percent > 0.85 ? AMBER : TERRACOTTA

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#E5E7EB" strokeWidth="4" />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth="4"
          strokeDasharray={circumference} strokeDashoffset={strokeDashoffset}
          strokeLinecap="round" className="transition-all duration-500" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xs font-bold text-ink">{Math.round(percent * 100)}%</span>
        <span className="text-[9px] text-muted">budget</span>
      </div>
    </div>
  )
}

function ActionItemCard({ item, onTap, onDismiss }) {
  const cfg = URGENCY_CONFIG[item.urgency] || URGENCY_CONFIG.fyi
  return (
    <div className={`${cfg.bg} ${cfg.border} border rounded-xl p-3 flex items-start gap-3`}>
      <span className="text-lg mt-0.5 shrink-0">{item.icon}</span>
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-ink leading-tight">{item.title}</p>
        <p className="text-[11px] text-muted mt-0.5 leading-tight">{item.description}</p>
        <div className="flex items-center gap-2 mt-1.5">
          <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] font-medium ${cfg.text} ${cfg.bg}`}>
            <span className={`w-1.5 h-1.5 rounded-full ${cfg.dot}`} />
            {cfg.label}
          </span>
          <span className="text-[10px] text-muted">{item.site}</span>
        </div>
      </div>
      <div className="flex items-center gap-1.5 shrink-0">
        <button onClick={() => onTap(item.actionUrl)} className="px-3 py-1.5 rounded-lg text-[11px] font-medium text-white transition-opacity active:opacity-70" style={{ backgroundColor: TERRACOTTA }}>
          {item.actionLabel}
        </button>
        <button onClick={() => onDismiss(item)} className="p-1.5 rounded-lg text-muted hover:text-ink transition-colors" aria-label="Dismiss">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
        </button>
      </div>
    </div>
  )
}

function SiteCard({ site, onTap, expanded, onToggle, live }) {
  const budget = useMemo(() => {
    const pct = site.budgetTotal > 0 ? Math.min((site.budgetTotal * site.progress) / site.budgetTotal, 1) : 0
    const spent = Math.round((site.budgetTotal || 0) * (site.progress / 100))
    return { pct, spent }
  }, [site.budgetTotal, site.progress])

  const activityLabel = useMemo(() => {
    const mins = Math.floor((Date.now() - site.lastActivity) / 60000)
    if (mins < 60) return `Active ${mins}m ago`
    const hrs = Math.floor(mins / 60)
    if (hrs < 24) return `Active ${hrs}h ago`
    return `No activity for ${Math.floor(hrs / 24)}d ⚠️`
  }, [site.lastActivity])

  const progressColor = site.progress >= 100 ? RED : site.progress >= 75 ? AMBER : TERRACOTTA

  return (
    <div
      className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer transition-all active:scale-[0.98]"
      onClick={onTap}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-ink text-sm leading-tight">{site.name}</h3>
            <p className="text-[11px] text-muted mt-0.5 truncate">{site.address}</p>
          </div>
          <BudgetRing spent={budget.spent} total={site.budgetTotal || 0} show={site.budgetTotal > 0} />
        </div>

        {/* Progress bar */}
        <div className="mt-3">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[11px] text-muted">Progress</span>
            <span className="text-xs font-bold text-ink">{site.progress}%</span>
          </div>
          <div className="h-2 bg-cream rounded-full overflow-hidden">
            <div className="h-full rounded-full transition-all duration-500" style={{ width: `${site.progress}%`, backgroundColor: progressColor }} />
          </div>
        </div>

        {/* Quick stats row */}
        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
            <span className="text-xs text-ink font-medium">{site.workersToday} workers</span>
          </div>
          <span className="text-[11px] text-muted">{activityLabel}</span>
          {site.pendingActions > 0 && (
            <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-full text-[11px] font-bold text-white" style={{ backgroundColor: TERRACOTTA }}>
              {site.pendingActions}
            </span>
          )}
        </div>

        {/* Quick stats bar */}
        {(site.quickStats.materials > 0 || site.quickStats.deliveries > 0 || site.quickStats.bills > 0) && (
          <div className="flex items-center gap-3 mt-3 pt-3 border-t border-gray-100">
            {site.quickStats.materials > 0 && (
              <span className="text-[11px] text-muted">Materials: <span className="font-medium text-ink">{site.quickStats.materials} pending</span></span>
            )}
            {site.quickStats.deliveries > 0 && (
              <span className="text-[11px] text-muted">Deliveries: <span className="font-medium text-ink">{site.quickStats.deliveries} today</span></span>
            )}
            {site.quickStats.bills > 0 && (
              <span className="text-[11px] text-muted">Bills: <span className="font-medium text-ink">{site.quickStats.bills} awaiting</span></span>
            )}
          </div>
        )}

        {/* Expand button */}
        <button
          onClick={(e) => { e.stopPropagation(); onToggle() }}
          className="flex items-center gap-1 mt-3 text-[11px] text-muted hover:text-ink transition-colors"
        >
          <span className="text-[10px]">Recent Activity</span>
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}><polyline points="6 9 12 15 18 9" /></svg>
        </button>
      </div>

      {/* Expandable activity feed — demo entries only; in live mode the
          realtime feed lives in LivePulse above, so hide the sample rows */}
      {expanded && !live && (
        <div className="px-4 pb-4 pt-0">
          <div className="border-t border-gray-100 pt-3 space-y-2">
            {[
              { icon: '🧱', text: '500 bags OPC 53 delivered', time: '2h ago' },
              { icon: '📋', text: 'Slab shuttering 15th floor completed', time: '4h ago' },
              { icon: '👷', text: '36 workers marked present', time: '5h ago' },
              { icon: '⚡', text: 'Electrical rough-in started', time: '1d ago' },
            ].map((act, i) => (
              <div key={i} className="flex items-start gap-2 py-1.5">
                <span className="text-sm mt-0.5">{act.icon}</span>
                <div className="flex-1">
                  <p className="text-[11px] text-ink">{act.text}</p>
                  <p className="text-[10px] text-muted">{act.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function BudgetOverview() {
  const { totalSpent, budgetRemaining, overBudget, categoryBreakdown } = useBudget()

  // "Earned" = amount collected from the client this month (client payments).
  // For now derived from the store's clientPayments; wire to real invoices later.
  const earned = 212400

  const monthlyData = useMemo(() => ({
    spentThisMonth: totalSpent,
    earned,
    net: earned - totalSpent,
    change: -4.8,
  }), [totalSpent, earned])

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4">
      <h3 className="text-sm font-semibold text-ink mb-3">Budget Overview</h3>

      <div className="grid grid-cols-3 gap-3">
        <div className="bg-cream rounded-xl p-3">
          <p className="text-[10px] text-muted uppercase tracking-wide">Spent This Month</p>
          <p className={`text-sm font-bold mt-1 ${overBudget ? 'text-red-600' : 'text-ink'}`}>{fmt(monthlyData.spentThisMonth)}</p>
        </div>
        <div className="bg-cream rounded-xl p-3">
          <p className="text-[10px] text-muted uppercase tracking-wide">Earned</p>
          <p className="text-sm font-bold text-green-600 mt-1">{fmt(monthlyData.earned)}</p>
          <p className="text-[9px] text-muted mt-0.5">From client · this month</p>
        </div>
        <div className="bg-cream rounded-xl p-3">
          <p className="text-[10px] text-muted uppercase tracking-wide">Net</p>
          <div className="flex items-center gap-1 mt-1">
            <p className={`text-sm font-bold ${monthlyData.net >= 0 ? 'text-green-600' : 'text-red-600'}`}>{fmt(Math.abs(monthlyData.net))}</p>
            <span className={`text-[10px] font-medium ${monthlyData.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {monthlyData.change >= 0 ? '↑' : '↓'} {Math.abs(monthlyData.change)}%
            </span>
          </div>
        </div>
      </div>

      {/* Category breakdown */}
      <div className="mt-4 space-y-2">
        {categoryBreakdown.map(cat => (
          <div key={cat.category} className="flex items-center gap-2">
            <span className="text-[11px] text-muted w-16 shrink-0">{cat.category}</span>
            <div className="flex-1 h-1.5 bg-cream rounded-full overflow-hidden">
              <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(cat.percent, 100)}%`, backgroundColor: cat.percent > 100 ? RED : cat.percent > 85 ? AMBER : TERRACOTTA }} />
            </div>
            <span className="text-[11px] font-medium text-ink w-10 text-right">{cat.percent}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Main Component ──────────────────────────────────────────

export default function SiteCommandCenter({ onNavigate, db }) {
  const { state, dispatch } = useSiteStore()
  const { unreadCount, markRead, dismiss } = useNotifications()

  // ── Live site: realtime field events + local echo ──
  const liveOrgId = db?.orgId || 'demo'
  const { events, live } = useLiveSite(liveOrgId)

  // ── Phase E: real sites + real attention items (demo arrays = signed-out fallback)
  const { live: liveData, cards, notifs } = useLiveCommandData(db)

  const liveSites = liveData ? cards : SITES // null while live data is loading

  // Live "needs attention": real notifications + per-site pending requests.
  // Demo rows are only shown when signed out.
  const liveActionItems = useMemo(() => {
    if (!liveData) return null
    const items = []
    notifs.slice(0, 10).forEach(n => items.push(notifToAction(n, db?.siteName || '')))
    ;(liveSites || []).forEach(s => {
      if ((s.pendingActions || 0) > 0) {
        items.push({
          id: `pending_${s.id}`,
          urgency: 'urgent',
          icon: '🧱',
          title: `${s.pendingActions} material request${s.pendingActions > 1 ? 's' : ''} pending`,
          description: `${s.name} — needs your approval`,
          site: s.name,
          actionLabel: 'Review',
          actionUrl: 'materials',
        })
      }
    })
    return items
  }, [liveData, notifs, liveSites, db?.siteName])

  const actionItems = liveData ? liveActionItems : ACTION_ITEMS

  const [expandedSite, setExpandedSite] = useState(null)
  const [showAllActions, setShowAllActions] = useState(false)
  const [dismissedActions, setDismissedActions] = useState([])

  // Navigation handler — use onNavigate prop from App.jsx
  const handleNavigate = useCallback((screen) => {
    onNavigate(screen)
  }, [onNavigate])

  // Filter action items
  const visibleActions = useMemo(() => {
    return (actionItems || []).filter(a => !dismissedActions.includes(a.id))
  }, [actionItems, dismissedActions])

  const criticalActions = useMemo(() => visibleActions.filter(a => a.urgency === 'overdue' || a.urgency === 'urgent'), [visibleActions])
  const infoActions = useMemo(() => visibleActions.filter(a => a.urgency === 'info' || a.urgency === 'fyi'), [visibleActions])

  const handleDismissAction = (item) => {
    const id = item.id
    setDismissedActions(prev => [...prev, id])
    dismiss(`action_${id}`)
    // Live rows: also clear the underlying DB notification
    if (liveData && item.notifId) markNotificationRead(item.notifId).catch(() => {})
  }

  const getActivityLabel = (lastActive) => {
    if (!lastActive) return 'Never'
    const diff = Date.now() - new Date(lastActive).getTime()
    const hours = Math.floor(diff / 3_600_000)
    if (hours < 1) return 'Active just now'
    if (hours < 24) return `Active ${hours}h ago`
    const days = Math.floor(hours / 24)
    if (days === 1) return 'Active yesterday'
    if (days === 2) return 'Active 2 days ago'
    if (days === 3) return `No activity for 3 days ⚠️`
    return `No activity for ${days}d ⚠️`
  }

  return (
    <div className="min-h-screen bg-cream pb-20 lg:pb-8">
      {/* ── Header ──────────────────────────────────────── */}
      <div className="sticky top-0 z-10 bg-cream/95 backdrop-blur-sm px-4 pt-4 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: TERRACOTTA }}>
              <span className="text-white font-bold text-base">क</span>
            </div>
            <div>
              <h1 className="font-bold text-ink text-base leading-tight">SiteSathi</h1>
              <p className="text-[10px] text-muted">Site Command Center</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <p className="text-xs font-medium text-ink">{state.userName}</p>
              <span className="inline-block px-1.5 py-0.5 rounded-full text-[10px] font-medium bg-purple-100 text-purple-700 capitalize">
                {state.userRole}
              </span>
            </div>
            <button
              onClick={() => handleNavigate('notifications')}
              className="relative p-2.5 rounded-xl bg-white border border-gray-100 shadow-sm active:scale-95 transition-transform"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-ink">
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </svg>
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] font-bold text-white flex items-center justify-center" style={{ backgroundColor: RED }}>
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-5 mt-1 lg:px-6 lg:grid lg:grid-cols-2 lg:gap-5 lg:space-y-0">
        {/* ── What Needs Your Attention ─────────────────── */}
        <section className="lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-base">🔔</span>
              <h2 className="text-sm font-bold text-ink">What Needs Your Attention</h2>
              <span className="inline-flex items-center justify-center w-5 h-5 rounded-full text-[10px] font-bold text-white" style={{ backgroundColor: criticalActions.length > 0 ? RED : GRAY }}>
                {visibleActions.length}
              </span>
            </div>
          </div>

          {visibleActions.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
              <div className="text-3xl mb-2">✅</div>
              <p className="text-sm font-medium text-ink">All caught up</p>
              <p className="text-xs text-muted mt-0.5">No pending actions right now</p>
            </div>
          ) : (
            <div className="space-y-2">
              {visibleActions.map(item => (
                <ActionItemCard
                  key={item.id}
                  item={item}
                  onTap={(url) => handleNavigate(url)}
                  onDismiss={handleDismissAction}
                />
              ))}
            </div>
          )}
        </section>

        {/* ── Live Site: realtime field events ─────────── */}
        <section className="lg:col-span-2">
          <LivePulse
            events={events}
            live={live}
            onOpenTarget={(target) => handleNavigate(target)}
            onSimulate={() => handleNavigate('field_sim')}
          />
        </section>

        {/* ── Site Cards ────────────────────────────────── */}
        <section>
          <h2 className="text-sm font-bold text-ink mb-3">Your Sites</h2>
          {liveData && cards === null ? (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
              <div className="w-6 h-6 mx-auto border-2 border-ink border-t-transparent rounded-full animate-spin mb-2"></div>
              <p className="text-xs text-muted">Loading your sites…</p>
            </div>
          ) : liveData && liveSites.length === 0 ? (
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 text-center">
              <div className="text-3xl mb-2">🏗️</div>
              <p className="text-sm font-medium text-ink">No sites yet</p>
              <p className="text-xs text-muted mt-0.5">Add a site to start tracking live activity</p>
              <button onClick={() => handleNavigate('sites')} className="mt-3 px-4 py-2 rounded-xl text-xs font-medium text-white" style={{ backgroundColor: TERRACOTTA }}>
                + Add site
              </button>
            </div>
          ) : (
          <div className="space-y-3 lg:grid lg:grid-cols-2 lg:gap-4 lg:space-y-0">
            {liveSites.map(site => (
              <SiteCard
                key={site.id}
                site={site}
                live={!!liveData}
                expanded={expandedSite === site.id}
                onToggle={() => setExpandedSite(expandedSite === site.id ? null : site.id)}
                onTap={() => handleNavigate('siteDetail')}
              />
            ))}
          </div>
          )}
        </section>

        {/* ── Budget Overview ───────────────────────────── */}
        <section className="lg:col-span-2">
          <BudgetOverview />
        </section>
      </div>

      {/* ── Bottom Navigation (phone/tablet — the desk uses the side nav) ── */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 shadow-lg z-20">
        <div className="max-w-lg mx-auto flex items-center justify-around px-2 py-1.5">
          <NavBtn icon={<HomeIcon />} label="Home" active={state.currentScreen === 'dashboard'} onClick={() => handleNavigate('dashboard')} />
          <NavBtn icon={<SitesIcon />} label="Sites" active={state.currentScreen === 'sites'} onClick={() => handleNavigate('sites')} />
          <QuickAddBtn onClick={() => handleNavigate('quickAdd')} />
          <NavBtn icon={<BellIcon />} label="Alerts" active={state.currentScreen === 'notifications'} onClick={() => handleNavigate('notifications')} badge={unreadCount} />
          <NavBtn icon={<ProfileIcon />} label="Profile" active={state.currentScreen === 'profile'} onClick={() => handleNavigate('profile')} />
        </div>
      </nav>
    </div>
  )
}

// ── Bottom Nav Buttons ──────────────────────────────────────

function NavBtn({ icon, label, active, onClick, badge }) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl transition-colors min-w-[56px] ${active ? 'text-ink' : 'text-muted hover:text-ink'}`}
    >
      <div className="relative">
        {icon}
        {badge > 0 && (
          <span className="absolute -top-1 -right-2 w-4 h-4 rounded-full text-[9px] font-bold text-white flex items-center justify-center" style={{ backgroundColor: RED }}>
            {badge}
          </span>
        )}
      </div>
      <span className="text-[10px] font-medium">{label}</span>
      {active && <div className="w-4 h-0.5 rounded-full" style={{ backgroundColor: TERRACOTTA }} />}
    </button>
  )
}

function QuickAddBtn({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-0.5 px-3 py-1"
    >
      <div className="w-10 h-10 rounded-full flex items-center justify-center shadow-md active:scale-90 transition-transform" style={{ backgroundColor: WHATSAPP_GREEN }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </div>
      <span className="text-[10px] font-medium text-muted">Add</span>
    </button>
  )
}

function HomeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
      <polyline points="9 22 9 12 15 12 15 22" />
    </svg>
  )
}

function SitesIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
    </svg>
  )
}

function BellIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
      <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
    </svg>
  )
}

function ProfileIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}
