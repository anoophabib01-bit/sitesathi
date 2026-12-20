import { useState, useMemo } from 'react'
import { useSiteStore } from '../lib/siteStore'

const TERRACOTTA = '#C85A3E'
const WHATSAPP_GREEN = '#25D366'
const GREEN = '#10B981'
const RED = '#EF4444'
const AMBER = '#F59E0B'

const SITE_NAME = 'Krishna House — 30×40'
const CURRENT_WEEK = 3
const TOTAL_WEEKS = 14
const REPORT_PERIOD = 'Dec 15 to Dec 21, 2026'
const PROJECT_BUDGET = 13_00_000
const WEEK_BUDGET = 65_000

const WORK_ITEMS = [
  {
    label: 'Brickwork',
    icon: '🧱',
    done: 280,
    total: 480,
    unit: 'sqm',
    thisWeek: '+80 sqm',
    status: 'on-track',
  },
  {
    label: 'RCC Footing',
    icon: '🏗️',
    done: 14,
    total: 18,
    unit: 'cum',
    thisWeek: '+4 cum',
    status: 'on-track',
  },
  {
    label: 'Electrical Conduit',
    icon: '⚡',
    done: 30,
    total: 65,
    unit: 'points',
    thisWeek: 'Started this week',
    status: 'slight-delay',
  },
  {
    label: 'GF+1 Column Shuttering',
    icon: '🪵',
    done: 6,
    total: 12,
    unit: 'cols',
    thisWeek: '+6 cols',
    status: 'on-track',
  },
]

const BEHIND_SCHEDULE = [
  {
    item: 'Brickwork',
    issue: '2 masons absent on Dec 18 — progress dropped',
    action: 'Need 2 more masons to catch up to Week 4 target (380 sqm)',
    severity: 'amber',
  },
  {
    item: 'Electrical Conduit',
    issue: 'Contractor (Arjun Electricals) delayed — work order not yet mobilised',
    action: 'Follow up with Arjun Electricals. Target mobilisation by Dec 22.',
    severity: 'amber',
  },
]

const MATERIALS_DELIVERED = [
  { name: 'OPC 53 Cement', qty: '100 bags', date: 'Dec 19', received: 100, vehicle: 'KA 01 AB 1234' },
  { name: 'Red Bricks', qty: '5,000 nos', date: 'Dec 18', received: 5000, vehicle: 'KA 03 CD 5678' },
  { name: 'TMT Fe500 Steel', qty: '450 kg', date: 'Dec 17', received: 450, vehicle: 'KA 05 EF 9012' },
]

const MATERIALS_CONSUMED = [
  { name: 'OPC 53 Cement', consumed: 120, unit: 'bags' },
  { name: 'TMT Fe500 Steel', consumed: 450, unit: 'kg' },
  { name: 'Red Bricks', consumed: 8500, unit: 'nos' },
  { name: 'River Sand', consumed: 30, unit: 'cft' },
]

const SHORTAGES = [
  { name: 'PVC Pipe 4"', needed: 200, available: 80, unit: 'm', status: 'critical' },
  { name: '6mm Aggregate', needed: 60, available: 45, unit: 'cft', status: 'low' },
]

const WEEKLY_WORKERS = [
  { name: 'Ganesh', role: 'Mason', days: 6, wage: 700, status: 'paid' },
  { name: 'Ravi', role: 'Mason', days: 5, wage: 700, status: 'paid' },
  { name: 'Prakash', role: 'Mason', days: 4, wage: 650, status: 'pending' },
  { name: 'Babu', role: 'Helper', days: 6, wage: 400, status: 'partial' },
  { name: 'Kumar', role: 'Helper', days: 5, wage: 400, status: 'pending' },
  { name: 'Vijay', role: 'Bar Bender', days: 6, wage: 550, status: 'paid' },
]

const WEEKLY_EXPENSES = {
  materials: { amount: 48500, items: 'Cement 120 bags, Steel 450kg, Bricks 8,500 nos' },
  labour: { amount: 15650, items: '6 workers, 32 man-days @ avg ₹488/day' },
  subcontract: { amount: 6000, items: 'Arjun Electricals — advance for electrical rough-in' },
  equipment: { amount: 0, items: 'No rental this week' },
  overheads: { amount: 6050, items: 'Transport, site refreshments, miscellaneous' },
}

