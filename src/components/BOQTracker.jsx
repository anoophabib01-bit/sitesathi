import { useState, useMemo } from 'react'

const BOQ_CATEGORIES = [
  { key: 'earthwork', label: 'Earthwork & Excavation', emoji: '🏗️', color: 'bg-amber-100 text-amber-800' },
  { key: 'concrete', label: 'Concrete Work', emoji: '🧱', color: 'bg-gray-100 text-gray-800' },
  { key: 'reinforcement', label: 'Reinforcement Steel', emoji: '🔩', color: 'bg-orange-100 text-orange-800' },
  { key: 'shuttering', label: 'Shuttering / Formwork', emoji: '🪵', color: 'bg-yellow-100 text-yellow-800' },
  { key: 'masonry', label: 'Masonry', emoji: '🧱', color: 'bg-stone-100 text-stone-800' },
  { key: 'plastering', label: 'Plastering', emoji: '🎨', color: 'bg-blue-50 text-blue-800' },
  { key: 'flooring', label: 'Flooring', emoji: '🏠', color: 'bg-teal-50 text-teal-800' },
  { key: 'painting', label: 'Painting', emoji: '🖌️', color: 'bg-purple-50 text-purple-800' },
  { key: 'plumbing', label: 'Plumbing', emoji: '🔧', color: 'bg-cyan-50 text-cyan-800' },
  { key: 'electrical', label: 'Electrical', emoji: '⚡', color: 'bg-yellow-50 text-yellow-800' },
  { key: 'waterproofing', label: 'Waterproofing', emoji: '🚰', color: 'bg-blue-100 text-blue-800' },
  { key: 'finishing', label: 'Finishing & Others', emoji: '📐', color: 'bg-emerald-50 text-emerald-800' },
]

const SAMPLE_BOQ = [
  { id: 1, sno: '1', description: 'Earthwork excavation for foundation trench up to 3m depth', unit: 'cum', qty: 450, rate: 180, category: 'earthwork', measured: 380, billed: 350 },
  { id: 2, sno: '2', description: 'PCC 1:4:8 for foundation bed', unit: 'cum', qty: 120, rate: 5200, category: 'concrete', measured: 120, billed: 120 },
  { id: 3, sno: '3', description: 'RCC work for foundation & raft M25 grade', unit: 'cum', qty: 280, rate: 6500, category: 'concrete', measured: 280, billed: 250 },
  { id: 4, sno: '4', description: 'RCC work for 1st & 2nd floor columns M30 grade', unit: 'cum', qty: 85, rate: 8200, category: 'concrete', measured: 62, billed: 55 },
  { id: 5, sno: '5', description: 'RCC work for 3rd & 4th floor beams & slabs M25 grade', unit: 'cum', qty: 110, rate: 7800, category: 'concrete', measured: 0, billed: 0 },
  { id: 6, sno: '6', description: 'RCC work for 5th floor slab M25 grade', unit: 'cum', qty: 60, rate: 8000, category: 'concrete', measured: 0, billed: 0 },
  { id: 7, sno: '7', description: 'Reinforcement steel Fe500 for foundation', unit: 'kg', qty: 18500, rate: 62, category: 'reinforcement', measured: 18500, billed: 18500 },
  { id: 8, sno: '8', description: 'Reinforcement steel Fe500 for columns 1st-4th floor', unit: 'kg', qty: 22000, rate: 64, category: 'reinforcement', measured: 15800, billed: 14000 },
  { id: 9, sno: '9', description: 'Reinforcement steel Fe500 for beams & slabs 3rd-5th floor', unit: 'kg', qty: 28000, rate: 66, category: 'reinforcement', measured: 4500, billed: 0 },
  { id: 10, sno: '10', description: 'Shuttering work for foundation & raft', unit: 'sq.ft', qty: 3200, rate: 85, category: 'shuttering', measured: 3200, billed: 3200 },
  { id: 11, sno: '11', description: 'Shuttering work for 1st-3rd floor columns & beams', unit: 'sq.ft', qty: 8500, rate: 95, category: 'shuttering', measured: 6200, billed: 5800 },
  { id: 12, sno: '12', description: 'Shuttering work for 4th & 5th floor slabs', unit: 'sq.ft', qty: 6000, rate: 100, category: 'shuttering', measured: 0, billed: 0 },
  { id: 13, sno: '13', description: 'Brickwork in 1st class cement mortar for partition walls', unit: 'cum', qty: 180, rate: 4200, category: 'masonry', measured: 0, billed: 0 },
  { id: 14, sno: '14', description: 'AAC block masonry for internal partition walls', unit: 'sq.ft', qty: 12000, rate: 45, category: 'masonry', measured: 8500, billed: 7200 },
  { id: 15, sno: '15', description: '12mm thick cement plaster 1:6 on walls', unit: 'sq.ft', qty: 24000, rate: 28, category: 'plastering', measured: 18500, billed: 16000 },
  { id: 16, sno: '16', description: '6mm thick plaster on ceiling', unit: 'sq.ft', qty: 8000, rate: 22, category: 'plastering', measured: 8000, billed: 8000 },
  { id: 17, sno: '17', description: 'Vitrified tile flooring 600×1200 in living areas', unit: 'sq.ft', qty: 3200, rate: 135, category: 'flooring', measured: 0, billed: 0 },
  { id: 18, sno: '18', description: 'Ceramic tile flooring in bathrooms & kitchen', unit: 'sq.ft', qty: 1800, rate: 78, category: 'flooring', measured: 0, billed: 0 },
  { id: 19, sno: '19', description: 'Interior emulsion painting 2 coats on walls', unit: 'sq.ft', qty: 28000, rate: 18, category: 'painting', measured: 0, billed: 0 },
  { id: 20, sno: '20', description: 'External waterproofing coating on terrace & balconies', unit: 'sq.ft', qty: 4500, rate: 55, category: 'waterproofing', measured: 0, billed: 0 },
]

