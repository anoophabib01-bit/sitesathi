import { useState, useMemo } from 'react'

const TERRACOTTA = '#C85A3E'
const WHATSAPP_GREEN = '#25D366'
const GREEN = '#10B981'
const RED = '#EF4444'
const AMBER = '#F59E0B'

const SITE_NAME = 'Krishna House — 30×40'
const PROJECT_BUDGET = 13_00_000

const WEEKLY_DATA = [
  { week: 1, label: 'Week 1', spent: 45_000, budgeted: 50_000, details: { materials: 25_000, labour: 12_000, subcontract: 3_000, equipment: 2_000, overheads: 3_000 } },
  { week: 2, label: 'Week 2', spent: 52_000, budgeted: 50_000, details: { materials: 28_000, labour: 14_000, subcontract: 4_000, equipment: 3_000, overheads: 3_000 } },
  { week: 3, label: 'Week 3', spent: 70_200, budgeted: 65_000, details: { materials: 48_500, labour: 15_650, subcontract: 6_000, equipment: 0, overheads: 6_050 } },
  { week: 4, label: 'Week 4 (current)', spent: 38_400, budgeted: 50_000, details: { materials: 20_000, labour: 10_000, subcontract: 3_000, equipment: 2_000, overheads: 3_400 } },
]

const MONTHLY_BUDGET = {
  materials: 2_40_000,
  labour: 1_40_000,
  subcontract: 60_000,
  equipment: 20_000,
  overheads: 60_000,
}

const MONTHLY_ACTUAL = {
  materials: 2_21_500,
  labour: 1_31_650,
  subcontract: 56_000,
  equipment: 17_000,
  overheads: 62_450,
}

const MONTHLY_BREAKDOWN = [
  { category: 'Materials', icon: '🧱', budgeted: 2_40_000, actual: 2_21_500, color: 'bg-blue-500' },
  { category: 'Labour', icon: '👷', budgeted: 1_40_000, actual: 1_31_650, color: 'bg-orange-500' },
  { category: 'Subcontract', icon: '🔧', budgeted: 60_000, actual: 56_000, color: 'bg-purple-500' },
  { category: 'Equipment', icon: '🏗️', budgeted: 20_000, actual: 17_000, color: 'bg-teal-500' },
  { category: 'Overheads', icon: '🏢', budgeted: 60_000, actual: 62_450, color: 'bg-gray-500' },
]

const TRADE_WEEKLY = [
  { trade: 'Mason', amount: 35_700 },
  { trade: 'Helper', amount: 22_800 },
  { trade: 'Bar Bender', amount: 11_550 },
  { trade: 'Carpenter', amount: 6_000 },
]

const MATERIAL_WEEKLY = [
  { name: 'Cement', amount: 1_48_500 },
  { name: 'Steel', amount: 72_000 },
  { name: 'Bricks', amount: 38_000 },
  { name: 'Sand', amount: 18_000 },
  { name: 'Aggregate', amount: 12_000 },
]

const BOQ_COST_TRACKING = [
  { desc: 'Earthwork Excavation (footing)', boqAmount: 42_000, actualSpent: 40_500, variancePct: -3.6, status: 'under' },
  { desc: 'PCC under footing & plinth', boqAmount: 27_200, actualSpent: 28_100, variancePct: 3.3, status: 'over' },
  { desc: 'RCC in footing & columns', boqAmount: 1_71_000, actualSpent: 1_85_000, variancePct: 8.2, status: 'over' },
  { desc: 'RCC in GF+1 slab & beams', boqAmount: 1_98_000, actualSpent: 90_000, variancePct: -54.5, status: 'under' },
  { desc: 'Brickwork (230mm thick)', boqAmount: 2_01_600, actualSpent: 1_80_000, variancePct: -10.7, status: 'under' },
  { desc: 'Internal plaster (12mm)', boqAmount: 1_59_500, actualSpent: 60_000, variancePct: -62.3, status: 'under' },
  { desc: 'External plaster (18mm)', boqAmount: 90_750, actualSpent: 0, variancePct: 0, status: 'not-started' },
  { desc: 'Vitrified tile flooring', boqAmount: 43_200, actualSpent: 0, variancePct: 0, status: 'not-started' },
  { desc: 'Bathroom ceramic tiling', boqAmount: 13_200, actualSpent: 0, variancePct: 0, status: 'not-started' },
  { desc: 'Primer + painting', boqAmount: 85_800, actualSpent: 0, variancePct: 0, status: 'not-started' },
  { desc: 'Plumbing & sanitary', boqAmount: 68_000, actualSpent: 6_000, variancePct: -91.2, status: 'under' },
  { desc: 'Electrical wiring & fixtures', boqAmount: 42_250, actualSpent: 0, variancePct: 0, status: 'not-started' },
]

