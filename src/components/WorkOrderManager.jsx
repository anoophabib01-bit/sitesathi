import { useState, useMemo } from 'react'

const SAMPLE_WORK_ORDERS = [
  {
    id: 'WO-2025-001',
    contractor: 'Arun Electricals',
    description: 'Electrical wiring, conduit, and fixture installation for 3rd & 4th floor',
    category: 'electrical',
    location: '3rd & 4th Floor',
    boqRef: 'WO Ref',
    dateIssued: '2025-10-01',
    dateRequired: '2025-11-15',
    status: 'In Progress',
    value: 45000,
    completionPct: 55,
    remarks: 'Conduit work complete on 3rd floor. Wiring in progress on 4th.',
    measurements: [
      { date: '2025-10-10', desc: '3rd floor conduit complete', pct: 30 },
      { date: '2025-10-20', desc: '4th floor conduit complete', pct: 25 },
    ],
    milestones: [
      { stage: 'Issued', date: '2025-10-01' },
      { stage: 'In Progress', date: '2025-10-10' },
    ],
  },
  {
    id: 'WO-2025-002',
    contractor: 'Sri Lakshmi Plumbing',
    description: 'Plumbing pipework, fixtures, and drainage for 4th floor',
    category: 'plumbing',
    location: '4th Floor',
    boqRef: 'WO Ref',
    dateIssued: '2025-10-05',
    dateRequired: '2025-11-20',
    status: 'Issued',
    value: 28000,
    completionPct: 0,
    remarks: 'Awaiting material delivery — CPVC pipes on order',
    measurements: [],
    milestones: [
      { stage: 'Issued', date: '2025-10-05' },
    ],
  },
  {
    id: 'WO-2025-003',
    contractor: 'Ramesh Contractor',
    description: 'Shuttering and formwork for 5th floor slab with props and centering',
    category: 'shuttering',
    location: '5th Floor',
    boqRef: 'WO Ref',
    dateIssued: '2025-10-15',
    dateRequired: '2025-11-10',
    status: 'In Progress',
    value: 35000,
    completionPct: 30,
    remarks: 'Props placed on east and west sides. Slab shuttering 30% done.',
    measurements: [
      { date: '2025-10-20', desc: 'Props placed, east side', pct: 15 },
      { date: '2025-10-25', desc: 'Slab shuttering 30% complete', pct: 15 },
    ],
    milestones: [
      { stage: 'Issued', date: '2025-10-15' },
      { stage: 'In Progress', date: '2025-10-20' },
    ],
  },
  {
    id: 'WO-2025-004',
    contractor: 'Manjunath Masonry',
    description: 'Brickwork for ground floor partition walls with mortar',
    category: 'masonry',
    location: 'Ground Floor',
    boqRef: 'WO Ref',
    dateIssued: '2025-09-15',
    dateRequired: '2025-10-15',
    status: 'Completed',
    value: 18000,
    completionPct: 100,
    remarks: 'Completed on time. Quality approved by site engineer.',
    measurements: [
      { date: '2025-09-25', desc: '50% brickwork complete', pct: 50 },
      { date: '2025-10-10', desc: 'Full brickwork + plaster done', pct: 50 },
    ],
    milestones: [
      { stage: 'Issued', date: '2025-09-15' },
      { stage: 'In Progress', date: '2025-09-20' },
      { stage: 'Completed', date: '2025-10-12' },
    ],
  },
]

const SUBCONTRACTORS = [
  { name: 'Arun Electricals', category: 'electrical' },
  { name: 'Sri Lakshmi Plumbing', category: 'plumbing' },
  { name: 'Ramesh Contractor', category: 'shuttering' },
  { name: 'Manjunath Masonry', category: 'masonry' },
  { name: 'RK Concrete Works', category: 'concrete' },
  { name: 'BS Steel Fixers', category: 'reinforcement' },
  { name: 'Krishna Painting', category: 'painting' },
  { name: 'Metro Tiling', category: 'flooring' },
  { name: 'Shine Waterproofing', category: 'waterproofing' },
]

