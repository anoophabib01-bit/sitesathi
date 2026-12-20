import { useState } from 'react'

const WHATSAPP_GREEN = '#25D366'
const TERRACOTTA = '#C85A3E'

const ROLE_COLORS = {
  owner: 'bg-purple-100 text-purple-700',
  supervisor: 'bg-blue-100 text-blue-700',
  storekeeper: 'bg-green-100 text-green-700',
  contractor: 'bg-amber-100 text-amber-700',
  worker: 'bg-orange-100 text-orange-700',
}

const URGENCY_COLORS = {
  critical: 'text-red-600 bg-red-50 border-red-200',
  high: 'text-orange-600 bg-orange-50 border-orange-200',
  medium: 'text-amber-600 bg-amber-50 border-amber-200',
  low: 'text-green-600 bg-green-50 border-green-200',
}

function SectionHeader({ title, subtitle, onToggle, collapsed }) {
  return (
    <div className="flex items-center justify-between mb-3">
      <div>
        <h3 className="text-sm font-bold text-ink">{title}</h3>
        {subtitle && <p className="text-xs text-muted mt-0.5">{subtitle}</p>}
      </div>
      <button onClick={onToggle} className="w-7 h-7 rounded-full bg-cream flex items-center justify-center text-muted text-xs">
        {collapsed ? '▼' : '▲'}
      </button>
    </div>
  )
}

function CollapsibleSection({ title, subtitle, children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="mb-5">
      <SectionHeader title={title} subtitle={subtitle} onToggle={() => setOpen(!open)} collapsed={!open} />
      {open && children}
    </div>
  )
}

function ProgressRing({ percent, size = 56, strokeWidth = 5 }) {
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (Math.min(100, Math.max(0, percent)) / 100) * circumference
  const color = percent >= 80 ? '#22C55E' : percent >= 50 ? '#F59E0B' : '#EF4444'
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#E5E7EB" strokeWidth={strokeWidth} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={strokeWidth}
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" />
      </svg>
      <span className="absolute text-xs font-bold text-ink">{percent}%</span>
    </div>
  )
}