const MEASUREMENT_HISTORY = {
  3: [
    { date: '2025-09-15', bookNo: 'MB-001', qty: 120, engineer: 'R. Sharma' },
    { date: '2025-09-22', bookNo: 'MB-003', qty: 80, engineer: 'R. Sharma' },
    { date: '2025-10-05', bookNo: 'MB-007', qty: 80, engineer: 'R. Sharma' },
  ],
  4: [
    { date: '2025-10-01', bookNo: 'MB-010', qty: 35, engineer: 'R. Sharma' },
    { date: '2025-10-15', bookNo: 'MB-014', qty: 27, engineer: 'R. Sharma' },
  ],
  8: [
    { date: '2025-10-10', bookNo: 'MB-012', qty: 8200, engineer: 'R. Sharma' },
    { date: '2025-10-20', bookNo: 'MB-018', qty: 7600, engineer: 'R. Sharma' },
  ],
  11: [
    { date: '2025-10-08', bookNo: 'MB-011', qty: 3200, engineer: 'R. Sharma' },
    { date: '2025-10-18', bookNo: 'MB-016', qty: 3000, engineer: 'R. Sharma' },
  ],
  15: [
    { date: '2025-10-02', bookNo: 'MB-009', qty: 8000, engineer: 'R. Sharma' },
    { date: '2025-10-12', bookNo: 'MB-013', qty: 6500, engineer: 'R. Sharma' },
    { date: '2025-10-22', bookNo: 'MB-019', qty: 4000, engineer: 'R. Sharma' },
  ],
}

const BILLING_HISTORY = {
  3: [
    { raNo: 'RA-001', date: '2025-10-01', amount: 780000, status: 'paid' },
    { raNo: 'RA-004', date: '2025-10-20', amount: 390000, status: 'approved' },
  ],
  4: [
    { raNo: 'RA-003', date: '2025-10-15', amount: 221000, status: 'paid' },
  ],
  7: [
    { raNo: 'RA-002', date: '2025-10-10', amount: 1147000, status: 'paid' },
  ],
  8: [
    { raNo: 'RA-005', date: '2025-10-25', amount: 448000, status: 'processing' },
  ],
  11: [
    { raNo: 'RA-006', date: '2025-10-18', amount: 296000, status: 'paid' },
    { raNo: 'RA-008', date: '2025-10-28', amount: 268000, status: 'approved' },
  ],
  14: [
    { raNo: 'RA-009', date: '2025-10-22', amount: 194400, status: 'processing' },
  ],
  15: [
    { raNo: 'RA-007', date: '2025-10-22', amount: 105600, status: 'paid' },
  ],
}

