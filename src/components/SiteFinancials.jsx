import { useState } from 'react'

const GREEN = '#10B981'
const RED = '#EF4444'
const AMBER = '#F59E0B'
const TERRACOTTA = '#C85A3E'

const SITE_NAME = 'Prestige Ozone — Tower C'

const MONTHS = ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

const CASH_FLOW = [
  { month: 'Jul', in: 18.5, out: 14.2 },
  { month: 'Aug', in: 22.0, out: 19.5 },
  { month: 'Sep', in: 15.0, out: 16.8 },
  { month: 'Oct', in: 25.0, out: 20.3 },
  { month: 'Nov', in: 20.0, out: 18.1 },
  { month: 'Dec', in: 23.5, out: 21.0 },
]

const BUDGET = [
  { category: 'Materials', budgeted: 15, actual: 14.2, icon: '🧱' },
  { category: 'Labour', budgeted: 8, actual: 8.5, icon: '👷' },
  { category: 'Subcontract', budgeted: 5, actual: 4.8, icon: '🔧' },
  { category: 'Overheads', budgeted: 2, actual: 1.5, icon: '🏢' },
]

const PENDING = [
  { type: 'Labour', amount: 12400, detail: '3 workers — Oct week 3 & 4', icon: '👷' },
  { type: 'Subcontractor', amount: 67000, detail: 'Arjun Electricals — 5th floor wiring', icon: '⚡' },
  { type: 'Vendor', amount: 18500, detail: 'Lakshmi Cement — 50 bags delivery', icon: '🧱' },
]

function fmt(n) {
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)}L`
  if (n >= 1e3) return `₹${(n / 1e3).toFixed(1)}K`
  return `₹${n}`
}

function ProgressBar({ pct, color }) {
  const c = pct > 100 ? RED : pct > 85 ? AMBER : GREEN
  return (
    <div className="flex-1">
      <div className="h-2 bg-cream-dark rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(pct, 100)}%`, backgroundColor: c }} />
      </div>
      <span className="text-[10px] text-muted mt-0.5">{pct}%</span>
    </div>
  )
}