function Badge({ children, color = 'bg-terracotta/10 text-terracotta' }) {
  return <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${color}`}>{children}</span>
}

function ActionButton({ label, onClick, variant = 'primary', icon }) {
  const base = 'rounded-xl px-3 py-2 text-xs font-medium active:scale-95 transition-transform flex items-center gap-1.5'
  const styles = {
    primary: `${base} text-white` + (variant === 'primary' ? '' : ''),
    secondary: `${base} bg-cream text-ink border border-gray-200`,
    whatsapp: `${base} text-white`,
  }
  return (
    <button onClick={onClick} className={styles[variant]} style={variant === 'primary' ? { backgroundColor: TERRACOTTA } : variant === 'whatsapp' ? { backgroundColor: WHATSAPP_GREEN } : {}}>
      {icon && <span>{icon}</span>}
      {label}
    </button>
  )
}

// ═══════════════════════════════════════════════════════════
//  OWNER DASHBOARD
// ═══════════════════════════════════════════════════════════
function OwnerDashboard({ userName, siteName, onNavigate }) {
  const [showActions, setShowActions] = useState(true)

  const attentionItems = [
    { id: 1, text: '2 overdue invoices', detail: '₹12.5L pending from Lakeview Heights', urgency: 'critical', site: 'Tower B' },
    { id: 2, text: 'Labour over budget', detail: '₹50K over — check contractor billing', urgency: 'high', site: 'Tower B' },
    { id: 3, text: '3 pending approvals', detail: 'Material requests awaiting your sign-off', urgency: 'medium', site: 'Tower A' },
    { id: 4, text: 'Cement delivery today', detail: '200 bags OPC 53 — verify at gate', urgency: 'medium', site: 'Tower B' },
    { id: 5, text: 'BOQ variance alert', detail: 'Steel usage 12% above estimate', urgency: 'low', site: 'All sites' },
  ]

  const sites = [
    { id: 1, name: 'Lakeview Heights', location: 'Bannerghatta Road', progress: 62, workers: 36, budget: { spent: 42.5, total: 50 }, lastActive: '2 hours ago' },
    { id: 2, name: 'Green Park Residency', location: 'Whitefield', progress: 35, workers: 22, budget: { spent: 18.2, total: 45 }, lastActive: '5 hours ago' },
    { id: 3, name: 'Prestige Ozone', location: 'Jayanagar', progress: 78, workers: 48, budget: { spent: 62.0, total: 80 }, lastActive: '1 hour ago' },
  ]

  const weekSummary = {
    moneyIn: 1850000,
    moneyOut: 1420000,
    pendingApprovals: 3,
    deliveries: 5,
  }

  return (
    <div className="min-h-screen bg-cream pb-6">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-muted">Good morning 👋</p>
            <h1 className="text-xl font-bold text-ink">{userName}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${ROLE_COLORS.owner}`}>Owner</span>
              <span className="text-xs text-muted">{siteName}</span>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-lg relative">
              🔔
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">5</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5">
        {/* Offline indicator */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-xs text-amber-700 font-medium">You're offline — changes will sync when connected</span>
        </div>

        {/* What Needs Your Attention */}
        <CollapsibleSection title="What Needs Your Attention" subtitle={`${attentionItems.length} action items across all sites`} defaultOpen={true}>
          <div className="space-y-2.5">
            {attentionItems.map(item => (
              <div key={item.id} className={`bg-white rounded-2xl p-4 shadow-sm border-l-4 ${item.urgency === 'critical' ? 'border-red-400' : item.urgency === 'high' ? 'border-orange-400' : item.urgency === 'medium' ? 'border-amber-400' : 'border-green-400'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-semibold text-ink">{item.text}</p>
                      <Badge color={URGENCY_COLORS[item.urgency].split(' ').slice(0, 2).join(' ')}>{item.urgency}</Badge>
                    </div>
                    <p className="text-xs text-muted">{item.detail}</p>
                    <span className="text-xs text-muted mt-1 inline-block">{item.site}</span>
                  </div>
                  <ActionButton label="View" onClick={() => {}} variant="secondary" icon="→" />
                </div>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        {/* Your Sites at a Glance */}
        <CollapsibleSection title="Your Sites at a Glance" subtitle="Horizontal scroll for all sites" defaultOpen={true}>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-5 px-5" style={{ scrollbarWidth: 'none' }}>
            {sites.map(site => (
              <div key={site.id} className="bg-white rounded-2xl p-4 shadow-sm flex-shrink-0 w-64">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="text-sm font-semibold text-ink">{site.name}</p>
                    <p className="text-xs text-muted">{site.location}</p>
                  </div>
                  <ProgressRing percent={site.progress} size={48} strokeWidth={4} />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-1">
                    <span className="text-xs">👷</span>
                    <span className="text-xs text-muted">{site.workers} workers</span>
                  </div>
                  <span className="text-xs text-muted">{site.lastActive}</span>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-2">
                  <div className="h-full bg-terracotta rounded-full" style={{ width: `${site.progress}%` }} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted">Budget</span>
                  <span className="text-xs font-medium text-ink">₹{site.budget.spent}L / ₹{site.budget.total}L</span>
                </div>
                <button onClick={() => onNavigate('site_detail')} className="w-full mt-2.5 py-2 rounded-xl text-xs font-medium bg-cream text-ink border border-gray-200">
                  View Site
                </button>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        {/* This Week */}
        <CollapsibleSection title="This Week" subtitle="Financial snapshot" defaultOpen={true}>
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-muted mb-1">💰 Money In</p>
                <p className="text-xl font-bold" style={{ color: '#22C55E' }}>₹{(weekSummary.moneyIn / 100000).toFixed(1)}L</p>
                <p className="text-xs text-muted">From invoices</p>
              </div>
              <div>
                <p className="text-xs text-muted mb-1">💸 Money Out</p>
                <p className="text-xl font-bold text-red-600">₹{(weekSummary.moneyOut / 100000).toFixed(1)}L</p>
                <p className="text-xs text-muted">Materials + Labour</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-amber-50 rounded-xl p-3 text-center">
                <p className="text-lg font-bold text-amber-700">{weekSummary.pendingApprovals}</p>
                <p className="text-xs text-muted">Pending approvals</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-3 text-center">
                <p className="text-lg font-bold text-blue-700">{weekSummary.deliveries}</p>
                <p className="text-xs text-muted">Deliveries expected</p>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-muted">Net this week</span>
              <span className="text-sm font-bold" style={{ color: '#22C55E' }}>+₹{((weekSummary.moneyIn - weekSummary.moneyOut) / 100000).toFixed(1)}L</span>
            </div>
          </div>
        </CollapsibleSection>

        {/* Quick Actions */}
        <CollapsibleSection title="Quick Actions" subtitle="Role-specific shortcuts" defaultOpen={true}>
          <div className="grid grid-cols-2 gap-2.5">
            <ActionButton label="Approve Requests" onClick={() => onNavigate('materials')} variant="whatsapp" icon="✓" />
            <ActionButton label="Budget Status" onClick={() => onNavigate('budget_alerts')} variant="primary" icon="💰" />
            <ActionButton label="Review Bills" onClick={() => onNavigate('bills')} variant="secondary" icon="🧾" />
            <ActionButton label="Send Reminders" onClick={() => onNavigate('escalation')} variant="secondary" icon="⏰" />
          </div>
        </CollapsibleSection>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  SUPERVISOR DASHBOARD
// ═══════════════════════════════════════════════════════════
function SupervisorDashboard({ userName, siteName, onNavigate }) {
  const [showActions, setShowActions] = useState(true)

  const todayTasks = [
    { id: 1, text: 'Log attendance', detail: '36 workers — 12 masons, 20 helpers, 4 carpenters', icon: '📋', status: 'pending', action: 'attendance' },
    { id: 2, text: 'Send daily report', detail: '5th floor slab progress + photo update', icon: '📷', status: 'pending', action: 'reports' },
    { id: 3, text: 'Material request', detail: 'TMT 12mm steel — 15 tonnes for 5th floor', icon: '🧱', status: 'pending', action: 'materials' },
    { id: 4, text: 'Upcoming delivery', detail: 'OPC 53 Cement — 200 bags expected 3 PM', icon: '🚚', status: 'upcoming', action: 'delivery' },
  ]

  const recentActivity = [
    { id: 1, text: 'Attendance logged', detail: '34 workers marked present', time: '7:15 AM', icon: '✅' },
    { id: 2, text: 'Delivery received', detail: '50 bags cement + 2 tonnes sand', time: 'Yesterday 4:30 PM', icon: '🚚' },
    { id: 3, text: 'Report submitted', detail: '4th floor column work — 80% done', time: 'Yesterday 6:00 PM', icon: '📷' },
    { id: 4, text: 'Material request approved', detail: 'TMT 16mm — 10 tonnes approved by Suresh', time: 'Yesterday 10:00 AM', icon: '🧱' },
    { id: 5, text: 'Safety check passed', detail: '5th floor — no issues found', time: 'Mon 11:00 AM', icon: '🦺' },
  ]

  const siteStats = {
    workersToday: 36,
    lowStock: ['OPC 53 Cement (23 bags)', 'TMT 12mm Steel (0.5 tonnes)', 'River Sand (2 cum)'],
    progressWeek: 8,
  }

  return (
    <div className="min-h-screen bg-cream pb-6">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-ink">{userName}</h1>
            <p className="text-xs text-muted mt-0.5">{siteName} · Supervisor</p>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium mt-1 inline-block ${ROLE_COLORS.supervisor}`}>Supervisor</span>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-lg relative">
              🔔
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">2</span>
            </button>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5">
        {/* Offline indicator */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-xs text-amber-700 font-medium">Offline — data syncs when you reconnect</span>
        </div>

        {/* Today's Tasks */}
        <CollapsibleSection title="Today's Tasks" subtitle="4 tasks for today" defaultOpen={true}>
          <div className="space-y-2.5">
            {todayTasks.map(task => (
              <div key={task.id} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cream flex items-center justify-center text-lg flex-shrink-0">{task.icon}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-ink">{task.text}</p>
                  <p className="text-xs text-muted mt-0.5 truncate">{task.detail}</p>
                </div>
                <ActionButton label={task.status === 'upcoming' ? 'Watch' : 'Go'} onClick={() => onNavigate(task.action)} variant="secondary" />
              </div>
            ))}
          </div>
        </CollapsibleSection>

        {/* Site Status */}
        <CollapsibleSection title="Site Status" subtitle="Live snapshot" defaultOpen={true}>
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-2xl">👷</span>
                <div>
                  <p className="text-sm font-semibold text-ink">Workers on site today</p>
                  <p className="text-2xl font-bold text-ink">{siteStats.workersToday}</p>
                </div>
              </div>
              <span className="text-xs text-muted">Target: 40</span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-green-500 rounded-full" style={{ width: '90%' }} />
            </div>

            <div className="border-t border-gray-100 pt-4">
              <p className="text-xs font-medium text-muted mb-2">Low Stock Alerts</p>
              {siteStats.lowStock.map((item, i) => (
                <div key={i} className="flex items-center gap-2 py-1.5">
                  <span className="text-xs">⚠️</span>
                  <span className="text-xs text-ink">{item}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-4">
              <p className="text-xs font-medium text-muted mb-1">Progress This Week</p>
              <div className="flex items-center gap-3">
                <span className="text-2xl font-bold text-ink">+{siteStats.progressWeek}%</span>
                <div className="flex-1 h-2 bg-cream-dark rounded-full overflow-hidden">
                  <div className="h-full bg-terracotta rounded-full" style={{ width: `${siteStats.progressWeek * 5}%` }} />
                </div>
              </div>
            </div>
          </div>
        </CollapsibleSection>

        {/* Recent Activity */}
        <CollapsibleSection title="Recent Activity" subtitle="Last 5 events" defaultOpen={true}>
          <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
            {recentActivity.map(act => (
              <div key={act.id} className="flex items-start gap-3 py-2 border-b border-gray-50 last:border-0">
                <span className="text-lg flex-shrink-0">{act.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-ink font-medium">{act.text}</p>
                  <p className="text-xs text-muted truncate">{act.detail}</p>
                </div>
                <span className="text-xs text-muted flex-shrink-0">{act.time}</span>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        {/* Quick Actions */}
        <CollapsibleSection title="Quick Actions" subtitle="Most used" defaultOpen={true}>
          <div className="grid grid-cols-2 gap-2.5">
            <ActionButton label="Log Attendance" onClick={() => onNavigate('attendance')} variant="primary" icon="📋" />
            <ActionButton label="Send Report" onClick={() => onNavigate('reports')} variant="primary" icon="📷" />
            <ActionButton label="Request Material" onClick={() => onNavigate('materials')} variant="secondary" icon="🧱" />
            <ActionButton label="Check Stock" onClick={() => onNavigate('stock')} variant="secondary" icon="📦" />
          </div>
        </CollapsibleSection>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  STOREKEEPER DASHBOARD
// ═══════════════════════════════════════════════════════════
function StorekeeperDashboard({ userName, siteName, onNavigate }) {
  const deliveries = [
    { id: 1, vendor: 'UltraTech Cement', vehicle: 'KA-04-HE-1234', material: 'OPC 53 Cement', qty: '200 bags', eta: '3:00 PM today', status: 'expected' },
    { id: 2, vendor: 'TMT Steel Traders', vehicle: 'KA-03-MN-5678', material: 'TMT 12mm Steel', qty: '15 tonnes', eta: 'Tomorrow 10 AM', status: 'expected' },
    { id: 3, vendor: 'Lakshmi Sand Supply', vehicle: 'KA-05-PQ-9012', material: 'River Sand', qty: '10 cum', eta: 'Today 5 PM', status: 'expected' },
  ]

  const lowStock = [
    { id: 1, material: 'OPC 53 Cement', current: 23, min: 50, unit: 'bags' },
    { id: 2, material: 'TMT 12mm Steel', current: 0.5, min: 3, unit: 'tonnes' },
    { id: 3, material: 'River Sand', current: 2, min: 10, unit: 'cum' },
    { id: 4, material: '6mm Aggregate', current: 1.5, min: 5, unit: 'tonnes' },
    { id: 5, material: 'Waterproofing Chemical', current: 8, min: 20, unit: 'litres' },
  ]

  const pendingRequests = [
    { id: 1, material: 'TMT 16mm Steel', qty: '10 tonnes', requestedBy: 'Ravi Kumar', priority: 'urgent', status: 'approved', wo: 'WO-2025-0042' },
    { id: 2, material: 'Binding Wire', qty: '5 kg', requestedBy: 'Site Engineer', priority: 'normal', status: 'approved', wo: 'WO-2025-0041' },
    { id: 3, material: 'M-Seal', qty: '50 pcs', requestedBy: 'Plumber', priority: 'low', status: 'pending', wo: null },
  ]

  return (
    <div className="min-h-screen bg-cream pb-6">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-ink">{userName}</h1>
            <p className="text-xs text-muted mt-0.5">{siteName} · Storekeeper</p>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium mt-1 inline-block ${ROLE_COLORS.storekeeper}`}>Storekeeper</span>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-lg">
              🔔
            </button>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5">
        {/* Offline indicator */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-xs text-amber-700 font-medium">Offline — delivery logs will sync later</span>
        </div>

        {/* Today's Deliveries */}
        <CollapsibleSection title="Today's Deliveries" subtitle={`${deliveries.length} expected`} defaultOpen={true}>
          <div className="space-y-2.5">
            {deliveries.map(del => (
              <div key={del.id} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-ink">{del.material}</p>
                      <span className="text-xs px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 font-medium">{del.qty}</span>
                    </div>
                    <p className="text-xs text-muted mt-1">{del.vendor} · {del.vehicle}</p>
                    <p className="text-xs text-muted">ETA: {del.eta}</p>
                  </div>
                </div>
                <button onClick={() => onNavigate('delivery')} className="w-full py-2.5 rounded-xl text-xs font-medium text-white" style={{ backgroundColor: WHATSAPP_GREEN }}>
                  + Log Delivery
                </button>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        {/* Stock Status */}
        <CollapsibleSection title="Stock Status" subtitle="Low stock alerts" defaultOpen={true}>
          <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
            {lowStock.map((item, i) => (
              <div key={item.id} className={`flex items-center justify-between py-2.5 ${i < lowStock.length - 1 ? 'border-b border-gray-50' : ''}`}>
                <div className="flex items-center gap-2">
                  <span className="text-red-500 text-sm">⚠️</span>
                  <div>
                    <p className="text-sm text-ink font-medium">{item.material}</p>
                    <p className="text-xs text-muted">Min: {item.min} {item.unit}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-red-600">{item.current}</p>
                  <p className="text-xs text-muted">{item.unit}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-xs font-medium text-muted mb-2">Recently Received</p>
            <div className="flex items-center gap-3 py-2 border-b border-gray-50">
              <span className="text-lg">📦</span>
              <div>
                <p className="text-sm text-ink">Bricks (Country)</p>
                <p className="text-xs text-muted">500 pcs · received today</p>
              </div>
            </div>
            <div className="flex items-center gap-3 py-2">
              <span className="text-lg">📦</span>
              <div>
                <p className="text-sm text-ink">Binding Wire</p>
                <p className="text-xs text-muted">10 kg · received yesterday</p>
              </div>
            </div>
          </div>
        </CollapsibleSection>

        {/* Pending Material Requests */}
        <CollapsibleSection title="Pending Material Requests" subtitle={`${pendingRequests.length} requests`} defaultOpen={true}>
          <div className="space-y-2.5">
            {pendingRequests.map(req => (
              <div key={req.id} className={`bg-white rounded-2xl p-4 shadow-sm border-l-4 ${req.priority === 'urgent' ? 'border-red-400' : req.status === 'approved' ? 'border-green-400' : 'border-amber-400'}`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-ink">{req.material}</p>
                      <Badge color={req.priority === 'urgent' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}>
                        {req.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted mt-1">{req.qty} · {req.requestedBy}</p>
                    {req.wo && <p className="text-xs text-muted">WO: {req.wo}</p>}
                  </div>
                  {req.status === 'approved' ? (
                    <ActionButton label="Dispatch" onClick={() => {}} variant="primary" icon="📤" />
                  ) : (
                    <span className="text-xs text-muted py-2">Pending approval</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        {/* Quick Actions */}
        <CollapsibleSection title="Quick Actions" subtitle="Storekeeper shortcuts" defaultOpen={true}>
          <div className="grid grid-cols-2 gap-2.5">
            <ActionButton label="Log Delivery" onClick={() => onNavigate('delivery')} variant="whatsapp" icon="🚚" />
            <ActionButton label="Check Stock" onClick={() => onNavigate('stock')} variant="primary" icon="📦" />
            <ActionButton label="View Requests" onClick={() => onNavigate('materials')} variant="secondary" icon="📋" />
            <ActionButton label="Report Shortage" onClick={() => {}} variant="secondary" icon="⚠️" />
          </div>
        </CollapsibleSection>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  CONTRACTOR DASHBOARD
// ═══════════════════════════════════════════════════════════
function ContractorDashboard({ userName, siteName, onNavigate }) {
  const workOrders = [
    { id: 1, ref: 'WO-2025-0042', title: '5th Floor RCC Work', site: 'Lakeview Heights · Tower B', progress: 65, boq: 'BOQ-2025-008', deadline: '20 Dec 2026' },
    { id: 2, ref: 'WO-2025-0041', title: '4th Floor Column & Beam', site: 'Lakeview Heights · Tower B', progress: 40, boq: 'BOQ-2025-007', deadline: '05 Jan 2027' },
  ]

  const bills = [
    { id: 1, ref: 'RA-2025-012', period: '1–15 Dec 2026', amount: 485000, status: 'submitted', paid: 0, wo: 'WO-2025-0042' },
    { id: 2, ref: 'RA-2025-011', period: '16–30 Nov 2026', amount: 320000, status: 'approved', paid: 320000, wo: 'WO-2025-0042' },
  ]

  const payments = [
    { id: 1, date: '5 Dec 2026', amount: 285000, bill: 'RA-2025-010', method: 'UPI' },
    { id: 2, date: '20 Nov 2026', amount: 150000, bill: 'RA-2025-009', method: 'Bank Transfer' },
    { id: 3, date: '5 Nov 2026', amount: 200000, bill: 'RA-2025-008', method: 'Cheque' },
  ]

  const totalPending = bills.reduce((s, b) => s + (b.amount - b.paid), 0)
  const totalReceived = payments.reduce((s, p) => s + p.amount, 0)

  return (
    <div className="min-h-screen bg-cream pb-6">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-ink">{userName}</h1>
            <p className="text-xs text-muted mt-0.5">{siteName}</p>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium mt-1 inline-block ${ROLE_COLORS.contractor}`}>Contractor</span>
          </div>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-lg">
              🔔
            </button>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5">
        {/* Offline indicator */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-xs text-amber-700 font-medium">Offline — measurements saved locally</span>
        </div>

        {/* My Work Orders */}
        <CollapsibleSection title="My Work Orders" subtitle={`${workOrders.length} active`} defaultOpen={true}>
          <div className="space-y-3">
            {workOrders.map(wo => (
              <div key={wo.id} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-ink">{wo.title}</p>
                    <p className="text-xs text-muted mt-0.5">{wo.site}</p>
                    <div className="flex items-center gap-2 mt-1.5">
                      <span className="text-xs bg-cream px-2 py-0.5 rounded-full text-muted">{wo.ref}</span>
                      <span className="text-xs bg-cream px-2 py-0.5 rounded-full text-muted">{wo.boq}</span>
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0 ml-3">
                    <p className="text-sm font-bold text-ink">{wo.progress}%</p>
                    <p className="text-xs text-muted">complete</p>
                  </div>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-3">
                  <div className="h-full bg-terracotta rounded-full transition-all" style={{ width: `${wo.progress}%` }} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted">Deadline: {wo.deadline}</span>
                  <ActionButton label="Submit Measurement" onClick={() => onNavigate('measurement_book')} variant="primary" icon="📏" />
                </div>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        {/* My Bills */}
        <CollapsibleSection title="My Bills" subtitle="RA bills & payment status" defaultOpen={true}>
          <div className="space-y-2.5">
            {bills.map(bill => (
              <div key={bill.id} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-ink">{bill.ref}</p>
                      <Badge color={bill.status === 'submitted' ? 'bg-amber-100 text-amber-700' : 'bg-green-100 text-green-700'}>
                        {bill.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted mt-1">{bill.period}</p>
                    <p className="text-xs text-muted">{bill.wo}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-bold text-ink">₹{(bill.amount / 100000).toFixed(1)}L</p>
                    {bill.paid > 0 && (
                      <p className="text-xs text-green-600">Paid ₹{(bill.paid / 100000).toFixed(1)}L</p>
                    )}
                    {bill.amount - bill.paid > 0 && (
                      <p className="text-xs text-amber-600">Pending ₹{((bill.amount - bill.paid) / 100000).toFixed(1)}L</p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        {/* My Payments */}
        <CollapsibleSection title="My Payments" subtitle={`${payments.length} recent payments`} defaultOpen={true}>
          <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
            {payments.map(pm => (
              <div key={pm.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm text-ink font-medium">₹{pm.amount.toLocaleString()}</p>
                  <p className="text-xs text-muted">{pm.bill} · {pm.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-green-600">Received</p>
                  <p className="text-xs text-muted">{pm.method}</p>
                </div>
              </div>
            ))}
            <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
              <span className="text-sm font-bold text-ink">Total Received</span>
              <span className="text-base font-bold" style={{ color: '#22C55E' }}>₹{(totalReceived / 100000).toFixed(1)}L</span>
            </div>
            {totalPending > 0 && (
              <div className="bg-amber-50 rounded-xl p-3 flex items-center justify-between">
                <span className="text-sm font-medium text-amber-700">Pending Balance</span>
                <span className="text-sm font-bold text-amber-700">₹{(totalPending / 100000).toFixed(1)}L</span>
              </div>
            )}
          </div>
        </CollapsibleSection>

        {/* Quick Actions */}
        <CollapsibleSection title="Quick Actions" subtitle="Contractor shortcuts" defaultOpen={true}>
          <div className="grid grid-cols-2 gap-2.5">
            <ActionButton label="Submit Measurement" onClick={() => onNavigate('measurement_book')} variant="primary" icon="📏" />
            <ActionButton label="Check Payment" onClick={() => onNavigate('bills')} variant="secondary" icon="💳" />
            <ActionButton label="View WO Details" onClick={() => onNavigate('work_orders')} variant="secondary" icon="📋" />
          </div>
        </CollapsibleSection>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  WORKER DASHBOARD (SIMPLE)
// ═══════════════════════════════════════════════════════════
function WorkerDashboard({ userName, siteName, onNavigate }) {
  const workerData = {
    daysWorked: 14,
    totalDays: 20,
    totalEarnings: 14400,
    paid: 9800,
    pending: 4600,
    recentPayments: [
      { id: 1, date: '15 Dec 2026', amount: 3500, days: '7 days', type: 'Mason' },
      { id: 2, date: '8 Dec 2026', amount: 3200, days: '7 days', type: 'Mason' },
      { id: 3, date: '1 Dec 2026', amount: 3100, days: '7 days', type: 'Mason' },
    ],
  }

  const attendancePct = Math.round((workerData.daysWorked / workerData.totalDays) * 100)

  return (
    <div className="min-h-screen bg-cream pb-6">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-ink">{userName}</h1>
            <p className="text-xs text-muted mt-0.5">{siteName} · Mason</p>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium mt-1 inline-block ${ROLE_COLORS.worker}`}>Worker</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-terracotta flex items-center justify-center text-white font-bold text-sm">
            {userName.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
        </div>
      </div>

      <div className="px-5 pt-5">
        {/* Offline indicator */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 mb-4 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          <span className="text-xs text-amber-700 font-medium">Offline — balance shown is last synced</span>
        </div>

        {/* This Week — SIMPLE */}
        <CollapsibleSection title="This Week" subtitle={`${workerData.daysWorked} of ${workerData.totalDays} days`} defaultOpen={true}>
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
            {/* Days worked */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-muted mb-1">Days Worked</p>
                <p className="text-3xl font-bold text-ink">{workerData.daysWorked}<span className="text-base text-muted font-normal">/{workerData.totalDays}</span></p>
              </div>
              <ProgressRing percent={attendancePct} size={64} strokeWidth={6} />
            </div>

            {/* Earnings breakdown */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-cream rounded-xl p-3 text-center">
                <p className="text-xs text-muted mb-1">Total</p>
                <p className="text-sm font-bold text-ink">₹{workerData.totalEarnings.toLocaleString()}</p>
              </div>
              <div className="bg-green-50 rounded-xl p-3 text-center">
                <p className="text-xs text-muted mb-1">Paid</p>
                <p className="text-sm font-bold text-green-700">₹{workerData.paid.toLocaleString()}</p>
              </div>
              <div className="bg-amber-50 rounded-xl p-3 text-center">
                <p className="text-xs text-muted mb-1">Pending</p>
                <p className="text-base font-bold text-amber-700">₹{workerData.pending.toLocaleString()}</p>
              </div>
            </div>

            {/* Pending balance highlight */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-2 border-amber-200 rounded-2xl p-4 text-center">
              <p className="text-xs text-amber-600 font-medium mb-1">Pending Balance</p>
              <p className="text-3xl font-bold text-amber-700">₹{workerData.pending.toLocaleString()}</p>
              <p className="text-xs text-amber-600 mt-1">Will be paid within 2-3 working days</p>
            </div>

            {/* Request Advance button */}
            <button onClick={() => onNavigate('request_advance')} className="w-full py-3.5 rounded-2xl text-white text-sm font-semibold active:scale-95 transition-transform" style={{ backgroundColor: WHATSAPP_GREEN }}>
              💬 Request Advance via WhatsApp
            </button>
          </div>
        </CollapsibleSection>

        {/* Recent Payments */}
        <CollapsibleSection title="Recent Payments" subtitle="Last 3 payments" defaultOpen={true}>
          <div className="bg-white rounded-2xl p-4 shadow-sm space-y-3">
            {workerData.recentPayments.map(pm => (
              <div key={pm.id} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                    <span className="text-green-700 text-lg">✓</span>
                  </div>
                  <div>
                    <p className="text-sm text-ink font-medium">₹{pm.amount.toLocaleString()}</p>
                    <p className="text-xs text-muted">{pm.days} · {pm.type} · {pm.date}</p>
                  </div>
                </div>
                <span className="text-xs text-green-600 font-medium">Paid</span>
              </div>
            ))}
          </div>
        </CollapsibleSection>

        {/* WhatsApp Commands */}
        <CollapsibleSection title="WhatsApp Commands" subtitle="Text these to check your payments" defaultOpen={true}>
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-3">
            <div className="flex items-center gap-3 py-2.5 border-b border-gray-50">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ backgroundColor: WHATSAPP_GREEN }}>
                <span className="text-white text-xs font-bold">BAL</span>
              </div>
              <div>
                <p className="text-sm text-ink font-medium">Text BALANCE</p>
                <p className="text-xs text-muted">Check your payment balance</p>
              </div>
            </div>
            <div className="flex items-center gap-3 py-2.5 border-b border-gray-50">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ backgroundColor: WHATSAPP_GREEN }}>
                <span className="text-white text-xs font-bold">ATT</span>
              </div>
              <div>
                <p className="text-sm text-ink font-medium">Text ATTENDANCE</p>
                <p className="text-xs text-muted">See your weekly attendance</p>
              </div>
            </div>
            <div className="flex items-center gap-3 py-2.5">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ backgroundColor: WHATSAPP_GREEN }}>
                <span className="text-white text-xs font-bold">ADV</span>
              </div>
              <div>
                <p className="text-sm text-ink font-medium">Text ADVANCE</p>
                <p className="text-xs text-muted">Request an advance payment</p>
              </div>
            </div>
          </div>
          <p className="text-xs text-muted mt-3 text-center">
            💡 Ask your supervisor to show you this screen when you ask "kitka paisa bacha hai"
          </p>
        </CollapsibleSection>

        {/* Quick Actions */}
        <CollapsibleSection title="Quick Actions" subtitle="" defaultOpen={true}>
          <div className="grid grid-cols-2 gap-2.5">
            <ActionButton label="Request Advance" onClick={() => onNavigate('request_advance')} variant="whatsapp" icon="💬" />
            <ActionButton label="Check Balance" onClick={() => {}} variant="secondary" icon="💰" />
          </div>
        </CollapsibleSection>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  MAIN EXPORT
// ═══════════════════════════════════════════════════════════
export default function RoleDashboard({ role, userName, siteName, onNavigate }) {
  const [lastUpdated, setLastUpdated] = useState(new Date())

  const handleRefresh = () => {
    setLastUpdated(new Date())
  }

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  }

  const roleGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 17) return 'Good afternoon'
    return 'Good evening'
  }

  // Route to the correct dashboard
  switch (role) {
    case 'owner':
      return <OwnerDashboard userName={userName} siteName={siteName} onNavigate={onNavigate} />
    case 'supervisor':
      return <SupervisorDashboard userName={userName} siteName={siteName} onNavigate={onNavigate} />
    case 'storekeeper':
      return <StorekeeperDashboard userName={userName} siteName={siteName} onNavigate={onNavigate} />
    case 'contractor':
      return <ContractorDashboard userName={userName} siteName={siteName} onNavigate={onNavigate} />
    case 'worker':
      return <WorkerDashboard userName={userName} siteName={siteName} onNavigate={onNavigate} />
    default:
      return <OwnerDashboard userName={userName} siteName={siteName} onNavigate={onNavigate} />
  }
}