const VARIANCE_ITEMS = [4, 5, 6, 8, 9, 11, 12]

function getStatus(item) {
  const measuredPct = item.qty > 0 ? (item.measured / item.qty) * 100 : 0
  const billedPct = item.qty > 0 ? (item.billed / item.qty) * 100 : 0

  if (measuredPct > 105) return { label: 'Over', color: 'bg-red-100 text-red-700', badge: 'bg-red-500' }
  if (billedPct >= 95) return { label: 'Billed', color: 'bg-purple-100 text-purple-700', badge: 'bg-purple-500' }
  if (measuredPct >= 50) return { label: 'Measured', color: 'bg-green-100 text-green-700', badge: 'bg-green-500' }
  if (measuredPct > 0) return { label: 'In Progress', color: 'bg-blue-100 text-blue-700', badge: 'bg-blue-500' }
  return { label: 'Not Started', color: 'bg-gray-100 text-gray-600', badge: 'bg-gray-400' }
}

function ProgressBar({ value, max, color = '#C85A3E' }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0
  return (
    <div className="w-full h-2 bg-cream-dark rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all"
        style={{ width: `${pct}%`, backgroundColor: color }}
      />
    </div>
  )
}

function formatINR(num) {
  if (num >= 100000) return `₹${(num / 100000).toFixed(2)}L`
  if (num >= 1000) return `₹${(num / 1000).toFixed(1)}K`
  return `₹${num.toLocaleString('en-IN')}`
}