export default function SiteFinancials() {
  const [selectedMonth, setSelectedMonth] = useState('December 2026')

  const totals = BUDGET.reduce(
    (a, b) => ({ budgeted: a.budgeted + b.budgeted, actual: a.actual + b.actual }),
    { budgeted: 0, actual: 0 }
  )
  const variance = totals.budgeted - totals.actual
  const totalPending = PENDING.reduce((a, p) => a + p.amount, 0)
  const budgetPct = Math.round((totals.actual / totals.budgeted) * 100)

  return (
    <div className="min-h-screen bg-cream pb-8">
      {/* Header */}
      <div className="bg-paper px-5 pt-10 pb-5 rounded-b-[2.5rem]">
        <div className="flex items-center justify-between mb-1">
          <div>
            <h1 className="text-2xl font-bold text-ink">💰 Financial Overview</h1>
            <p className="text-xs text-muted mt-1">{SITE_NAME}</p>
          </div>
          <select
            value={selectedMonth}
            onChange={e => setSelectedMonth(e.target.value)}
            className="text-xs bg-white rounded-xl px-3 py-2 text-ink shadow-sm border-0"
          >
            <option>December 2026</option>
            <option>November 2026</option>
            <option>October 2026</option>
          </select>
        </div>
      </div>

      <div className="px-5 pt-5 space-y-5">
        {/* Summary cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-xs text-muted mb-1">Revenue Earned</p>
            <p className="text-xl font-bold text-ink">₹21.5L</p>
            <p className="text-[10px] text-muted">RA bills paid</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-xs text-muted mb-1">Total Spent</p>
            <p className="text-xl font-bold text-ink">₹29L</p>
            <p className="text-[10px] text-muted">Materials + Labour + OH</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-xs text-muted mb-1">Profit / Loss</p>
            <p className="text-xl font-bold" style={{ color: variance >= 0 ? GREEN : RED }}>
              {variance >= 0 ? '+' : ''}{fmt(variance * 1e5)}
            </p>
            <p className="text-[10px]" style={{ color: variance >= 0 ? GREEN : RED }}>
              {variance >= 0 ? 'Profitable' : 'Over budget'}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-xs text-muted mb-1">Budget Used</p>
            <p className="text-xl font-bold text-ink">{budgetPct}%</p>
            <div className="h-1.5 bg-cream-dark rounded-full mt-2 overflow-hidden">
              <div className="h-full rounded-full" style={{
                width: `${budgetPct}%`,
                backgroundColor: budgetPct > 100 ? RED : budgetPct > 85 ? AMBER : GREEN
              }} />
            </div>
          </div>
        </div>

        {/* Budget vs Actual */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-base font-bold text-ink mb-4">📊 Budget vs Actual</h2>
          <div className="space-y-4">
            {BUDGET.map((b, i) => {
              const pct = Math.round((b.actual / b.budgeted) * 100)
              const varAmt = b.budgeted - b.actual
              return (
                <div key={i}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      <span>{b.icon}</span>
                      <span className="text-sm font-medium text-ink">{b.category}</span>
                    </div>
                    <span className="text-xs" style={{ color: varAmt >= 0 ? GREEN : RED }}>
                      {varAmt >= 0 ? '+' : ''}{fmt(varAmt * 1e5)}
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted w-14">₹{b.budgeted}L</span>
                    <ProgressBar pct={pct} />
                    <span className="text-xs text-muted w-10 text-right">₹{b.actual}L</span>
                  </div>
                </div>
              )
            })}
            {/* Totals */}
            <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
              <span className="text-sm font-bold text-ink">TOTAL</span>
              <span className="text-xs font-medium" style={{ color: variance >= 0 ? GREEN : RED }}>
                {variance >= 0 ? '+' : ''}{fmt(variance * 1e5)} variance
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted w-14">₹{totals.budgeted}L</span>
              <div className="flex-1">
                <div className="h-2.5 bg-cream-dark rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{
                    width: `${Math.min(budgetPct, 100)}%`,
                    backgroundColor: budgetPct > 100 ? RED : budgetPct > 85 ? AMBER : GREEN
                  }} />
                </div>
              </div>
              <span className="text-xs text-muted w-10 text-right">₹{totals.actual}L</span>
            </div>
          </div>
        </div>

        {/* Monthly Cash Flow */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-base font-bold text-ink mb-4">📈 Monthly Cash Flow</h2>
          <div className="flex items-end justify-between gap-2" style={{ height: 140 }}>
            {CASH_FLOW.map((m, i) => {
              const maxVal = Math.max(...CASH_FLOW.map(c => Math.max(c.in, c.out)))
              const inH = (m.in / maxVal) * 120
              const outH = (m.out / maxVal) * 120
              const net = m.in - m.out
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="flex items-end gap-0.5 w-full justify-center" style={{ height: 120 }}>
                    <div className="w-3 rounded-t-md" style={{ height: inH, backgroundColor: GREEN }} title={`In: ₹${m.in}L`} />
                    <div className="w-3 rounded-t-md" style={{ height: outH, backgroundColor: '#F97316' }} title={`Out: ₹${m.out}L`} />
                  </div>
                  <span className="text-[10px] text-muted">{m.month}</span>
                  <span className="text-[10px] font-medium" style={{ color: net >= 0 ? GREEN : RED }}>
                    {net >= 0 ? '+' : ''}₹{net.toFixed(1)}L
                  </span>
                </div>
              )
            })}
          </div>
          <div className="flex items-center justify-center gap-5 mt-3">
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: GREEN }} />
              <span className="text-xs text-muted">Revenue</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: '#F97316' }} />
              <span className="text-xs text-muted">Expenses</span>
            </div>
          </div>
        </div>

        {/* Cost per sq.ft */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-base font-bold text-ink mb-3">📐 Cost per sq.ft</h2>
          <div className="flex items-end justify-between mb-3">
            <div>
              <p className="text-xs text-muted">Current cost</p>
              <p className="text-2xl font-bold text-ink">₹2,850 <span className="text-sm font-normal text-muted">/ sq.ft</span></p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted">Target</p>
              <p className="text-sm font-semibold" style={{ color: GREEN }}>₹2,750 / sq.ft</p>
            </div>
          </div>
          <div className="space-y-2">
            {[
              { label: 'Materials', value: 1800, pct: 63, color: TERRACOTTA },
              { label: 'Labour', value: 650, pct: 23, color: '#6366F1' },
              { label: 'Subcontract', value: 250, pct: 9, color: '#8B5CF6' },
              { label: 'Other', value: 150, pct: 5, color: '#EC4899' },
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-xs text-muted w-20">{item.label}</span>
                <div className="flex-1 h-3 bg-cream-dark rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${item.pct}%`, backgroundColor: item.color }} />
                </div>
                <span className="text-xs font-medium text-ink w-14 text-right">₹{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Payments */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-base font-bold text-ink mb-4">⏳ Pending Payments</h2>
          <div className="space-y-3">
            {PENDING.map((p, i) => (
              <div key={i} className="flex items-center justify-between bg-cream rounded-xl px-4 py-3">
                <div className="flex items-center gap-3">
                  <span className="text-xl">{p.icon}</span>
                  <div>
                    <p className="text-sm font-medium text-ink">{p.type}</p>
                    <p className="text-xs text-muted">{p.detail}</p>
                  </div>
                </div>
                <span className="text-sm font-bold" style={{ color: AMBER }}>{fmt(p.amount)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 mt-4 pt-3 flex items-center justify-between">
            <span className="text-sm font-bold text-ink">Total Pending</span>
            <span className="text-base font-bold" style={{ color: AMBER }}>{fmt(totalPending)}</span>
          </div>
          <button
            className="w-full mt-4 py-3 rounded-2xl text-white text-sm font-semibold active:scale-[0.98] transition-transform"
            style={{ backgroundColor: TERRACOTTA }}
          >
            Review & Approve Payments
          </button>
        </div>
      </div>
    </div>
  )
}