const NEXT_WEEK_PLAN = [
  { task: 'Complete GF brickwork (target 380/480 sqm)', priority: 'high' },
  { task: 'Start GF+1 column RCC casting', priority: 'high' },
  { task: 'Mobilise electrical contractor (Arjun Electricals)', priority: 'medium' },
  { task: 'Order PVC pipes & electrical materials', priority: 'medium' },
  { task: 'Begin internal plaster prep for GF walls', priority: 'low' },
]

const MATERIALS_NEEDED = [
  { name: 'OPC 53 Cement', qty: '80 bags', urgency: 'High' },
  { name: 'TMT Fe500 Steel 12mm', qty: '300 kg', urgency: 'Medium' },
  { name: 'Red Bricks', qty: '10,000 nos', urgency: 'High' },
  { name: 'River Sand', qty: '15 cft', urgency: 'Low' },
]

function ProgressBar({ done, total, color, height = 'h-2' }) {
  const pct = total > 0 ? Math.round((done / total) * 100) : 0
  const bgColor = color || (pct >= 80 ? GREEN : pct >= 50 ? AMBER : RED)
  return (
    <div className="flex items-center gap-2">
      <div className={`flex-1 ${height} bg-cream-dark rounded-full overflow-hidden`}>
        <div
          className={`${height} rounded-full transition-all duration-500`}
          style={{ width: `${Math.min(pct, 100)}%`, backgroundColor: bgColor }}
        />
      </div>
      <span className="text-xs font-semibold text-muted w-10 text-right">{pct}%</span>
    </div>
  )
}

