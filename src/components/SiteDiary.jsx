import { useState, useMemo } from 'react'

const WEATHER_OPTIONS = [
  { key: 'sunny', label: 'Sunny', emoji: '☀️' },
  { key: 'cloudy', label: 'Cloudy', emoji: '☁️' },
  { key: 'rainy', label: 'Rainy', emoji: '🌧️' },
  { key: 'hot', label: 'Very Hot', emoji: '🔥' },
  { key: 'windy', label: 'Windy', emoji: '💨' },
  { key: 'other', label: 'Other', emoji: '🌤️' },
]

const WORK_CATEGORIES = [
  { key: 'earthwork', label: 'Earthwork', emoji: '🏗️' },
  { key: 'concrete', label: 'Concrete', emoji: '🧱' },
  { key: 'reinforcement', label: 'Steel Fixing', emoji: '🔩' },
  { key: 'shuttering', label: 'Shuttering', emoji: '🪵' },
  { key: 'masonry', label: 'Masonry', emoji: '🧱' },
  { key: 'plastering', label: 'Plastering', emoji: '🎨' },
  { key: 'flooring', label: 'Flooring', emoji: '🏠' },
  { key: 'painting', label: 'Painting', emoji: '🖌️' },
  { key: 'plumbing', label: 'Plumbing', emoji: '🔧' },
  { key: 'electrical', label: 'Electrical', emoji: '⚡' },
  { key: 'waterproofing', label: 'Waterproofing', emoji: '🚰' },
  { key: 'finishing', label: 'Finishing', emoji: '📐' },
]