const PROJECTED_COST = 11_20_000

function fmt(n) {
  if (n == null || isNaN(n)) return '₹0'
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)}L`
  if (n >= 1e3) return `₹${(n / 1e3).toFixed(1)}K`
  return `₹${n}`
}

function fmtFull(n) {
  if (n == null || isNaN(n)) return '₹0'
  return `₹${n.toLocaleString('en-IN')}`
}

function TabButton({ label, active, onClick, count }) {
  return (
    <button
      onClick={onClick}
      className={`flex-1 py-2.5 px-3 text-xs font-semibold rounded-xl transition-all ${
        active
          ? 'bg-white text-ink shadow-sm'
          : 'text-muted hover:text-ink'
      }`}
    >
      {label}
      {count !== undefined && (
        <span className={`ml-1 text-[10px] ${active ? 'text-terracotta' : 'text-muted'}`}>
          ({count})
        </span>
      )}
    </button>
  )
}

function ProgressBar({ pct, color, height = 'h-2' }) {
  const c = pct > 100 ? RED : pct > 85 ? AMBER : GREEN
  return (
    <div className="flex-1">
      <div className={`${height} bg-cream-dark rounded-full overflow-hidden`}>
        <div
          className={`${height} rounded-full transition-all duration-500`}
          style={{ width: `${Math.min(pct, 100)}%`, backgroundColor: c }}
        />
      </div>
      <span className="text-[10px] text-muted mt-0.5">{pct}%</span>
    </div>
  )
}

export default function CostTracker() {
  const [view, setView] = useState('weekly')

  const monthlySpent = Object.values(MONTHLY_ACTUAL).reduce((a, b) => a + b, 0)
  const monthlyBudgetTotal = Object.values(MONTHLY_BUDGET).reduce((a, b) => a + b, 0)
  const monthlyVariance = monthlySpent - monthlyBudgetTotal
  const monthlyVariancePct = Math.round((monthlyVariance / monthlyBudgetTotal) * 100)
  const prevMonthSpent = 1_80_000
  const monthOverMonth = monthlySpent - prevMonthSpent
  const monthOverMonthPct = Math.round((monthOverMonth / prevMonthSpent) * 100)
  const budgetRemaining = PROJECT_BUDGET - PROJECTED_COST
  const budgetRemainingPct = Math.round((budgetRemaining / PROJECT_BUDGET) * 100)
  const projectedVariance = PROJECT_BUDGET - PROJECTED_COST
  const projectedVariancePct = Math.round((projectedVariance / PROJECT_BUDGET) * 100)

  const totalActualSpent = MONTHLY_ACTUAL.materials + MONTHLY_ACTUAL.labour + MONTHLY_ACTUAL.subcontract + MONTHLY_ACTUAL.equipment + MONTHLY_ACTUAL.overheads + 12_450

  const maxBarAmount = Math.max(...WEEKLY_DATA.map(w => Math.max(w.spent, w.budgeted)))

  const getProjectedRecommendation = () => {
    if (projectedVariance >= 0) {
      return { text: `Under budget by ${fmtFull(projectedVariance)} (${projectedVariancePct}%)`, color: GREEN, icon: '✅' }
    }
    const excess = Math.abs(projectedVariance)
    return { text: `Likely to exceed by ${fmtFull(excess)} (${Math.abs(projectedVariancePct)}%)`, color: RED, icon: '⚠️' }
  }

  const recommendation = getProjectedRecommendation()

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-paper px-5 pt-10 pb-5 rounded-b-[2.5rem]">
        <h1 className="text-2xl font-bold text-ink">💰 Cost Tracker</h1>
        <p className="text-xs text-muted mt-1">{SITE_NAME}</p>

        {/* Budget overview */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-white rounded-xl p-3">
            <p className="text-[10px] text-muted mb-1">Total Budget</p>
            <p className="text-base font-bold text-ink">{fmtFull(PROJECT_BUDGET)}</p>
          </div>
          <div className="bg-white rounded-xl p-3">
            <p className="text-[10px] text-muted mb-1">Spent So Far</p>
            <p className="text-base font-bold text-ink">{fmtFull(totalActualSpent)}</p>
          </div>
          <div className="bg-white rounded-xl p-3">
            <p className="text-[10px] text-muted mb-1">Remaining</p>
            <p className="text-base font-bold" style={{ color: budgetRemaining >= 0 ? GREEN : RED }}>
              {fmtFull(budgetRemaining)}
            </p>
          </div>
        </div>

        {/* Total budget progress */}
        <div className="bg-white rounded-xl p-3 mt-3">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-muted">Budget consumed</span>
            <span className="font-bold text-ink">{Math.round((totalActualSpent / PROJECT_BUDGET) * 100)}%</span>
          </div>
          <div className="h-2 bg-cream-dark rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${Math.min((totalActualSpent / PROJECT_BUDGET) * 100, 100)}%`,
                backgroundColor: (totalActualSpent / PROJECT_BUDGET) > 0.9 ? RED : (totalActualSpent / PROJECT_BUDGET) > 0.75 ? AMBER : TERRACOTTA,
              }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-muted mt-1">
            <span>{fmtFull(totalActualSpent)} spent</span>
            <span>{fmtFull(PROJECTED_COST)} projected</span>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5 pb-24">
        {/* ─── VIEW TABS ────────────────────────────── */}
        <div className="bg-cream-dark rounded-2xl p-1 flex gap-1 mb-5">
          <TabButton label="Weekly" active={view === 'weekly'} onClick={() => setView('weekly')} />
          <TabButton label="Monthly" active={view === 'monthly'} onClick={() => setView('monthly')} />
          <TabButton label="Yearly" active={view === 'yearly'} onClick={() => setView('yearly')} />
        </div>

        {/* ══════════════════════════════════════════════ */}
        {/* WEEKLY VIEW                                   */}
        {/* ══════════════════════════════════════════════ */}
        {view === 'weekly' && (
          <div>
            {/* Bar chart */}
            <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
              <h2 className="text-sm font-bold text-ink mb-4">📊 Weekly Spend vs Budget</h2>
              <div className="flex items-end justify-between gap-3 h-40">
                {WEEKLY_DATA.map((w) => {
                  const maxH = 140
                  const spentH = maxH > 0 ? Math.round((w.spent / maxBarAmount) * maxH) : 0
                  const budgetH = maxH > 0 ? Math.round((w.budgeted / maxBarAmount) * maxH) : 0
                  const overBudget = w.spent > w.budgeted
                  return (
                    <div key={w.week} className="flex-1 flex flex-col items-center gap-1">
                      <span className="text-[10px] font-medium" style={{ color: overBudget ? RED : GREEN }}>
                        {fmt(w.spent)}
                      </span>
                      <div className="flex items-end gap-1 w-full justify-center" style={{ height: maxH }}>
                        <div
                          className="w-4 rounded-t-md transition-all"
                          style={{
                            height: spentH,
                            backgroundColor: overBudget ? RED : TERRACOTTA,
                            minHeight: 4,
                          }}
                          title={`Spent: ${fmtFull(w.spent)}`}
                        />
                        <div
                          className="w-4 rounded-t-md transition-all"
                          style={{
                            height: budgetH,
                            backgroundColor: '#D1D5DB',
                            minHeight: 4,
                          }}
                          title={`Budget: ${fmtFull(w.budgeted)}`}
                        />
                      </div>
                      <span className="text-[10px] text-muted font-medium">{w.label}</span>
                      {overBudget && (
                        <span className="text-[9px] font-medium text-red-600">
                          +{fmt(w.spent - w.budgeted)}
                        </span>
                      )}
                    </div>
                  )
                })}
              </div>
              <div className="flex items-center justify-center gap-5 mt-3 text-[10px] text-muted">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: TERRACOTTA }} />
                  <span>Actual</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-sm bg-gray-300" />
                  <span>Budget</span>
                </div>
              </div>
            </div>

            {/* Week detail cards */}
            {WEEKLY_DATA.map((w) => {
              const weekTotal = Object.values(w.details).reduce((a, b) => a + b, 0)
              return (
                <div key={w.week} className="bg-white rounded-2xl p-5 shadow-sm mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-sm font-bold text-ink">{w.label}</h3>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold" style={{ color: w.spent > w.budgeted ? RED : GREEN }}>
                        {fmtFull(w.spent)}
                      </span>
                      <span className="text-xs text-muted">/ {fmtFull(w.budgeted)}</span>
                    </div>
                  </div>

                  <div className="h-1.5 bg-cream-dark rounded-full overflow-hidden mb-4">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.min((w.spent / w.budgeted) * 100, 100)}%`,
                        backgroundColor: w.spent > w.budgeted ? RED : GREEN,
                      }}
                    />
                  </div>

                  {/* Trade-wise */}
                  <div className="mb-3">
                    <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Trade-wise Breakdown</p>
                    <div className="space-y-1.5">
                      {TRADE_WEEKLY.map((t, i) => (
                        <div key={i} className="flex items-center justify-between bg-cream rounded-lg px-3 py-1.5">
                          <span className="text-xs text-ink">{t.trade}</span>
                          <span className="text-xs font-medium text-ink">{fmt(t.amount)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Material-wise */}
                  <div className="mb-3">
                    <p className="text-xs font-semibold text-muted uppercase tracking-wider mb-2">Material-wise</p>
                    <div className="space-y-1.5">
                      {MATERIAL_WEEKLY.map((m, i) => (
                        <div key={i} className="flex items-center justify-between bg-cream rounded-lg px-3 py-1.5">
                          <span className="text-xs text-ink">{m.name}</span>
                          <span className="text-xs font-medium text-ink">{fmt(m.amount)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Subcontractor + Equipment */}
                  <div className="flex gap-3">
                    <div className="flex-1 bg-cream rounded-lg px-3 py-2">
                      <p className="text-[10px] text-muted">Subcontractor</p>
                      <p className="text-xs font-bold text-ink">₹{w.details.subcontract.toLocaleString('en-IN')}</p>
                    </div>
                    <div className="flex-1 bg-cream rounded-lg px-3 py-2">
                      <p className="text-[10px] text-muted">Equipment Rental</p>
                      <p className="text-xs font-bold text-ink">{fmt(w.details.equipment)}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        )}

        {/* ══════════════════════════════════════════════ */}
        {/* MONTHLY VIEW                                 */}
        {/* ══════════════════════════════════════════════ */}
        {view === 'monthly' && (
          <div>
            {/* Month summary cards */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <p className="text-xs text-muted mb-1">Total Spent</p>
                <p className="text-xl font-bold text-ink">{fmtFull(monthlySpent)}</p>
                <p className="text-[10px] text-muted mt-1">December 2026</p>
              </div>
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <p className="text-xs text-muted mb-1">vs Budget</p>
                <p className="text-xl font-bold" style={{ color: monthlyVariance > 0 ? RED : GREEN }}>
                  {monthlyVariance >= 0 ? '+' : ''}{fmt(monthlyVariance)}
                </p>
                <p className="text-[10px] text-muted mt-1">
                  {monthlyVariance >= 0 ? '+' : ''}{monthlyVariancePct}% over
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <p className="text-xs text-muted mb-1">Month-over-Month</p>
                <p className="text-xl font-bold" style={{ color: monthOverMonth > 0 ? RED : GREEN }}>
                  {monthOverMonth >= 0 ? '+' : ''}{fmt(monthOverMonth)}
                </p>
                <p className="text-[10px] text-muted mt-1">
                  {monthOverMonth >= 0 ? '+' : ''}{monthOverMonthPct}%
                </p>
              </div>
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <p className="text-xs text-muted mb-1">Budget Left</p>
                <p className="text-xl font-bold" style={{ color: (monthlyBudgetTotal - monthlySpent) >= 0 ? GREEN : RED }}>
                  {fmt(monthlyBudgetTotal - monthlySpent)}
                </p>
                <p className="text-[10px] text-muted mt-1">of {fmtFull(monthlyBudgetTotal)}</p>
              </div>
            </div>

            {/* Category breakdown */}
            <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
              <h2 className="text-sm font-bold text-ink mb-4">📊 Category Breakdown</h2>
              <div className="space-y-4">
                {MONTHLY_BREAKDOWN.map((cat, i) => {
                  const pct = Math.round((cat.actual / cat.budgeted) * 100)
                  const variance = cat.budgeted - cat.actual
                  return (
                    <div key={i}>
                      <div className="flex items-center justify-between mb-1.5">
                        <div className="flex items-center gap-2">
                          <span>{cat.icon}</span>
                          <span className="text-sm font-medium text-ink">{cat.category}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs" style={{ color: variance >= 0 ? GREEN : RED }}>
                            {variance >= 0 ? '+' : ''}{fmt(variance)}
                          </span>
                          <StatusBadge status={pct > 100 ? 'behind' : pct > 85 ? 'slight-delay' : 'on-track'} />
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-muted w-16">{fmt(cat.budgeted)}</span>
                        <ProgressBar pct={pct} />
                        <span className="text-xs text-muted w-16 text-right">{fmt(cat.actual)}</span>
                      </div>
                    </div>
                  )
                })}

                <div className="border-t border-gray-200 pt-3 mt-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-ink">TOTAL</span>
                    <span className="text-xs font-medium" style={{ color: monthlyVariance > 0 ? RED : GREEN }}>
                      {monthlyVariance >= 0 ? '+' : ''}{fmt(monthlyVariance)} variance
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted w-16">{fmt(monthlyBudgetTotal)}</span>
                    <ProgressBar
                      pct={Math.round((monthlySpent / monthlyBudgetTotal) * 100)}
                      color={monthlyVariance > 0 ? RED : GREEN}
                    />
                    <span className="text-xs text-muted w-16 text-right">{fmt(monthlySpent)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════ */}
        {/* YEARLY VIEW                                  */}
        {/* ══════════════════════════════════════════════ */}
        {view === 'yearly' && (
          <div>
            <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
              <h2 className="text-sm font-bold text-ink mb-2">📅 Fiscal Year 2026–27</h2>
              <p className="text-xs text-muted mb-4">
                For a 30×40 residential project (~14 weeks), a full yearly view is typically not applicable.
                This view would be relevant for larger multi-year projects.
              </p>

              <div className="bg-cream rounded-xl p-4 text-center">
                <p className="text-3xl font-bold text-ink">₹13,00,000</p>
                <p className="text-xs text-muted mt-1">Project Budget</p>
                <div className="h-1.5 bg-cream-dark rounded-full mt-3 overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.min((totalActualSpent / PROJECT_BUDGET) * 100, 100)}%`,
                      backgroundColor: TERRACOTTA,
                    }}
                  />
                </div>
                <p className="text-[10px] text-muted mt-1">
                  {Math.round((totalActualSpent / PROJECT_BUDGET) * 100)}% of budget consumed
                </p>
              </div>
            </div>

            {/* Inflation-adjusted note */}
            <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
              <h3 className="text-sm font-bold text-ink mb-2">📈 Inflation Adjustment</h3>
              <p className="text-xs text-muted leading-relaxed">
                Material costs in construction typically rise 5–8% annually in India.
                For projects spanning multiple years, consider a 5% escalation clause in your contracts.
                Current projected cost of ₹{fmtFull(PROJECTED_COST)} already reflects current market rates.
              </p>
            </div>

            {/* Year-over-year comparison placeholder */}
            <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
              <h3 className="text-sm font-bold text-ink mb-3">Year-over-Year Comparison</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between bg-cream rounded-lg px-3 py-2">
                  <span className="text-xs text-muted">FY 2024–25</span>
                  <span className="text-xs font-medium text-ink">— (No data)</span>
                </div>
                <div className="flex items-center justify-between bg-cream rounded-lg px-3 py-2">
                  <span className="text-xs text-muted">FY 2025–26</span>
                  <span className="text-xs font-medium text-ink">— (No data)</span>
                </div>
                <div className="flex items-center justify-between bg-terracotta/10 rounded-lg px-3 py-2 border border-terracotta/20">
                  <span className="text-xs font-medium" style={{ color: TERRACOTTA }}>FY 2026–27 (current)</span>
                  <span className="text-xs font-bold" style={{ color: TERRACOTTA }}>{fmtFull(totalActualSpent)} spent</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════ */}
        {/* BOQ ITEM COST TRACKING                        */}
        {/* ══════════════════════════════════════════════ */}
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
          <h2 className="text-sm font-bold text-ink mb-4">📋 BOQ Item Cost Tracking</h2>
          <div className="overflow-x-auto -mx-2">
            <table className="w-full text-xs">
              <thead>
                <tr className="text-muted text-left border-b border-gray-200">
                  <th className="pb-2 pr-2 font-medium">Description</th>
                  <th className="pb-2 pr-2 font-medium text-right">BOQ Amount</th>
                  <th className="pb-2 pr-2 font-medium text-right">Actual</th>
                  <th className="pb-2 pr-2 font-medium text-right">Variance</th>
                  <th className="pb-2 font-medium text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {BOQ_COST_TRACKING.map((item, i) => {
                  let statusConfig
                  if (item.status === 'under') {
                    statusConfig = { bg: 'bg-emerald-50 text-emerald-700', label: '✅ Under' }
                  } else if (item.status === 'over') {
                    statusConfig = { bg: 'bg-red-50 text-red-700', label: '⚠️ Over' }
                  } else if (item.status === 'on-track') {
                    statusConfig = { bg: 'bg-amber-50 text-amber-700', label: '🟡 On Track' }
                  } else {
                    statusConfig = { bg: 'bg-gray-50 text-gray-500', label: '⬜ Not Started' }
                  }

                  return (
                    <tr key={i}>
                      <td className="py-2.5 pr-2 text-ink font-medium max-w-[180px]">{item.desc}</td>
                      <td className="py-2.5 pr-2 text-right text-muted">{fmtFull(item.boqAmount)}</td>
                      <td className="py-2.5 pr-2 text-right text-ink">{fmtFull(item.actualSpent)}</td>
                      <td className="py-2.5 pr-2 text-right">
                        <span
                          className="font-medium"
                          style={{ color: item.variancePct > 0 ? RED : item.variancePct < 0 ? GREEN : '#8C8C9A' }}
                        >
                          {item.variancePct > 0 ? '+' : ''}{item.variancePct.toFixed(1)}%
                        </span>
                      </td>
                      <td className="py-2.5 text-center">
                        <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${statusConfig.bg}`}>
                          {statusConfig.label}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ══════════════════════════════════════════════ */}
        {/* PROJECTED FINAL COST                         */}
        {/* ══════════════════════════════════════════════ */}
        <div className="bg-white rounded-2xl p-5 shadow-sm mb-4">
          <h2 className="text-sm font-bold text-ink mb-4">📈 Projected Final Cost</h2>

          <div className="bg-cream rounded-xl p-4 mb-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted mb-1">Original Budget</p>
                <p className="text-lg font-bold text-ink">{fmtFull(PROJECT_BUDGET)}</p>
              </div>
              <div>
                <p className="text-xs text-muted mb-1">Projected Final</p>
                <p className="text-lg font-bold" style={{ color: PROJECTED_COST > PROJECT_BUDGET ? RED : GREEN }}>
                  {fmtFull(PROJECTED_COST)}
                </p>
              </div>
            </div>

            <div className="h-2 bg-cream-dark rounded-full overflow-hidden mt-3">
              <div
                className="h-full rounded-full"
                style={{
                  width: `${Math.min((PROJECTED_COST / PROJECT_BUDGET) * 100, 100)}%`,
                  backgroundColor: PROJECTED_COST > PROJECT_BUDGET ? RED : GREEN,
                }}
              />
            </div>
            <div className="flex justify-between text-[10px] text-muted mt-1">
              <span>Spent: {fmtFull(totalActualSpent)}</span>
              <span>
                {projectedVariance >= 0 ? 'Under' : 'Over'} by {fmtFull(Math.abs(projectedVariance))}
              </span>
            </div>
          </div>

          <div
            className="rounded-xl p-4 flex items-center gap-3"
            style={{ backgroundColor: recommendation.color + '15', borderLeft: `4px solid ${recommendation.color}` }}
          >
            <span className="text-2xl">{recommendation.icon}</span>
            <div>
              <p className="text-sm font-bold" style={{ color: recommendation.color }}>
                {recommendation.text}
              </p>
              <p className="text-[10px] text-muted mt-0.5">
                Based on current burn rate of {fmtFull(Math.round(monthlySpent / 3.5))}/week
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