function StatusBadge({ status }) {
  const config = {
    'on-track': { bg: 'bg-emerald-50 text-emerald-700', label: '✅ On Track' },
    'slight-delay': { bg: 'bg-amber-50 text-amber-700', label: '⚠️ Slight Delay' },
    'behind': { bg: 'bg-red-50 text-red-700', label: '🔴 Behind' },
    'critical': { bg: 'bg-red-50 text-red-700', label: '🔴 Critical' },
    'low': { bg: 'bg-amber-50 text-amber-700', label: '⚠️ Low' },
    'high': { bg: 'bg-red-50 text-red-700', label: 'High' },
    'medium': { bg: 'bg-amber-50 text-amber-700', label: 'Medium' },
  }
  const c = config[status] || config['on-track']
  return (
    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full ${c.bg}`}>{c.label}</span>
  )
}

function SectionHeader({ icon, title, color = TERRACOTTA }) {
  return (
    <div className="flex items-center gap-2 mb-3">
      <span className="text-lg">{icon}</span>
      <h3 className="text-sm font-bold uppercase tracking-wider" style={{ color }}>{title}</h3>
      <div className="flex-1 h-px bg-gray-200 ml-2" />
    </div>
  )
}

function Section({ icon, title, color, children }) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
      <SectionHeader icon={icon} title={title} color={color} />
      {children}
    </div>
  )
}

export default function WeeklyReporter() {
  const [approval, setApproval] = useState(null)
  const [showWhatsApp, setShowWhatsApp] = useState(false)

  const weekExpense = useMemo(
    () =>
      Object.values(WEEKLY_EXPENSES).reduce((sum, e) => sum + e.amount, 0),
    []
  )
  const variance = weekExpense - WEEK_BUDGET
  const variancePct = Math.round((variance / WEEK_BUDGET) * 100)

  const totalManDays = WEEKLY_WORKERS.reduce((s, w) => s + w.days, 0)
  const totalWages = WEEKLY_WORKERS.reduce((s, w) => s + w.days * w.wage, 0)
  const paidWages = WEEKLY_WORKERS
    .filter(w => w.status === 'paid')
    .reduce((s, w) => s + w.days * w.wage, 0)
  const pendingWages = WEEKLY_WORKERS
    .filter(w => w.status === 'pending')
    .reduce((s, w) => s + w.days * w.wage, 0)

  const handleApproval = (type) => {
    setApproval(type)
    setTimeout(() => setApproval(null), 3000)
  }

  const buildWhatsAppMessage = () => {
    return `📋 WEEKLY REPORT — ${SITE_NAME} (Week ${CURRENT_WEEK})
━━━━━━━━━━━━━━━━━━━
✅ Work done:
• GF brickwork: 280/480 sqm (58%) — +80 sqm this week
• RCC footing: 14/18 cum (78%) — +4 cum this week
• GF+1 column shuttering: 6/12 cols (50%) — started this week
• Electrical conduit: 30/65 points (46%) — started this week

⚠️ Behind schedule:
• Brickwork needs 2 more masons (2 absent on Dec 18)
• Electrical contractor (Arjun Electricals) not yet mobilised — follow up needed

💰 Week expense: ₹${weekExpense.toLocaleString('en-IN')} | Budget: ₹${WEEK_BUDGET.toLocaleString('en-IN')} | ${variance >= 0 ? '+' : ''}${variancePct}%
📦 Materials: Cement 120 bags, Steel 450kg, Bricks 8,500 nos, Sand 30 cft
⚠️ Shortages: PVC Pipe (80/200 m), 6mm Aggregate (45/60 cft)

👷 Workers: 6 workers, ${totalManDays} man-days | Wages paid: ₹${paidWages.toLocaleString('en-IN')} | Pending: ₹${pendingWages.toLocaleString('en-IN')}

📅 Next week: Complete brickwork (380 sqm), start GF+1 column RCC, mobilise electrical, order PVC pipes

👍 Approved by owner — proceed as planned`
  }

  const handleSendWhatsApp = () => {
    const msg = encodeURIComponent(buildWhatsAppMessage())
    window.open(`https://wa.me/?text=${msg}`, '_blank')
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="min-h-screen bg-cream print:bg-white">
      {/* Print-only header */}
      <div className="hidden print:block print:p-8">
        <h1 className="text-2xl font-bold text-ink">{SITE_NAME}</h1>
        <p className="text-muted">Weekly Construction Report — Week {CURRENT_WEEK}</p>
      </div>

      {/* Mobile scroll wrapper */}
      <div className="max-w-2xl mx-auto px-4 pt-6 pb-24">
        {/* ─── REPORT HEADER ─────────────────────────── */}
        <div className="bg-paper rounded-2xl p-5 shadow-sm mb-4">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-xl font-bold text-ink leading-tight">{SITE_NAME}</h1>
              <p className="text-sm text-muted mt-1">
                Week {CURRENT_WEEK} of {TOTAL_WEEKS} — {REPORT_PERIOD}
              </p>
              <p className="text-xs text-muted mt-0.5">
                Generated: {new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
              </p>
            </div>
            <div className="text-right">
              <div
                className="text-xs font-bold px-3 py-1 rounded-full text-white"
                style={{ backgroundColor: TERRACOTTA }}
              >
                Week {CURRENT_WEEK}/{TOTAL_WEEKS}
              </div>
            </div>
          </div>

          {/* Overall progress */}
          <div className="mt-4 bg-white rounded-xl p-3">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-muted font-medium">Overall Project Progress</span>
              <span className="font-bold text-ink">50%</span>
            </div>
            <ProgressBar done={50} total={100} color={TERRACOTTA} />
          </div>
        </div>

        {/* ─── SECTION 1: WORK DONE ─────────────────── */}
        <Section icon="✅" title="Work Done This Week" color={GREEN}>
          <div className="space-y-3">
            {WORK_ITEMS.map((item, i) => {
              const pct = Math.round((item.done / item.total) * 100)
              return (
                <div key={i} className="bg-cream rounded-xl p-3">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span>{item.icon}</span>
                      <span className="text-sm font-semibold text-ink">{item.label}</span>
                    </div>
                    <StatusBadge status={item.status} />
                  </div>
                  <ProgressBar done={item.done} total={item.total} />
                  <div className="flex items-center justify-between mt-1.5">
                    <span className="text-xs text-muted">
                      {item.done} / {item.total} {item.unit}
                    </span>
                    <span className="text-[10px] font-medium" style={{ color: GREEN }}>
                      {item.thisWeek}
                    </span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Work done narrative */}
          <div className="mt-4 bg-cream rounded-xl p-3">
            <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-1">Site Diary Notes</p>
            <p className="text-sm text-ink leading-relaxed">
              GF brickwork progressed from 200 sqm to 280 sqm. RCC footing & columns measurement approved — 14 cum completed.
              Column shuttering for GF+1 started. Electrical rough-in work initiated at 30 points.
              Weather was mostly sunny with one cloudy day. No incidents reported.
            </p>
          </div>
        </Section>

        {/* ─── SECTION 2: BEHIND SCHEDULE ───────────── */}
        <Section icon="⚠️" title="Work Behind Schedule" color={AMBER}>
          <div className="space-y-3">
            {BEHIND_SCHEDULE.map((item, i) => (
              <div
                key={i}
                className={`rounded-xl p-3 border-l-4 ${
                  item.severity === 'red'
                    ? 'bg-red-50 border-red-400'
                    : 'bg-amber-50 border-amber-400'
                }`}
              >
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-bold text-ink">{item.item}</span>
                  <StatusBadge status={item.severity === 'red' ? 'behind' : 'slight-delay'} />
                </div>
                <p className="text-xs text-muted mb-1.5">{item.issue}</p>
                <div className="flex items-start gap-1.5 bg-white rounded-lg p-2">
                  <span className="text-xs">💡</span>
                  <p className="text-xs text-ink font-medium">{item.action}</p>
                </div>
              </div>
            ))}
          </div>
        </Section>

        {/* ─── SECTION 3: MATERIALS ─────────────────── */}
        <Section icon="📦" title="Materials This Week" color="#6366F1">
          {/* Deliveries */}
          <div className="mb-4">
            <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Deliveries Received</p>
            <div className="space-y-2">
              {MATERIALS_DELIVERED.map((d, i) => (
                <div key={i} className="flex items-center justify-between bg-cream rounded-lg px-3 py-2">
                  <div>
                    <span className="text-sm font-medium text-ink">{d.name}</span>
                    <span className="text-xs text-muted ml-2">{d.qty}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-muted block">{d.date}</span>
                    <span className="text-[10px] text-muted">{d.vehicle}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Consumed */}
          <div className="mb-4">
            <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Materials Consumed</p>
            <div className="grid grid-cols-2 gap-2">
              {MATERIALS_CONSUMED.map((m, i) => (
                <div key={i} className="bg-cream rounded-lg px-3 py-2">
                  <span className="text-xs font-medium text-ink block">{m.name}</span>
                  <span className="text-sm font-bold text-ink">
                    {m.consumed.toLocaleString('en-IN')} <span className="text-xs text-muted font-normal">{m.unit}</span>
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Shortages */}
          {SHORTAGES.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">⚠️ Shortages Flagged</p>
              <div className="space-y-2">
                {SHORTAGES.map((s, i) => (
                  <div key={i} className="flex items-center justify-between bg-cream rounded-lg px-3 py-2">
                    <span className="text-sm font-medium text-ink">{s.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-muted">
                        {s.available} / {s.needed} {s.unit}
                      </span>
                      <StatusBadge status={s.status} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </Section>

        {/* ─── SECTION 4: WORKERS & WAGES ───────────── */}
        <Section icon="👷" title="Workers & Wages" color="#F59E0B">
          <div className="overflow-x-auto -mx-2">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-muted text-left">
                  <th className="pb-2 font-medium">Worker</th>
                  <th className="pb-2 font-medium">Role</th>
                  <th className="pb-2 font-medium text-center">Days</th>
                  <th className="pb-2 font-medium text-right">Wage/day</th>
                  <th className="pb-2 font-medium text-right">Total</th>
                  <th className="pb-2 font-medium text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {WEEKLY_WORKERS.map((w, i) => (
                  <tr key={i}>
                    <td className="py-2 text-ink font-medium">{w.name}</td>
                    <td className="py-2 text-muted">{w.role}</td>
                    <td className="py-2 text-center text-ink">{w.days}</td>
                    <td className="py-2 text-right text-muted">₹{w.wage}</td>
                    <td className="py-2 text-right text-ink font-medium">
                      ₹{(w.days * w.wage).toLocaleString('en-IN')}
                    </td>
                    <td className="py-2 text-center">
                      <span
                        className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                          w.status === 'paid'
                            ? 'bg-emerald-50 text-emerald-700'
                            : w.status === 'partial'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-red-50 text-red-700'
                        }`}
                      >
                        {w.status === 'paid' ? 'Paid' : w.status === 'partial' ? 'Partial' : 'Pending'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-gray-200">
                  <td colSpan={3} className="pt-2 text-xs font-bold text-ink">Totals</td>
                  <td className="pt-2 text-right text-xs text-muted">{totalManDays} man-days</td>
                  <td className="pt-2 text-right text-xs font-bold text-ink">₹{totalWages.toLocaleString('en-IN')}</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </Section>

        {/* ─── SECTION 5: EXPENSES ──────────────────── */}
        <Section icon="💰" title="Expenses This Week" color={TERRACOTTA}>
          {/* Summary */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="bg-cream rounded-xl p-3 text-center">
              <p className="text-xs text-muted mb-1">Week Total</p>
              <p className="text-xl font-bold text-ink">₹{weekExpense.toLocaleString('en-IN')}</p>
            </div>
            <div
              className={`rounded-xl p-3 text-center ${
                variance > 0 ? 'bg-red-50' : variance < 0 ? 'bg-emerald-50' : 'bg-cream'
              }`}
            >
              <p className="text-xs text-muted mb-1">vs Budget</p>
              <p className="text-xl font-bold" style={{ color: variance > 0 ? RED : GREEN }}>
                {variance >= 0 ? '+' : ''}₹{variance.toLocaleString('en-IN')}
              </p>
              <p className="text-[10px] text-muted mt-0.5">
                {variance >= 0 ? '+' : ''}{variancePct}%
              </p>
            </div>
          </div>

          {/* Budget progress */}
          <div className="bg-cream rounded-xl p-3 mb-4">
            <div className="flex justify-between text-xs mb-1">
              <span className="text-muted">Budget: ₹{WEEK_BUDGET.toLocaleString('en-IN')}</span>
              <span className="font-bold text-ink">{Math.round((weekExpense / WEEK_BUDGET) * 100)}% used</span>
            </div>
            <ProgressBar done={weekExpense} total={WEEK_BUDGET} color={variance > 0 ? RED : GREEN} />
          </div>

          {/* Category breakdown */}
          <div className="space-y-2">
            {Object.entries(WEEKLY_EXPENSES).map(([key, data]) => (
              <div key={key} className="flex items-center justify-between bg-cream rounded-lg px-3 py-2">
                <div className="flex-1">
                  <span className="text-xs font-medium text-ink capitalize">{key}</span>
                  <p className="text-[10px] text-muted">{data.items}</p>
                </div>
                <span className="text-sm font-bold text-ink ml-2">
                  ₹{data.amount.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </Section>

        {/* ─── SECTION 6: PHOTOS ────────────────────── */}
        <Section icon="📸" title="Site Photos" color="#8B5CF6">
          <div className="grid grid-cols-4 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((n) => (
              <div
                key={n}
                className="aspect-square bg-cream-dark rounded-xl flex items-center justify-center"
              >
                <div className="text-center">
                  <span className="text-2xl block opacity-30">📷</span>
                  <span className="text-[10px] text-muted">Photo {n}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted mt-2 text-center">12 photos this week — tap to view full gallery</p>
        </Section>

        {/* ─── SECTION 7: NEXT WEEK PLAN ────────────── */}
        <Section icon="📅" title="Next Week Plan" color="#0EA5E9">
          <div className="space-y-2">
            {NEXT_WEEK_PLAN.map((item, i) => (
              <div key={i} className="flex items-start gap-3 bg-cream rounded-lg px-3 py-2">
                <span className="text-sm font-bold text-muted mt-0.5">{i + 1}</span>
                <div className="flex-1">
                  <span className="text-sm text-ink">{item.task}</span>
                </div>
                <StatusBadge status={item.priority === 'high' ? 'critical' : item.priority === 'medium' ? 'medium' : 'low'} />
              </div>
            ))}
          </div>

          <div className="mt-4 bg-cream rounded-xl p-3">
            <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Materials Needed</p>
            <div className="space-y-1.5">
              {MATERIALS_NEEDED.map((m, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-xs text-ink">{m.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted">{m.qty}</span>
                    <span className="text-[10px] font-medium" style={{
                      color: m.urgency === 'High' ? RED : m.urgency === 'Medium' ? AMBER : GREEN
                    }}>
                      {m.urgency}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Section>

        {/* ─── SECTION 8: APPROVAL ──────────────────── */}
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
          <SectionHeader icon="✍️" title="Owner Approval" color={TERRACOTTA} />
          <p className="text-sm text-muted mb-4">
            Please review this report. Approve to confirm all details are correct, or flag for discussion.
          </p>

          {approval && (
            <div
              className={`mb-4 p-3 rounded-xl text-sm font-medium text-center ${
                approval === 'approved'
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'bg-amber-50 text-amber-700'
              }`}
            >
              {approval === 'approved'
                ? '✅ Report approved — proceeding with next week plan'
                : '💬 Report flagged for discussion — follow-up scheduled'}
            </div>
          )}

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => handleApproval('approved')}
              className="py-3 px-4 rounded-xl text-white font-semibold text-sm transition-opacity hover:opacity-90 active:scale-[0.98]"
              style={{ backgroundColor: WHATSAPP_GREEN }}
            >
              👍 Looks Good
            </button>
            <button
              onClick={() => handleApproval('discuss')}
              className="py-3 px-4 rounded-xl font-semibold text-sm bg-amber-50 text-amber-700 border-2 border-amber-200 transition-opacity hover:opacity-90 active:scale-[0.98]"
            >
              💬 Needs Discussion
            </button>
          </div>
        </div>

        {/* ─── WHATSAPP PREVIEW ─────────────────────── */}
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
          <SectionHeader icon="📱" title="WhatsApp Preview" color={WHATSAPP_GREEN} />

          {!showWhatsApp ? (
            <button
              onClick={() => setShowWhatsApp(true)}
              className="w-full py-3 px-4 rounded-xl text-white font-semibold text-sm transition-opacity hover:opacity-90 active:scale-[0.98] flex items-center justify-center gap-2"
              style={{ backgroundColor: WHATSAPP_GREEN }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Send via WhatsApp
            </button>
          ) : (
            <div>
              <div className="bg-gray-50 rounded-xl p-4 font-mono text-xs leading-relaxed text-ink whitespace-pre-wrap border border-gray-200 max-h-96 overflow-y-auto">
                {buildWhatsAppMessage()}
              </div>
              <button
                onClick={handleSendWhatsApp}
                className="w-full mt-3 py-3 px-4 rounded-xl text-white font-semibold text-sm transition-opacity hover:opacity-90 active:scale-[0.98] flex items-center justify-center gap-2"
                style={{ backgroundColor: WHATSAPP_GREEN }}
              >
                Open WhatsApp to Send
              </button>
            </div>
          )}
        </div>

        {/* ─── ACTION BAR ───────────────────────────── */}
        <div className="flex gap-3 pb-6">
          <button
            onClick={handlePrint}
            className="flex-1 py-3 px-4 rounded-xl font-semibold text-sm bg-white text-ink shadow-sm border border-gray-200 transition-opacity hover:opacity-90 active:scale-[0.98] flex items-center justify-center gap-2"
          >
            🖨️ Print Report
          </button>
          <button
            onClick={() => setShowWhatsApp(!showWhatsApp)}
            className="flex-1 py-3 px-4 rounded-xl text-white font-semibold text-sm transition-opacity hover:opacity-90 active:scale-[0.98] flex items-center justify-center gap-2"
            style={{ backgroundColor: TERRACOTTA }}
          >
            📱 {showWhatsApp ? 'Hide' : 'Show'} WhatsApp
          </button>
        </div>
      </div>
    </div>
  )
}