const SAMPLE_ENTRIES = [
  {
    id: 1,
    date: '2025-10-25',
    weather: 'sunny',
    temperature: '32°C',
    wind: 'NE, 8 km/h',
    workers: {
      mason: 12,
      helper: 15,
      carpenter: 5,
      steelFixer: 4,
      plumber: 2,
      electrician: 3,
      painter: 0,
      other: 2,
    },
    materialsReceived: [
      { name: 'OPC 53 Cement', qty: '200 bags', unit: 'bags' },
      { name: 'TMT 12mm Steel', qty: '2.5 tonnes', unit: 'tonnes' },
      { name: 'M-Sand', qty: '5 brass', unit: 'brass' },
    ],
    materialsConsumed: [
      { name: 'OPC 53 Cement', qty: '150 bags', unit: 'bags' },
      { name: 'TMT 12mm Steel', qty: '1.8 tonnes', unit: 'tonnes' },
      { name: 'River Sand', qty: '3 brass', unit: 'brass' },
    ],
    workDone: [
      {
        category: 'shuttering',
        description: '5th floor slab shuttering completed — props, centering and decking done',
        location: '5th Floor — Slab Area',
        progress: 30,
        boqRef: 'Item 12',
      },
      {
        category: 'reinforcement',
        description: '5th floor slab reinforcement TMT 12mm & 8mm placed and tied',
        location: '5th Floor — Slab Area',
        progress: 15,
        boqRef: 'Item 9',
      },
      {
        category: 'masonry',
        description: 'Ground floor AAC block partition wall — 10th unit complete',
        location: 'Ground Floor — Units 1-10',
        progress: 8,
        boqRef: 'Item 14',
      },
    ],
    workPlanned: 'Pour 5th floor slab concrete M25 tomorrow morning. Continue AAC block masonry for GF units 11-15.',
    visitors: [],
    remarks: 'Steel QC check passed for 5th floor slab reinforcement. Cement stock adequate for next 3 days.',
    engineer: 'R. Sharma',
    status: 'submitted',
    submittedAt: '2025-10-25T18:30:00',
  },
  {
    id: 2,
    date: '2025-10-24',
    weather: 'sunny',
    temperature: '31°C',
    wind: 'E, 5 km/h',
    workers: {
      mason: 10,
      helper: 14,
      carpenter: 4,
      steelFixer: 3,
      plumber: 2,
      electrician: 2,
      painter: 0,
      other: 2,
    },
    materialsReceived: [
      { name: 'TMT 12mm Steel', qty: '5 tonnes', unit: 'tonnes' },
      { name: '20mm Aggregate', qty: '15 brass', unit: 'brass' },
    ],
    materialsConsumed: [
      { name: 'TMT 12mm Steel', qty: '2.8 tonnes', unit: 'tonnes' },
      { name: '20mm Aggregate', qty: '10 brass', unit: 'brass' },
    ],
    workDone: [
      {
        category: 'reinforcement',
        description: '4th floor slab reinforcement completed — main bars and distribution steel',
        location: '4th Floor — Full Slab',
        progress: 20,
        boqRef: 'Item 8',
      },
      {
        category: 'shuttering',
        description: '5th floor props and centering installation started',
        location: '5th Floor',
        progress: 10,
        boqRef: 'Item 12',
      },
      {
        category: 'plastering',
        description: '3rd floor internal wall plaster 80% complete',
        location: '3rd Floor',
        progress: 10,
        boqRef: 'Item 15',
      },
    ],
    workPlanned: 'Complete 5th floor shuttering props. Start 3rd floor external plaster. Pour 4th floor slab.',
    visitors: [
      { name: 'Mr. Kumar', designation: 'Structural Engineer', purpose: '4th floor slab reinforcement QC inspection' },
    ],
    remarks: 'Reinforcement QC passed by structural engineer. All bars as per drawing. Shuttering team mobilized for 5th floor.',
    engineer: 'R. Sharma',
    status: 'submitted',
    submittedAt: '2025-10-24T19:00:00',
  },
  {
    id: 3,
    date: '2025-10-23',
    weather: 'cloudy',
    temperature: '29°C',
    wind: 'W, 12 km/h',
    workers: {
      mason: 10,
      helper: 12,
      carpenter: 4,
      steelFixer: 3,
      plumber: 1,
      electrician: 2,
      painter: 0,
      other: 1,
    },
    materialsReceived: [
      { name: 'River Sand', qty: '10 brass', unit: 'brass' },
      { name: 'OPC 53 Cement', qty: '100 bags', unit: 'bags' },
      { name: 'TMT 10mm Steel', qty: '1 tonne', unit: 'tonnes' },
    ],
    materialsConsumed: [
      { name: 'River Sand', qty: '8 brass', unit: 'brass' },
      { name: 'OPC 53 Cement', qty: '80 bags', unit: 'bags' },
    ],
    workDone: [
      {
        category: 'masonry',
        description: 'Ground floor brickwork for lift core wall completed',
        location: 'Ground Floor — Lift Core',
        progress: 5,
        boqRef: 'Item 13',
      },
      {
        category: 'concrete',
        description: '2nd floor column concreting M30 completed',
        location: '2nd Floor — Columns',
        progress: 5,
        boqRef: 'Item 4',
      },
    ],
    workPlanned: 'Start 5th floor slab shuttering. Continue 3rd floor plastering work.',
    visitors: [],
    remarks: 'Heavy clouds in afternoon, work stopped at 4 PM. No rain impact.',
    engineer: 'R. Sharma',
    status: 'submitted',
    submittedAt: '2025-10-23T17:45:00',
  },
]

const WORKER_LABELS = {
  mason: 'Mason',
  helper: 'Helper',
  carpenter: 'Carpenter',
  steelFixer: 'Steel Fixer',
  plumber: 'Plumber',
  electrician: 'Electrician',
  painter: 'Painter',
  other: 'Other',
}

function WeatherIcon({ weather }) {
  const w = WEATHER_OPTIONS.find(o => o.key === weather)
  return <span title={w?.label}>{w?.emoji || '🌤️'}</span>
}

function formatINR(num) {
  if (num >= 100000) return `₹${(num / 100000).toFixed(2)}L`
  if (num >= 1000) return `₹${(num / 1000).toFixed(1)}K`
  return `₹${num.toLocaleString('en-IN')}`
}