export default function BOQTracker() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [showImport, setShowImport] = useState(false)
  const [boqItems, setBoqItems] = useState(SAMPLE_BOQ)
  const [expandedId, setExpandedId] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const filtered = useMemo(() => {
    let items = boqItems
    if (activeCategory !== 'all') {
      items = items.filter(i => i.category === activeCategory)
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      items = items.filter(i =>
        i.description.toLowerCase().includes(q) ||
        i.sno.includes(q) ||
        i.unit.toLowerCase().includes(q)
      )
    }
    return items
  }, [activeCategory, searchQuery, boqItems])

  const summary = useMemo(() => {
    const totalItems = boqItems.length
    const totalValue = boqItems.reduce((sum, i) => sum + (i.qty * i.rate), 0)
    const totalMeasured = boqItems.reduce((sum, i) => sum + i.measured, 0)
    const totalBilled = boqItems.reduce((sum, i) => sum + i.billed, 0)
    const totalQty = boqItems.reduce((sum, i) => sum + i.qty, 0)
    const measuredPct = totalQty > 0 ? (totalMeasured / totalQty) * 100 : 0
    const billedPct = totalQty > 0 ? (totalBilled / totalQty) * 100 : 0
    return { totalItems, totalValue, totalMeasured, totalBilled, totalQty, measuredPct, billedPct }
  }, [boqItems])

  const categoryBreakdown = useMemo(() => {
    const map = {}
    for (const item of boqItems) {
      if (!map[item.category]) {
        const cat = BOQ_CATEGORIES.find(c => c.key === item.category)
        map[item.category] = {
          key: item.category,
          label: cat?.label || item.category,
          emoji: cat?.emoji || '📦',
          boqValue: 0,
          measuredQty: 0,
          billedQty: 0,
          boqQty: 0,
        }
      }
      const entry = map[item.category]
      entry.boqValue += item.qty * item.rate
      entry.measuredQty += item.measured
      entry.billedQty += item.billed
      entry.boqQty += item.qty
    }
    return Object.values(map).sort((a, b) => b.boqValue - a.boqValue)
  }, [boqItems])

  const handleImport = (e) => {
    e.preventDefault()
    setShowImport(false)
  }

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <div className="min-h-screen bg-cream pb-8">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-ink">📋 BOQ Tracker</h1>
            <p className="text-xs text-muted mt-0.5">Sunshine Apartments — Block A</p>
          </div>
          <button
            onClick={() => setShowImport(true)}
            className="text-xs font-semibold text-white px-4 py-2 rounded-xl active:scale-95 transition-transform"
            style={{ backgroundColor: '#C85A3E' }}
          >
            + Import BOQ
          </button>
        </div>

        {/* Summary Bar */}
        <div className="grid grid-cols-4 gap-3 mt-4">
          <div className="bg-white rounded-xl p-3 shadow-sm text-center">
            <p className="text-[10px] text-muted uppercase tracking-wide">Items</p>
            <p className="text-lg font-bold text-ink mt-0.5">{summary.totalItems}</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm text-center">
            <p className="text-[10px] text-muted uppercase tracking-wide">BOQ Value</p>
            <p className="text-lg font-bold text-ink mt-0.5">{formatINR(summary.totalValue)}</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm text-center">
            <p className="text-[10px] text-muted uppercase tracking-wide">Measured</p>
            <p className="text-lg font-bold text-green-600 mt-0.5">{summary.measuredPct.toFixed(1)}%</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm text-center">
            <p className="text-[10px] text-muted uppercase tracking-wide">Billed</p>
            <p className="text-lg font-bold text-purple-600 mt-0.5">{summary.billedPct.toFixed(1)}%</p>
          </div>
        </div>

        {/* Overall Progress */}
        <div className="mt-3 flex items-center gap-3">
          <div className="flex-1">
            <div className="flex justify-between text-[10px] text-muted mb-1">
              <span>Overall Progress</span>
              <span>{summary.measuredPct.toFixed(1)}%</span>
            </div>
            <div className="w-full h-2.5 bg-cream-dark rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{ width: `${summary.measuredPct}%`, backgroundColor: '#C85A3E' }}
              />
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="mt-3 relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted text-sm">🔍</span>
          <input
            type="text"
            placeholder="Search BOQ items..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full bg-white rounded-xl pl-9 pr-4 py-2.5 text-sm text-ink placeholder:text-gray-400 border-0"
          />
        </div>

        {/* Category filter */}
        <div className="mt-3 flex gap-1.5 overflow-x-auto pb-1 -mx-5 px-5 scrollbar-hide">
          <button
            onClick={() => setActiveCategory('all')}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
              activeCategory === 'all' ? 'text-white' : 'bg-cream text-ink'
            }`}
            style={activeCategory === 'all' ? { backgroundColor: '#C85A3E' } : {}}
          >
            All
          </button>
          {BOQ_CATEGORIES.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-colors whitespace-nowrap ${
                activeCategory === cat.key ? 'text-white' : 'bg-cream text-ink'
              }`}
              style={activeCategory === cat.key ? { backgroundColor: '#C85A3E' } : {}}
            >
              {cat.emoji} {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 mt-4">
        {/* Category Breakdown */}
        {activeCategory === 'all' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm mb-4">
            <h3 className="text-sm font-bold text-ink mb-3">Category Breakdown</h3>
            <div className="space-y-3">
              {categoryBreakdown.map(cat => {
                const measuredPct = cat.boqQty > 0 ? (cat.measuredQty / cat.boqQty) * 100 : 0
                const billedPct = cat.boqQty > 0 ? (cat.billedQty / cat.boqQty) * 100 : 0
                return (
                  <div key={cat.key} className="flex items-center gap-3">
                    <span className="text-lg">{cat.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-medium text-ink truncate">{cat.label}</span>
                        <span className="text-[10px] text-muted">{formatINR(cat.boqValue)}</span>
                      </div>
                      <div className="flex gap-1.5 items-center">
                        <div className="flex-1 h-1.5 bg-cream-dark rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${measuredPct}%`, backgroundColor: '#C85A3E' }}
                          />
                        </div>
                        <div className="w-14 h-1.5 bg-cream-dark rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{ width: `${billedPct}%`, backgroundColor: '#8B5CF6' }}
                          />
                        </div>
                        <span className="text-[10px] text-muted w-10 text-right">
                          {measuredPct.toFixed(0)}%
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-1.5 rounded-full" style={{ backgroundColor: '#C85A3E' }} />
                <span className="text-[10px] text-muted">Measured</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-1.5 rounded-full bg-purple-500" />
                <span className="text-[10px] text-muted">Billed</span>
              </div>
            </div>
          </div>
        )}

        {/* Variance Alerts */}
        {VARIANCE_ITEMS.length > 0 && (
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 shadow-sm mb-4">
            <h3 className="text-sm font-bold text-red-800 mb-2">⚠️ Rate Variance Alerts</h3>
            <div className="space-y-1.5">
              {boqItems.filter(i => VARIANCE_ITEMS.includes(i.id)).map(item => {
                const cat = BOQ_CATEGORIES.find(c => c.key === item.category)
                return (
                  <div key={item.id} className="flex items-center justify-between text-xs">
                    <span className="text-red-700">
                      {cat?.emoji} {item.description.substring(0, 40)}...
                    </span>
                    <span className="font-medium text-red-600">BOQ: {formatINR(item.rate)}/{item.unit}</span>
                  </div>
                )
              })}
            </div>
            <p className="text-[10px] text-red-600 mt-2">Actual rates exceeding BOQ rates. Review before next RA bill.</p>
          </div>
        )}

        {/* BOQ Items */}
        <div className="space-y-2.5">
          {filtered.map(item => {
            const measuredPct = item.qty > 0 ? (item.measured / item.qty) * 100 : 0
            const billedPct = item.qty > 0 ? (item.billed / item.qty) * 100 : 0
            const balance = item.qty - item.measured
            const isExpanded = expandedId === item.id
            const status = getStatus(item)
            const isVariance = VARIANCE_ITEMS.includes(item.id)
            const cat = BOQ_CATEGORIES.find(c => c.key === item.category)
            const amount = item.qty * item.rate

            return (
              <div
                key={item.id}
                onClick={() => toggleExpand(item.id)}
                className={`bg-white rounded-2xl shadow-sm active:scale-[0.99] transition-all cursor-pointer ${
                  isExpanded ? 'ring-2 ring-terracotta/30' : ''
                } ${isVariance ? 'border border-red-200' : ''}`}
              >
                <div className="p-4">
                  {/* Header row */}
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-cream flex items-center justify-center text-[10px] font-bold text-muted">
                        {item.sno}
                      </span>
                      <div className="min-w-0 flex-1">
                        <h4 className="text-sm font-semibold text-ink leading-tight line-clamp-2">
                          {item.description}
                        </h4>
                        <span className="text-[10px] text-muted">
                          {cat?.emoji} {cat?.label}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 ml-2 flex-shrink-0">
                      {isVariance && <span className="text-xs">⚠️</span>}
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${status.color}`}>
                        {status.label}
                      </span>
                    </div>
                  </div>

                  {/* Values row */}
                  <div className="flex items-center gap-4 mb-2.5">
                    <div className="flex items-center gap-3 text-[11px]">
                      <div>
                        <span className="text-muted">Qty: </span>
                        <span className="font-semibold text-ink">{item.qty.toLocaleString('en-IN')}</span>
                      </div>
                      <div>
                        <span className="text-muted">Rate: </span>
                        <span className="font-semibold text-ink">{formatINR(item.rate)}</span>
                      </div>
                      <div>
                        <span className="text-muted">Amt: </span>
                        <span className="font-bold text-ink">{formatINR(amount)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Mini stats */}
                  <div className="flex items-center gap-4 mb-2 text-[11px]">
                    <span className="text-muted">
                      Measured: <span className="font-semibold text-green-700">{measuredPct.toFixed(1)}%</span>
                    </span>
                    <span className="text-muted">
                      Billed: <span className="font-semibold text-purple-700">{billedPct.toFixed(1)}%</span>
                    </span>
                    <span className="text-muted">
                      Balance: <span className="font-semibold text-ink">{balance.toLocaleString('en-IN')} {item.unit}</span>
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div className="flex items-center gap-2">
                    <div className="flex-1 flex gap-1 h-2 rounded-full overflow-hidden bg-cream-dark">
                      <div
                        className="h-full rounded-l-full"
                        style={{ width: `${Math.min(measuredPct, 100)}%`, backgroundColor: '#C85A3E', opacity: 0.3 + (measuredPct / 200) }}
                      />
                      <div
                        className="h-full rounded-r-full"
                        style={{ width: `${Math.min(billedPct, 100)}%`, backgroundColor: '#8B5CF6', opacity: 0.3 + (billedPct / 200) }}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-ink w-8 text-right">{measuredPct.toFixed(0)}%</span>
                  </div>
                </div>

                {/* Expanded Details */}
                {isExpanded && (
                  <div className="px-4 pb-4 border-t border-gray-100">
                    {/* Measurement History */}
                    <div className="mt-3">
                      <h5 className="text-xs font-bold text-ink mb-2">📏 Measurement History</h5>
                      {MEASUREMENT_HISTORY[item.id] ? (
                        <div className="space-y-1.5">
                          {MEASUREMENT_HISTORY[item.id].map((m, idx) => (
                            <div key={idx} className="flex items-center justify-between bg-cream/50 rounded-lg px-3 py-2 text-xs">
                              <div>
                                <span className="font-medium text-ink">{m.bookNo}</span>
                                <span className="text-muted ml-2">{m.date}</span>
                              </div>
                              <div className="text-right">
                                <span className="font-bold text-ink">{m.qty.toLocaleString('en-IN')} {item.unit}</span>
                                <span className="text-muted ml-2">{m.engineer}</span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-muted italic">No measurements recorded</p>
                      )}
                    </div>

                    {/* Billing History */}
                    <div className="mt-3">
                      <h5 className="text-xs font-bold text-ink mb-2">💰 Billing History</h5>
                      {BILLING_HISTORY[item.id] ? (
                        <div className="space-y-1.5">
                          {BILLING_HISTORY[item.id].map((b, idx) => (
                            <div key={idx} className="flex items-center justify-between bg-cream/50 rounded-lg px-3 py-2 text-xs">
                              <div>
                                <span className="font-medium text-ink">{b.raNo}</span>
                                <span className="text-muted ml-2">{b.date}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="font-bold text-ink">{formatINR(b.amount)}</span>
                                <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-medium ${
                                  b.status === 'paid' ? 'bg-green-100 text-green-700' :
                                  b.status === 'approved' ? 'bg-blue-100 text-blue-700' :
                                  'bg-yellow-100 text-yellow-700'
                                }`}>
                                  {b.status}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-muted italic">No RA bills raised</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <span className="text-4xl">📋</span>
            <p className="text-sm text-muted mt-2">No BOQ items found</p>
            <p className="text-xs text-muted mt-1">Try a different filter or import a BOQ</p>
          </div>
        )}
      </div>

      {/* Import Modal */}
      {showImport && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowImport(false)} />
          <div className="relative bg-paper rounded-t-[2rem] sm:rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto m-0 sm:m-4 shadow-xl">
            <div className="sticky top-0 bg-paper px-5 pt-4 pb-3 z-10 flex items-center justify-between border-b border-gray-100">
              <h2 className="text-lg font-bold text-ink">Import BOQ</h2>
              <button onClick={() => setShowImport(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream text-ink text-sm">
                ✕
              </button>
            </div>
            <div className="p-5">
              <p className="text-sm text-muted mb-4">Import your Bill of Quantities from CSV or paste data directly.</p>

              <div className="bg-cream rounded-xl p-4 mb-4">
                <p className="text-xs font-semibold text-ink mb-2">Expected CSV format:</p>
                <code className="text-[10px] text-muted block leading-relaxed">
                  S.No, Item Description, Unit, BOQ Qty, BOQ Rate, Category<br />
                  1, Excavation for foundation, cum, 450, 180, earthwork
                </code>
              </div>

              <form onSubmit={handleImport}>
                <label className="block">
                  <span className="text-xs font-medium text-ink mb-1 block">Paste BOQ Data</span>
                  <textarea
                    rows={8}
                    placeholder="Paste your BOQ data here...&#10;S.No | Description | Unit | Qty | Rate | Category"
                    className="w-full bg-white rounded-xl p-3 text-xs text-ink border-0 resize-none"
                  />
                </label>
                <div className="flex gap-2 mt-4">
                  <button
                    type="button"
                    onClick={() => setShowImport(false)}
                    className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-cream text-ink"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white"
                    style={{ backgroundColor: '#C85A3E' }}
                  >
                    Import
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