const CATEGORIES = [
  { key: 'earthwork', label: 'Earthwork & Excavation', emoji: '🏗️' },
  { key: 'concrete', label: 'Concrete Work', emoji: '🧱' },
  { key: 'reinforcement', label: 'Reinforcement Steel', emoji: '🔩' },
  { key: 'shuttering', label: 'Shuttering / Formwork', emoji: '🪵' },
  { key: 'masonry', label: 'Masonry', emoji: '🧱' },
  { key: 'plastering', label: 'Plastering', emoji: '🎨' },
  { key: 'flooring', label: 'Flooring', emoji: '🏠' },
  { key: 'painting', label: 'Painting', emoji: '🖌️' },
  { key: 'plumbing', label: 'Plumbing', emoji: '🔧' },
  { key: 'electrical', label: 'Electrical', emoji: '⚡' },
  { key: 'waterproofing', label: 'Waterproofing', emoji: '🚰' },
  { key: 'finishing', label: 'Finishing & Others', emoji: '📐' },
]

const STATUS_FLOW = ['Issued', 'In Progress', 'Completed', 'Cancelled']

function StatusBadge({ status }) {
  const colors = {
    'Issued': 'bg-gray-100 text-gray-700',
    'In Progress': 'bg-blue-100 text-blue-700',
    'Completed': 'bg-green-100 text-green-700',
    'Cancelled': 'bg-red-100 text-red-700',
  }
  return (
    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${colors[status] || 'bg-gray-100 text-gray-600'}`}>
      {status}
    </span>
  )
}

function formatINR(num) {
  if (num >= 100000) return `₹${(num / 100000).toFixed(2)}L`
  if (num >= 1000) return `₹${(num / 1000).toFixed(1)}K`
  return `₹${num.toLocaleString('en-IN')}`
}

function Timeline({ milestones }) {
  return (
    <div className="flex items-center gap-1 mt-2">
      {milestones.map((m, i) => (
        <div key={i} className="flex items-center gap-1">
          <div className="flex flex-col items-center">
            <div className="w-2.5 h-2.5 rounded-full bg-terracotta" />
            <span className="text-[9px] text-muted mt-0.5">{m.date.split('-')[2]}/{m.date.split('-')[1]}</span>
          </div>
          {i < milestones.length - 1 && (
            <div className="w-4 h-px bg-gray-200 mt-[-8px]" />
          )}
        </div>
      ))}
    </div>
  )
}

export default function WorkOrderManager() {
  const [activeTab, setActiveTab] = useState('active')
  const [workOrders, setWorkOrders] = useState(SAMPLE_WORK_ORDERS)
  const [showNewForm, setShowNewForm] = useState(false)
  const [selectedWO, setSelectedWO] = useState(null)

  const filtered = useMemo(() => {
    if (activeTab === 'all') return workOrders
    if (activeTab === 'active') return workOrders.filter(wo => wo.status === 'Issued' || wo.status === 'In Progress')
    if (activeTab === 'completed') return workOrders.filter(wo => wo.status === 'Completed')
    return workOrders
  }, [activeTab, workOrders])

  const activeCount = workOrders.filter(wo => wo.status === 'Issued' || wo.status === 'In Progress').length
  const completedCount = workOrders.filter(wo => wo.status === 'Completed').length
  const totalValue = workOrders.reduce((sum, wo) => sum + wo.value, 0)

  const nextWONumber = useMemo(() => {
    const maxNum = workOrders.reduce((max, wo) => {
      const num = parseInt(wo.id.replace('WO-2025-', ''))
      return num > max ? num : max
    }, 0)
    return `WO-2025-${String(maxNum + 1).padStart(3, '0')}`
  }, [workOrders])

  return (
    <div className="min-h-screen bg-cream pb-8">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-ink">🔧 Work Orders</h1>
            <p className="text-xs text-muted mt-0.5">Sunshine Apartments — Block A</p>
          </div>
          <button
            onClick={() => setShowNewForm(true)}
            className="text-xs font-semibold text-white px-4 py-2 rounded-xl active:scale-95 transition-transform"
            style={{ backgroundColor: '#C85A3E' }}
          >
            + New Work Order
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-3 gap-3 mt-4">
          <div className="bg-white rounded-xl p-3 shadow-sm text-center">
            <p className="text-[10px] text-muted uppercase tracking-wide">Active</p>
            <p className="text-lg font-bold text-blue-600 mt-0.5">{activeCount}</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm text-center">
            <p className="text-[10px] text-muted uppercase tracking-wide">Completed</p>
            <p className="text-lg font-bold text-green-600 mt-0.5">{completedCount}</p>
          </div>
          <div className="bg-white rounded-xl p-3 shadow-sm text-center">
            <p className="text-[10px] text-muted uppercase tracking-wide">Total Value</p>
            <p className="text-lg font-bold text-ink mt-0.5">{formatINR(totalValue)}</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mt-4 bg-cream rounded-xl p-1">
          {[
            { key: 'active', label: 'Active' },
            { key: 'completed', label: 'Completed' },
            { key: 'all', label: 'All' },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2 rounded-lg text-xs font-medium transition-colors ${
                activeTab === tab.key
                  ? 'text-white shadow-sm'
                  : 'text-muted'
              }`}
              style={activeTab === tab.key ? { backgroundColor: '#C85A3E' } : {}}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 mt-4">
        {/* Work Order Cards */}
        <div className="space-y-3">
          {filtered.map(wo => {
            const cat = CATEGORIES.find(c => c.key === wo.category)
            const isSelected = selectedWO?.id === wo.id

            return (
              <div
                key={wo.id}
                onClick={() => setSelectedWO(isSelected ? null : wo)}
                className={`bg-white rounded-2xl shadow-sm active:scale-[0.99] transition-all cursor-pointer ${
                  isSelected ? 'ring-2 ring-terracotta/30' : ''
                }`}
              >
                <div className="p-4">
                  {/* Card Header */}
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-ink">{wo.id}</span>
                        <StatusBadge status={wo.status} />
                      </div>
                      <p className="text-sm font-semibold text-ink mt-1">{wo.contractor}</p>
                    </div>
                    <span className="text-sm font-bold text-terracotta whitespace-nowrap ml-2">
                      {formatINR(wo.value)}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-xs text-muted leading-relaxed mb-3">{wo.description}</p>

                  {/* Meta info */}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3 text-xs">
                    <span className="text-muted">
                      📍 {wo.location}
                    </span>
                    <span className="text-muted">
                      {cat?.emoji} {cat?.label}
                    </span>
                    <span className="text-muted">
                      📅 Due: {wo.dateRequired}
                    </span>
                  </div>

                  {/* Progress Bar */}
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex-1 h-2 bg-cream-dark rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${wo.completionPct}%`,
                          backgroundColor: wo.status === 'Completed' ? '#22C55E' :
                                         wo.status === 'Cancelled' ? '#EF4444' : '#C85A3E'
                        }}
                      />
                    </div>
                    <span className="text-[10px] font-bold text-ink w-8 text-right">
                      {wo.completionPct}%
                    </span>
                  </div>

                  {/* Timeline */}
                  <Timeline milestones={wo.milestones} />
                </div>

                {/* Expanded Detail */}
                {isSelected && (
                  <div className="px-4 pb-4 border-t border-gray-100">
                    {/* Full Details */}
                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <div className="bg-cream/50 rounded-xl p-3">
                        <p className="text-[10px] text-muted uppercase tracking-wide">Date Issued</p>
                        <p className="text-xs font-medium text-ink mt-0.5">{wo.dateIssued}</p>
                      </div>
                      <div className="bg-cream/50 rounded-xl p-3">
                        <p className="text-[10px] text-muted uppercase tracking-wide">Date Required</p>
                        <p className="text-xs font-medium text-ink mt-0.5">{wo.dateRequired}</p>
                      </div>
                      <div className="bg-cream/50 rounded-xl p-3">
                        <p className="text-[10px] text-muted uppercase tracking-wide">Contractor</p>
                        <p className="text-xs font-medium text-ink mt-0.5">{wo.contractor}</p>
                      </div>
                      <div className="bg-cream/50 rounded-xl p-3">
                        <p className="text-[10px] text-muted uppercase tracking-wide">Work Value</p>
                        <p className="text-xs font-bold text-terracotta mt-0.5">{formatINR(wo.value)}</p>
                      </div>
                    </div>

                    {/* Remarks */}
                    <div className="mt-3 bg-cream/50 rounded-xl p-3">
                      <p className="text-[10px] text-muted uppercase tracking-wide mb-1">Remarks</p>
                      <p className="text-xs text-ink leading-relaxed">{wo.remarks}</p>
                    </div>

                    {/* Measurements */}
                    {wo.measurements.length > 0 && (
                      <div className="mt-3">
                        <h5 className="text-xs font-bold text-ink mb-2">📏 Linked Measurements</h5>
                        <div className="space-y-1.5">
                          {wo.measurements.map((m, idx) => (
                            <div key={idx} className="bg-cream/50 rounded-lg px-3 py-2 text-xs flex justify-between">
                              <div>
                                <span className="text-ink">{m.desc}</span>
                                <span className="text-muted ml-1">{m.date}</span>
                              </div>
                              <span className="font-medium text-ink">+{m.pct}%</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Milestones */}
                    <div className="mt-3">
                      <h5 className="text-xs font-bold text-ink mb-2">📅 Work Order Lifecycle</h5>
                      <div className="flex flex-col gap-2">
                        {STATUS_FLOW.map(stage => {
                          const reached = wo.milestones.some(m => m.stage === stage)
                          const milestone = wo.milestones.find(m => m.stage === stage)
                          return (
                            <div key={stage} className={`flex items-center gap-2 text-xs ${
                              reached ? 'text-ink' : 'text-gray-300'
                            }`}>
                              <div className={`w-3 h-3 rounded-full border-2 flex items-center justify-center ${
                                reached ? 'border-terracotta bg-terracotta' : 'border-gray-300'
                              }`}>
                                {reached && <div className="w-1 h-1 rounded-full bg-white" />}
                              </div>
                              <span className={reached ? 'font-medium' : ''}>{stage}</span>
                              {milestone && (
                                <span className="text-[10px] text-muted ml-auto">{milestone.date}</span>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-12">
            <span className="text-4xl">🔧</span>
            <p className="text-sm text-muted mt-2">No work orders found</p>
            <p className="text-xs text-muted mt-1">Create a new work order to get started</p>
          </div>
        )}
      </div>

      {/* New Work Order Modal */}
      {showNewForm && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowNewForm(false)} />
          <div className="relative bg-paper rounded-t-[2rem] sm:rounded-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto m-0 sm:m-4 shadow-xl">
            <div className="sticky top-0 bg-paper px-5 pt-4 pb-3 z-10 flex items-center justify-between border-b border-gray-100">
              <h2 className="text-lg font-bold text-ink">New Work Order</h2>
              <button onClick={() => setShowNewForm(false)} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream text-ink text-sm">
                ✕
              </button>
            </div>
            <div className="p-5 space-y-3">
              <div>
                <label className="text-xs font-medium text-ink mb-1 block">Work Order Number</label>
                <input
                  type="text"
                  value={nextWONumber}
                  readOnly
                  className="w-full bg-cream rounded-xl px-3 py-2.5 text-xs text-muted border-0"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-ink mb-1 block">Contractor *</label>
                <select className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0">
                  <option value="">Select contractor...</option>
                  {SUBCONTRACTORS.map(sub => (
                    <option key={sub.name} value={sub.name}>{sub.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-ink mb-1 block">Work Description *</label>
                <textarea
                  rows={3}
                  placeholder="Describe the work to be done..."
                  className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0 resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-ink mb-1 block">Category</label>
                  <select className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0">
                    {CATEGORIES.map(cat => (
                      <option key={cat.key} value={cat.key}>{cat.emoji} {cat.label}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-ink mb-1 block">Location / Area</label>
                  <input
                    type="text"
                    placeholder="e.g. 3rd Floor"
                    className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-ink mb-1 block">Date Required</label>
                  <input
                    type="date"
                    className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-ink mb-1 block">Estimated Value (₹)</label>
                  <input
                    type="number"
                    placeholder="0"
                    className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0"
                  />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-ink mb-1 block">BOQ Reference (optional)</label>
                <select className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0">
                  <option value="">Select BOQ item...</option>
                  <option value="3">2 — RCC foundation & raft M25</option>
                  <option value="4">3 — RCC 1st & 2nd floor columns M30</option>
                  <option value="5">4 — RCC 3rd & 4th floor beams M25</option>
                  <option value="11">11 — Shuttering 1st-3rd floor</option>
                  <option value="14">14 — AAC block masonry</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-ink mb-1 block">Remarks</label>
                <textarea
                  rows={2}
                  placeholder="Additional notes..."
                  className="w-full bg-white rounded-xl px-3 py-2.5 text-xs text-ink border-0 resize-none"
                />
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowNewForm(false)}
                  className="flex-1 py-2.5 rounded-xl text-sm font-medium bg-cream text-ink"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowNewForm(false)
                  }}
                  className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white"
                  style={{ backgroundColor: '#C85A3E' }}
                >
                  Create Work Order
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