export default function SiteDiary() {
  const [activeTab, setActiveTab] = useState('today')
  const [entries, setEntries] = useState(SAMPLE_ENTRIES)
  const [showNewForm, setShowNewForm] = useState(false)
  const [expandedId, setExpandedId] = useState(null)

  const todayStr = '2025-10-25'

  const filtered = useMemo(() => {
    if (activeTab === 'today') return entries.filter(e => e.date === todayStr)
    if (activeTab === 'week') {
      const today = new Date(todayStr)
      const weekStart = new Date(today)
      weekStart.setDate(today.getDate() - today.getDay())
      return entries.filter(e => {
        const d = new Date(e.date)
        return d >= weekStart && d <= today
      })
    }
    return entries
  }, [activeTab, entries, todayStr])

  const getTotalWorkers = (entry) => {
    return Object.values(entry.workers).reduce((a, b) => a + b, 0)
  }

  const toggleWorkDone = (id) => {
    setExpandedId(expandedId === id ? null : id)
  }

  return (
    <div className="min-h-screen bg-cream pb-8">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-ink">📔 Site Diary</h1>
            <p className="text-xs text-muted mt-0.5">Sunshine Apartments — Block A</p>
          </div>
          <button
            onClick={() => setShowNewForm(true)}
            className="text-xs font-semibold text-white px-4 py-2 rounded-xl active:scale-95 transition-transform"
            style={{ backgroundColor: '#C85A3E' }}
          >
            + New Entry
          </button>
        </div>

        {/* Date Picker */}
        <div className="mt-3">
          <input
            type="date"
            value={todayStr}
            readOnly
            className="w-full bg-white rounded-xl px-4 py-2.5 text-sm text-ink border-0"
          />
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mt-3 bg-cream rounded-xl p-1">
          {[
            { key: 'today', label: 'Today' },
            { key: 'week', label: 'This Week' },
            { key: 'month', label: 'This Month' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2 rounded-lg text-xs font-medium transition-colors ${
                activeTab === tab.key ? 'text-white shadow-sm' : 'text-muted'
              }`}
              style={activeTab === tab.key ? { backgroundColor: '#C85A3E' } : {}}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 mt-4">
        {/* Diary Entries */}
        <div className="space-y-4">
          {filtered.map(entry => {
            const totalWorkers = getTotalWorkers(entry)
            const isExpanded = expandedId === entry.id
            const dateObj = new Date(entry.date + 'T00:00:00')
            const dateDisplay = dateObj.toLocaleDateString('en-IN', {
              weekday: 'short',
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })

            return (
              <div
                key={entry.id}
                className="bg-white rounded-2xl shadow-sm active:scale-[0.99] transition-all"
              >
                {/* Date & Weather Header */}
                <div
                  onClick={() => toggleWorkDone(entry.id)}
                  className="p-4 cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-sm font-bold text-ink">{dateDisplay}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <WeatherIcon weather={entry.weather} />
                        <span className="text-xs text-muted">
                          {WEATHER_OPTIONS.find(w => w.key === entry.weather)?.label}
                          {entry.temperature && ` • ${entry.temperature}`}
                          {entry.wind && ` • ${entry.wind}`}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {entry.status === 'submitted' && (
                        <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">
                          ✓ Submitted
                        </span>
                      )}
                      <span className="text-lg">{isExpanded ? '▼' : '▶'}</span>
                    </div>
                  </div>

                  {/* Quick Stats */}
                  <div className="flex items-center gap-4 mt-3">
                    <div className="flex items-center gap-1 bg-cream/80 rounded-lg px-2.5 py-1.5">
                      <span className="text-sm">👷</span>
                      <span className="text-xs font-bold text-ink">{totalWorkers}</span>
                      <span className="text-[10px] text-muted">workers</span>
                    </div>
                    <div className="flex items-center gap-1 bg-cream/80 rounded-lg px-2.5 py-1.5">
                      <span className="text-sm">📦</span>
                      <span className="text-xs font-medium text-ink">{entry.materialsReceived.length} in</span>
                    </div>
                    <div className="flex items-center gap-1 bg-cream/80 rounded-lg px-2.5 py-1.5">
                      <span className="text-sm">📤</span>
                      <span className="text-xs font-medium text-ink">{entry.materialsConsumed.length} out</span>
                    </div>
                    <div className="flex items-center gap-1 bg-cream/80 rounded-lg px-2.5 py-1.5">
                      <span className="text-sm">✅</span>
                      <span className="text-xs font-medium text-ink">{entry.workDone.length} tasks</span>
                    </div>
                  </div>
                </div>

                {/* Expanded Content */}
                {isExpanded && (
                  <div className="px-4 pb-4 border-t border-gray-100">
                    {/* Workers Breakdown */}
                    <div className="mt-3">
                      <h5 className="text-xs font-bold text-ink mb-2">👷 Workers on Site</h5>
                      <div className="flex flex-wrap gap-1.5">
                        {Object.entries(entry.workers).map(([role, count]) => {
                          if (count === 0) return null
                          return (
                            <span key={role} className="text-[10px] bg-cream px-2 py-1 rounded-lg text-ink font-medium">
                              {WORKER_LABELS[role]}: {count}
                            </span>
                          )
                        })}
                      </div>
                    </div>

                    {/* Materials Received */}
                    <div className="mt-3">
                      <h5 className="text-xs font-bold text-ink mb-2">📦 Materials Received</h5>
                      {entry.materialsReceived.length > 0 ? (
                        <div className="space-y-1.5">
                          {entry.materialsReceived.map((m, idx) => (
                            <div key={idx} className="flex items-center justify-between bg-green-50 rounded-lg px-3 py-2 text-xs">
                              <span className="text-ink font-medium">{m.name}</span>
                              <span className="font-bold text-green-700">+{m.qty} {m.unit}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-muted italic">No materials received today</p>
                      )}
                    </div>

                    {/* Materials Consumed */}
                    <div className="mt-3">
                      <h5 className="text-xs font-bold text-ink mb-2">📤 Materials Consumed</h5>
                      {entry.materialsConsumed.length > 0 ? (
                        <div className="space-y-1.5">
                          {entry.materialsConsumed.map((m, idx) => (
                            <div key={idx} className="flex items-center justify-between bg-orange-50 rounded-lg px-3 py-2 text-xs">
                              <span className="text-ink font-medium">{m.name}</span>
                              <span className="font-bold text-orange-700">-{m.qty} {m.unit}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="text-xs text-muted italic">No materials consumed today</p>
                      )}
                    </div>

                    {/* Work Done */}
                    <div className="mt-3">
                      <h5 className="text-xs font-bold text-ink mb-2">🔨 Work Done Today</h5>
                      <div className="space-y-2">
                        {entry.workDone.map((work, idx) => {
                          const cat = WORK_CATEGORIES.find(c => c.key === work.category)
                          return (
                            <div key={idx} className="bg-cream/50 rounded-xl p-3">
                              <div className="flex items-start justify-between">
                                <div className="flex-1 min-w-0">
                                  <span className="text-xs">
                                    {cat?.emoji} <span className="font-medium text-ink">{work.description}</span>
                                  </span>
                                  <div className="flex items-center gap-2 mt-1.5 text-[10px] text-muted">
                                    <span>📍 {work.location}</span>
                                    {work.boqRef && <span>📋 {work.boqRef}</span>}
                                  </div>
                                </div>
                                <div className="ml-2 flex-shrink-0">
                                  <div className="w-12 text-right">
                                    <span className="text-[10px] font-bold text-ink">{work.progress}%</span>
                                  </div>
                                  <div className="w-12 h-1.5 bg-cream-dark rounded-full overflow-hidden mt-0.5">
                                    <div
                                      className="h-full rounded-full"
                                      style={{ width: `${work.progress}%`, backgroundColor: '#C85A3E' }}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    {/* Tomorrow's Plan */}
                    {entry.workPlanned && (
                      <div className="mt-3 bg-blue-50 border border-blue-100 rounded-xl p-3">
                        <h5 className="text-xs font-bold text-blue-800 mb-1">📅 Tomorrow's Plan</h5>
                        <p className="text-xs text-blue-900 leading-relaxed">{entry.workPlanned}</p>
                      </div>
                    )}

                    {/* Visitors */}
                    {entry.visitors.length > 0 && (
                      <div className="mt-3">
                        <h5 className="text-xs font-bold text-ink mb-2">👤 Visitors / Officials</h5>
                        <div className="space-y-1.5">
                          {entry.visitors.map((v, idx) => (
                            <div key={idx} className="bg-cream/50 rounded-lg px-3 py-2 text-xs">
                              <span className="font-medium text-ink">{v.name}</span>
                              <span className="text-muted"> — {v.designation}</span>
                              <p className="text-muted mt-0.5">{v.purpose}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Remarks */}
                    {entry.remarks && (
                      <div className="mt-3">
                        <h5 className="text-xs font-bold text-ink mb-1">📝 Remarks</h5>
                        <p className="text-xs text-muted leading-relaxed bg-cream/50 rounded-xl p-3">
                          {entry.remarks}
                        </p>
                      </div>
                    )}

                    {/* Engineer & Signature */}
                    <div className="mt-4 flex items-center justify-between pt-3 border-t border-gray-100">
                      <div>
                        <p className="text-xs text-muted">Engineer</p>
                        <p className="text-xs font-medium text-ink">{entry.engineer}</p>
                      </div>
                      {entry.status === 'submitted' && (
                        <div className="text-right">
                          <p className="text-[10px] text-muted">
                            Submitted: {new Date(entry.submittedAt).toLocaleString('en-IN', {
                              day: 'numeric',
                              month: 'short',
                              hour: '2-digit',
                              minute: '2-digit',
                            })}
                          </p>
                        </div>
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
            <span className="text-4xl">📔</span>
            <p className="text-sm text-muted mt-2">No diary entries found</p>
            <p className="text-xs text-muted mt-1">Create a new entry for this period</p>
          </div>
        )}
      </div>

      {/* New Diary Entry Modal */}
      {showNewForm && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowNewForm(false)} />
          <div className="relative bg-paper rounded-t-[2rem] sm:rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto m-0 sm:m-4 shadow-xl">
            <div className="sticky top-0 bg-paper px-5 pt-4 pb-3 z-10 flex items-center justify-between border-b border-gray-100">
              <h2 className="text-lg font-bold text-ink">New Diary Entry</h2>
              <button onClick={() => setShowNewForm(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream text-ink text-sm">
                ✕
              </button>
            </div>
            <div className="p-5 space-y-3">
              {/* Date */}
              <div>
                <label className="text-xs font-medium text-ink mb-1 block">Date</label>
                <input
                  type="date"
                  defaultValue={todayStr}
                  className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                />
              </div>

              {/* Weather */}
              <div>
                <label className="text-xs font-medium text-ink mb-1 block">Weather</label>
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {WEATHER_OPTIONS.map(w => (
                    <button
                      key={w.key}
                      type="button"
                      className="flex-shrink-0 flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-gray-200 text-xs"
                    >
                      <span>{w.emoji}</span>
                      <span className="text-ink">{w.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Temperature & Wind */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-ink mb-1 block">Temperature</label>
                  <input
                    type="text"
                    placeholder="e.g. 32°C"
                    className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-ink mb-1 block">Wind (dir / speed)</label>
                  <input
                    type="text"
                    placeholder="e.g. NE, 8 km/h"
                    className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                  />
                </div>
              </div>

              {/* Workers */}
              <div>
                <label className="text-xs font-medium text-ink mb-1 block">Workers Present</label>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(WORKER_LABELS).map(([key, label]) => (
                    <div key={key} className="flex items-center gap-2 bg-white rounded-xl px-3 py-2">
                      <span className="text-xs text-ink flex-1">{label}</span>
                      <input
                        type="number"
                        min="0"
                        defaultValue="0"
                        className="w-12 bg-cream rounded-lg px-2 py-1 text-xs text-ink text-right border-0"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* Materials Received */}
              <div>
                <label className="text-xs font-medium text-ink mb-1 block">Materials Received</label>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Material name"
                      className="flex-1 bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                    />
                    <input
                      type="text"
                      placeholder="Qty"
                      className="w-20 bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                    />
                    <input
                      type="text"
                      placeholder="Unit"
                      className="w-20 bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                    />
                  </div>
                  <button
                    type="button"
                    className="text-xs text-terracotta font-medium"
                  >
                    + Add another material
                  </button>
                </div>
              </div>

              {/* Materials Consumed */}
              <div>
                <label className="text-xs font-medium text-ink mb-1 block">Materials Consumed</label>
                <div className="space-y-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Material name"
                      className="flex-1 bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                    />
                    <input
                      type="text"
                      placeholder="Qty"
                      className="w-20 bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                    />
                    <input
                      type="text"
                      placeholder="Unit"
                      className="w-20 bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                    />
                  </div>
                  <button
                    type="button"
                    className="text-xs text-terracotta font-medium"
                  >
                    + Add another material
                  </button>
                </div>
              </div>

              {/* Work Done */}
              <div>
                <label className="text-xs font-medium text-ink mb-1 block">Work Done Today</label>
                <div className="space-y-2">
                  <select className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0">
                    <option value="">Select category...</option>
                    {WORK_CATEGORIES.map(cat => (
                      <option key={cat.key} value={cat.key}>{cat.emoji} {cat.label}</option>
                    ))}
                  </select>
                  <textarea
                    rows={2}
                    placeholder="Describe the work done..."
                    className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0 resize-none"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Location"
                      className="bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                    />
                    <input
                      type="number"
                      placeholder="Progress %"
                      className="bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                    />
                  </div>
                  <select className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0">
                    <option value="">Link to BOQ item (optional)...</option>
                    <option value="3">2 — RCC foundation & raft M25</option>
                    <option value="4">3 — RCC columns 1st-2nd floor M30</option>
                    <option value="9">8 — Steel for beams & slabs 3rd-5th floor</option>
                    <option value="11">11 — Shuttering 1st-3rd floor</option>
                    <option value="14">14 — AAC block masonry</option>
                    <option value="15">15 — Plastering 12mm walls</option>
                  </select>
                </div>
              </div>

              {/* Work Planned */}
              <div>
                <label className="text-xs font-medium text-ink mb-1 block">Work Planned for Tomorrow</label>
                <textarea
                  rows={2}
                  placeholder="What's planned for tomorrow..."
                  className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0 resize-none"
                />
              </div>

              {/* Visitors */}
              <div>
                <label className="text-xs font-medium text-ink mb-1 block">Visitors / Officials</label>
                <div className="space-y-2">
                  <input
                    type="text"
                    placeholder="Name"
                    className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      placeholder="Designation"
                      className="bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                    />
                    <input
                      type="text"
                      placeholder="Purpose of visit"
                      className="bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                    />
                  </div>
                </div>
              </div>

              {/* Remarks */}
              <div>
                <label className="text-xs font-medium text-ink mb-1 block">Remarks / Notes</label>
                <textarea
                  rows={3}
                  placeholder="Any observations, issues, or notes..."
                  className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0 resize-none"
                />
              </div>

              {/* Engineer */}
              <div>
                <label className="text-xs font-medium text-ink mb-1 block">Engineer Name</label>
                <input
                  type="text"
                  defaultValue="R. Sharma"
                  className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewForm(false)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-cream text-ink"
                >
                  Save Draft
                </button>
                <button
                  type="button"
                  onClick={() => setShowNewForm(false)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white"
                  style={{ backgroundColor: '#C85A3E' }}
                >
                  Submit Entry
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
