import { useState } from 'react'

const TERRACOTTA = '#C85A3E'

const BUDGET_CATEGORIES = [
  { id: 'materials', name: 'Materials', icon: '🧱', budget: 15, spent: 14.2 },
  { id: 'labour', name: 'Labour', icon: '👷', budget: 8, spent: 8.5 },
  { id: 'subcontract', name: 'Subcontract', icon: '🔧', budget: 5, spent: 4.8 },
  { id: 'equipment', name: 'Equipment', icon: '🚜', budget: 1, spent: 0.8 },
  { id: 'overheads', name: 'Overheads', icon: '📋', budget: 1, spent: 0.7 },
]

const INITIAL_ALERTS = [
  { type: 'warning', text: 'Labour budget at 106% — ₹50,000 over budget', priority: 'high' },
  { type: 'warning', text: 'Cement purchases trending 15% above plan this month', priority: 'medium' },
  { type: 'warning', text: '3 pending vendor payments totaling ₹2.5L due in 5 days', priority: 'high' },
  { type: 'success', text: 'Materials budget has ₹0.8L headroom', priority: 'low' },
  { type: 'profit', text: 'Projected profit: ₹4.5L (15% margin)', priority: 'low' },
  { type: 'warning', text: 'Subcontract budget approaching 96% — ₹0.2L remaining', priority: 'medium' },
]

const SPENDING_WEEKS = [
  { label: 'Week 1', budgeted: 6.2, actual: 5.8 },
  { label: 'Week 2', budgeted: 7.1, actual: 7.5 },
  { label: 'Week 3', budgeted: 7.5, actual: 8.2 },
  { label: 'Week 4', budgeted: 7.2, actual: 6.8 },
]

const UPCOMING_PAYMENTS = [
  { date: '2025-07-20', payee: 'UltraTech Cement', amount: 125000, type: 'Vendor' },
  { date: '2025-07-22', payee: 'Steel Suppliers Ltd', amount: 85000, type: 'Vendor' },
  { date: '2025-07-23', payee: 'Mason Workers (Week)', amount: 42000, type: 'Worker' },
  { date: '2025-07-24', payee: 'Electrical Contractor', amount: 65000, type: 'Subcontractor' },
  { date: '2025-07-25', payee: 'Site Mix Workers', amount: 28000, type: 'Worker' },
]

const ALERT_THRESHOLDS = { warning: 80, critical: 95 }

function fmtL(n) {
  if (n == null || isNaN(n)) return '₹0'
  if (n >= 1) return '₹' + n.toFixed(1) + 'L'
  return '₹' + (n * 100000).toLocaleString('en-IN')
}

function fmtFull(n) {
  if (n == null || isNaN(n)) return '₹0'
  return '₹' + n.toLocaleString('en-IN')
}

function BudgetRing({ spent, total, size = 160 }) {
  const pct = Math.min(100, Math.max(0, (spent / total) * 100))
  const color = pct < 80 ? '#22C55E' : pct < 95 ? '#F59E0B' : '#EF4444'
  const stroke = 10
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (pct / 100) * circumference

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#E5E7EB" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-2xl font-bold text-ink">{fmtL(spent)} / {fmtL(total)}</p>
        <p className="text-xs text-muted mt-0.5">{Math.round(pct)}% used</p>
        <span className={`text-[10px] font-semibold mt-1 px-2 py-0.5 rounded-full ${
          pct < 80 ? 'bg-green-100 text-green-700' : pct < 95 ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
        }`}>
          {pct < 80 ? 'On track' : pct < 95 ? 'Near limit' : 'Over budget'}
        </span>
      </div>
    </div>
  )
}

export default function BudgetAlerts({ onBack }) {
  const [categories, setCategories] = useState(BUDGET_CATEGORIES)
  const [alerts, setAlerts] = useState(INITIAL_ALERTS)
  const [showSettings, setShowSettings] = useState(false)
  const [thresholds, setThresholds] = useState(ALERT_THRESHOLDS)

  const totalBudget = categories.reduce((s, c) => s + c.budget, 0)
  const totalSpent = categories.reduce((s, c) => s + c.spent, 0)
  const remaining = totalBudget - totalSpent
  const budgetPct = (totalSpent / totalBudget) * 100
  const overallStatus = budgetPct < 80 ? 'On track' : budgetPct < 95 ? 'Watch' : 'Over budget'
  const overallColor = budgetPct < 80 ? 'bg-green-50 border-green-200 text-green-700' : budgetPct < 95 ? 'bg-amber-50 border-amber-200 text-amber-700' : 'bg-red-50 border-red-200 text-red-700'
  const overallEmoji = budgetPct < 80 ? '🟢' : budgetPct < 95 ? '🟡' : '🔴'

  const upcomingTotal = UPCOMING_PAYMENTS.reduce((s, p) => s + p.amount, 0)

  const getCategoryStatus = (cat) => {
    const pct = (cat.spent / cat.budget) * 100
    if (pct > 100) return { label: 'Over budget', color: 'text-red-600', bg: 'bg-red-50', barColor: 'bg-red-500' }
    if (pct >= thresholds.critical) return { label: 'Near limit', color: 'text-red-600', bg: 'bg-red-50', barColor: 'bg-red-500' }
    if (pct >= thresholds.warning) return { label: 'Near limit', color: 'text-amber-600', bg: 'bg-amber-50', barColor: 'bg-amber-500' }
    return { label: 'On track', color: 'text-green-600', bg: 'bg-green-50', barColor: 'bg-green-500' }
  }

  const handleThresholdChange = (key, val) => {
    setThresholds(prev => ({ ...prev, [key]: parseInt(val) || 80 }))
  }

  const dismissAlert = (idx) => {
    setAlerts(prev => prev.filter((_, i) => i !== idx))
  }

  return (
    <div className="min-h-screen bg-cream pb-8">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <div>
            <h2 className="text-lg font-bold text-ink">Budget Alerts</h2>
            <p className="text-xs text-muted">Lakeview Heights · Tower B</p>
          </div>
          <button onClick={() => setShowSettings(!showSettings)} className="ml-auto text-xs px-3 py-1.5 rounded-full bg-cream text-muted font-medium">
            ⚙️ Settings
          </button>
        </div>
      </div>

      <div className="px-5 pt-5 space-y-4">
        {/* Overall status banner */}
        <div className={`rounded-2xl p-4 border ${overallColor}`}>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{overallEmoji}</span>
            <div>
              <p className="text-sm font-bold">Overall: {overallStatus}</p>
              <p className="text-xs opacity-80">₹{totalBudget}L budget · ₹{remaining.toFixed(1)}L remaining · {Math.round(budgetPct)}% used</p>
            </div>
          </div>
        </div>

        {/* Budget Ring — hero element */}
        <div className="bg-white rounded-2xl p-6 shadow-sm flex flex-col items-center">
          <BudgetRing spent={totalSpent} total={totalBudget} size={170} />
          <div className="mt-4 grid grid-cols-3 gap-3 w-full">
            <div className="text-center">
              <p className="text-xs text-muted">Budget</p>
              <p className="text-sm font-bold text-ink">{fmtL(totalBudget)}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted">Spent</p>
              <p className="text-sm font-bold text-ink">{fmtL(totalSpent)}</p>
            </div>
            <div className="text-center">
              <p className="text-xs text-muted">Remaining</p>
              <p className={`text-sm font-bold ${remaining < 1 ? 'text-red-600' : 'text-green-700'}`}>{fmtL(remaining)}</p>
            </div>
          </div>
        </div>

        {/* Category Budget Cards */}
        <div>
          <p className="text-xs font-medium text-muted mb-2 px-1">Category Breakdown</p>
          <div className="space-y-2.5">
            {categories.map(cat => {
              const status = getCategoryStatus(cat)
              const pct = Math.min(100, Math.round((cat.spent / cat.budget) * 100))
              return (
                <div key={cat.id} className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{cat.icon}</span>
                      <p className="text-sm font-semibold text-ink">{cat.name}</p>
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${status.color} ${status.bg}`}>
                      {status.label}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xs text-muted">Budget: {fmtL(cat.budget)}</span>
                    <span className="text-xs text-muted">Spent: {fmtL(cat.spent)}</span>
                    <span className="text-xs font-medium text-ink">Left: {fmtL(cat.budget - cat.spent)}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className={`h-full rounded-full ${status.barColor} transition-all`} style={{ width: `${pct}%` }} />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Alerts List */}
        <div>
          <p className="text-xs font-medium text-muted mb-2 px-1">Smart Alerts</p>
          <div className="space-y-2">
            {alerts.map((alert, i) => (
              <div key={i} className={`rounded-2xl p-4 shadow-sm flex items-start gap-3 ${
                alert.type === 'warning' ? 'bg-red-50 border border-red-100' :
                alert.type === 'success' ? 'bg-green-50 border border-green-100' :
                alert.type === 'profit' ? 'bg-blue-50 border border-blue-100' :
                'bg-white'
              }`}>
                <span className="text-lg flex-shrink-0">
                  {alert.type === 'warning' ? '⚠️' : alert.type === 'success' ? '✅' : alert.type === 'profit' ? '💰' : 'ℹ️'}
                </span>
                <div className="flex-1">
                  <p className="text-sm text-ink">{alert.text}</p>
                  {alert.priority === 'high' && <span className="text-xs text-red-600 font-medium">Urgent</span>}
                  {alert.priority === 'medium' && <span className="text-xs text-amber-600 font-medium">Attention</span>}
                </div>
                <button onClick={() => dismissAlert(i)} className="text-muted text-xs flex-shrink-0">✕</button>
              </div>
            ))}
          </div>
        </div>

        {/* Spending Trends — last 4 weeks */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <p className="text-xs font-medium text-muted mb-3">Last 4 Weeks Spending</p>
          <div className="flex items-end justify-between gap-2" style={{ height: 120 }}>
            {SPENDING_WEEKS.map((w, i) => {
              const maxVal = Math.max(...SPENDING_WEEKS.map(x => Math.max(x.budgeted, x.actual)))
              const budgetH = (w.budgeted / maxVal) * 100
              const actualH = (w.actual / maxVal) * 100
              const isOver = w.actual > w.budgeted
              return (
                <div key={i} className="flex-1 flex flex-col items-center gap-1">
                  <div className="flex items-end gap-1 w-full justify-center" style={{ height: 90 }}>
                    <div className="w-3 bg-gray-200 rounded-t-md" style={{ height: `${budgetH}%` }} title={`Budgeted: ₹${w.budgeted}L`} />
                    <div className={`w-3 rounded-t-md ${isOver ? 'bg-red-500' : 'bg-green-500'}`} style={{ height: `${actualH}%` }} title={`Actual: ₹${w.actual}L`} />
                  </div>
                  <p className="text-[10px] text-muted">{w.label}</p>
                  <p className={`text-[10px] font-medium ${isOver ? 'text-red-600' : 'text-green-600'}`}>
                    {isOver ? '+' : ''}{(w.actual - w.budgeted).toFixed(1)}L
                  </p>
                </div>
              )
            })}
          </div>
          <div className="flex items-center justify-center gap-4 mt-2">
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-gray-200 rounded-sm" /><span className="text-xs text-muted">Budgeted</span></div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-green-500 rounded-sm" /><span className="text-xs text-muted">Actual</span></div>
            <div className="flex items-center gap-1"><div className="w-3 h-3 bg-red-500 rounded-sm" /><span className="text-xs text-muted">Over</span></div>
          </div>
        </div>

        {/* Upcoming Payments */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-medium text-muted">Next 7 Days — Payments Due</p>
            <p className="text-sm font-bold text-ink">{fmtFull(upcomingTotal)}</p>
          </div>
          <div className="space-y-2">
            {UPCOMING_PAYMENTS.map((p, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                <div>
                  <p className="text-sm text-ink font-medium">{p.payee}</p>
                  <p className="text-xs text-muted">{p.date} · {p.type}</p>
                </div>
                <p className="text-sm font-bold text-ink">{fmtFull(p.amount)}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Budget Settings */}
        {showSettings && (
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
            <p className="text-sm font-bold text-ink">Alert Thresholds</p>
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium text-muted block mb-1">Warning alert at (%)</label>
                <input type="number" value={thresholds.warning} onChange={e => handleThresholdChange('warning', e.target.value)}
                  className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted block mb-1">Critical alert at (%)</label>
                <input type="number" value={thresholds.critical} onChange={e => handleThresholdChange('critical', e.target.value)}
                  className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink" />
              </div>
            </div>
            <button onClick={() => setShowSettings(false)} className="w-full py-3 rounded-2xl text-white text-sm font-medium" style={{ backgroundColor: TERRACOTTA }}>
              Save Thresholds
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
