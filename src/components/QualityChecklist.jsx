import { useState, useMemo } from 'react'

const TERRACOTTA = '#C85A3E'

const TEAM_MEMBERS = ['Mahesh (Site Supervisor)', 'Priya (Safety Officer)', 'Ramesh (Contractor)', 'Suresh (Mason)', 'Vikram (Helper)']

// ─── Foundation ────────────────────────────────────────────
const FOUNDATION_ITEMS = [
  { id: 'f1', text: 'PCC layer thickness', spec: '150mm', status: 'pass' },
  { id: 'f2', text: 'Reinforcement bar diameter', spec: '12mm', status: 'pass' },
  { id: 'f3', text: 'Reinforcement spacing', spec: '6" c/c', status: 'pass' },
  { id: 'f4', text: 'Formwork alignment', spec: 'within 5mm', status: 'pass' },
  { id: 'f5', text: 'Concrete slump test', spec: '120mm', status: 'pass' },
  { id: 'f6', text: 'Concrete cube test', spec: 'M25 grade', status: 'pass' },
  { id: 'f7', text: 'Waterproofing coating', spec: 'applied', status: 'pass' },
  { id: 'f8', text: 'Anti-termite treatment', spec: 'applied', status: 'pending' },
]

// ─── Masonry ───────────────────────────────────────────────
const MASONRY_ITEMS = [
  { id: 'm1', text: 'Brick quality (wire-cut, no cracks)', spec: 'wire-cut', status: 'pass' },
  { id: 'm2', text: 'Mortar ratio', spec: '1:4 cement:sand', status: 'pass' },
  { id: 'm3', text: 'Vertical alignment', spec: 'plumb bob', status: 'pass' },
  { id: 'm4', text: 'Horizontal alignment', spec: '6mm tolerance', status: 'pass' },
  { id: 'm5', text: 'Joint thickness', spec: '10mm', status: 'pending' },
  { id: 'm6', text: 'Coursing height', spec: 'consistent', status: 'pass' },
  { id: 'm7', text: 'Wall corners', spec: '90\u00b0', status: 'pass' },
]

// ─── Concrete ──────────────────────────────────────────────
const CONCRETE_ITEMS = [
  { id: 'c1', text: 'Cement grade certificate', spec: 'OPC 53', status: 'pass' },
  { id: 'c2', text: 'Aggregate grading', spec: '20mm', status: 'pass' },
  { id: 'c3', text: 'Water-cement ratio', spec: '0.5', status: 'pass' },
  { id: 'c4', text: 'Slump test result', spec: 'within range', status: 'pass' },
  { id: 'c5', text: 'Cube test', spec: '7-day strength', status: 'pass' },
  { id: 'c6', text: 'Curing duration', spec: '7 days minimum', status: 'pass' },
]

// ─── Safety ────────────────────────────────────────────────
const SAFETY_ITEMS = [
  { id: 's1', text: 'Helmets worn', spec: 'yes/no', status: 'pending' },
  { id: 's2', text: 'Safety harnesses', spec: 'yes/no', status: 'pending' },
  { id: 's3', text: 'Barricades', spec: 'yes/no', status: 'pending' },
  { id: 's4', text: 'Fire extinguisher', spec: 'yes/no', status: 'pending' },
  { id: 's5', text: 'First aid kit', spec: 'yes/no', status: 'pending' },
  { id: 's6', text: 'Signage', spec: 'yes/no', status: 'pending' },
]

// ─── Electrical ────────────────────────────────────────────
const ELECTRICAL_ITEMS = [
  { id: 'e1', text: 'Conduit alignment', spec: 'yes/no', status: 'pending' },
  { id: 'e2', text: 'Wire grade', spec: 'FRLS', status: 'pass' },
  { id: 'e3', text: 'Earthing', spec: 'yes/no', status: 'pending' },
  { id: 'e4', text: 'Panel board', spec: 'yes/no', status: 'pending' },
  { id: 'e5', text: 'Switch height', spec: '1.4m', status: 'pass' },
]

// ─── Plumbing ──────────────────────────────────────────────
const PLUMBING_ITEMS = [
  { id: 'p1', text: 'Pipe grade', spec: 'PVC/SWR', status: 'pass' },
  { id: 'p2', text: 'Slope', spec: '1:40', status: 'pass' },
  { id: 'p3', text: 'Water test', spec: 'no leakage', status: 'pass' },
  { id: 'p4', text: 'Trap provided', spec: 'yes/no', status: 'pending' },
]

const SECTIONS = [
  { key: 'foundation', title: 'Foundation Quality Checks', icon: '🏗️', items: FOUNDATION_ITEMS, defaultOpen: true },
  { key: 'masonry', title: 'Masonry Quality Checks', icon: '🧱', items: MASONRY_ITEMS, defaultOpen: false },
  { key: 'concrete', title: 'Concrete Quality Checks', icon: '🧪', items: CONCRETE_ITEMS, defaultOpen: false },
  { key: 'safety', title: 'Safety Checks', icon: '⛑️', items: SAFETY_ITEMS, defaultOpen: false },
  { key: 'electrical', title: 'Electrical Quality Checks', icon: '⚡', items: ELECTRICAL_ITEMS, defaultOpen: false },
  { key: 'plumbing', title: 'Plumbing Quality Checks', icon: '🔧', items: PLUMBING_ITEMS, defaultOpen: false },
]

const INITIAL_DEFECTS = [
  { id: 1, section: 'Foundation', item: 'Anti-termite treatment', location: 'Foundation bed', severity: 'Medium', action: 'Re-apply anti-termite coating before PCC pour', assignedTo: 'Ramesh (Contractor)', status: 'open' },
  { id: 2, section: 'Masonry', item: 'Joint thickness', location: '1st Floor — North wall', severity: 'Low', action: 'Verify joint thickness during next inspection', assignedTo: 'Suresh (Mason)', status: 'open' },
]

const STATUS_OPTIONS = ['open', 'in-progress', 'closed']
const SEVERITY_COLORS = {
  Low: 'bg-green-100 text-green-700 border-green-200',
  Medium: 'bg-amber-100 text-amber-700 border-amber-200',
  High: 'bg-orange-100 text-orange-700 border-orange-200',
  Critical: 'bg-red-100 text-red-700 border-red-200',
}
const STATUS_COLORS = {
  open: 'bg-red-100 text-red-700',
  'in-progress': 'bg-amber-100 text-amber-700',
  closed: 'bg-green-100 text-green-700',
}

function ScoreCircle({ score, size = 140 }) {
  const radius = (size - 12) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (score / 100) * circumference
  const color = score >= 80 ? '#22C55E' : score >= 60 ? '#F59E0B' : '#EF4444'

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#E5E7EB" strokeWidth="8" />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth="8"
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-3xl font-bold" style={{ color }}>{score}%</span>
        <span className="text-[10px] text-muted font-medium">
          {score >= 80 ? 'Good' : score >= 60 ? 'Needs Work' : 'Critical'}
        </span>
      </div>
    </div>
  )
}

function StatusSelect({ value, onChange, disabled }) {
  return (
    <select
      value={value}
      onChange={e => onChange(e.target.value)}
      disabled={disabled}
      className="text-xs rounded-lg border border-gray-200 bg-paper px-2 py-1 text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/30 disabled:opacity-50"
    >
      <option value="pass">✅ Pass</option>
      <option value="fail">❌ Fail</option>
      <option value="na">— N/A</option>
    </select>
  )
}

export default function QualityChecklist({ siteName = 'Krishna House — 30\u00d740' }) {
  const [openSections, setOpenSections] = useState(() => {
    const m = {}
    SECTIONS.forEach(s => { m[s.key] = s.defaultOpen })
    return m
  })
  const [items, setItems] = useState(() => {
    const all = [...FOUNDATION_ITEMS, ...MASONRY_ITEMS, ...CONCRETE_ITEMS, ...SAFETY_ITEMS, ...ELECTRICAL_ITEMS, ...PLUMBING_ITEMS]
    return Object.fromEntries(all.map(i => [i.id, { ...i }]))
  })
  const [inspectors, setInspectors] = useState({})
  const [remarks, setRemarks] = useState({})
  const [showRemark, setShowRemark] = useState({})
  const [defects, setDefects] = useState(INITIAL_DEFECTS)
  const [defectFilter, setDefectFilter] = useState('all')
  const [newDefect, setNewDefect] = useState(null)

  const allItemList = [...FOUNDATION_ITEMS, ...MASONRY_ITEMS, ...CONCRETE_ITEMS, ...SAFETY_ITEMS, ...ELECTRICAL_ITEMS, ...PLUMBING_ITEMS]
  const totalChecked = allItemList.filter(i => items[i.id]?.status && items[i.id].status !== 'pending').length
  const totalPass = allItemList.filter(i => items[i.id]?.status === 'pass').length
  const totalFail = allItemList.filter(i => items[i.id]?.status === 'fail').length
  const totalNA = allItemList.filter(i => items[i.id]?.status === 'na').length
  const score = allItemList.length > 0 ? Math.round((totalPass / allItemList.length) * 100) : 0

  const toggleSection = (key) => setOpenSections(prev => ({ ...prev, [key]: !prev[key] }))

  const updateStatus = (id, status) => {
    setItems(prev => ({ ...prev, [id]: { ...prev[id], status } }))
    if (status === 'fail') {
      setShowRemark(prev => ({ ...prev, [id]: true }))
    }
  }

  const updateInspector = (id, val) => setInspectors(prev => ({ ...prev, [id]: val }))
  const updateRemarks = (id, val) => setRemarks(prev => ({ ...prev, [id]: val }))

  const markDefectResolved = (defectId) => {
    setDefects(prev => prev.map(d => d.id === defectId ? { ...d, status: 'closed' } : d))
  }

  const filteredDefects = defectFilter === 'all' ? defects : defects.filter(d => d.status === defectFilter)
  const openDefects = defects.filter(d => d.status === 'open').length
  const inProgressDefects = defects.filter(d => d.status === 'in-progress').length

  const handlePhotoUpload = (id) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = (e) => {
      if (e.target.files?.[0]) {
        alert(`Photo attached for item: ${items[id]?.text}`)
      }
    }
    input.click()
  }

  const handleDefectPhoto = (defectId) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = (e) => {
      if (e.target.files?.[0]) {
        alert(`Photo proof attached for defect #${defectId}`)
      }
    }
    input.click()
  }

  const now = () => new Date().toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })

  return (
    <div className="min-h-screen bg-cream pb-8">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: TERRACOTTA }}>
            <span className="text-white text-lg">✓</span>
          </div>
          <div>
            <h2 className="text-lg font-bold text-ink">Quality Checklist</h2>
            <p className="text-xs text-muted">{siteName}</p>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5 space-y-4">
        {/* Score Card */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-center gap-5">
            <ScoreCircle score={score} />
            <div className="flex-1 space-y-3">
              <div>
                <p className="text-xs text-muted mb-0.5">Last Inspection</p>
                <p className="text-sm font-semibold text-ink">{now()}</p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div className="text-center p-2 bg-green-50 rounded-xl">
                  <p className="text-lg font-bold text-green-700">{totalPass}</p>
                  <p className="text-[10px] text-green-600 font-medium">Passed</p>
                </div>
                <div className="text-center p-2 bg-red-50 rounded-xl">
                  <p className="text-lg font-bold text-red-600">{totalFail}</p>
                  <p className="text-[10px] text-red-500 font-medium">Failed</p>
                </div>
                <div className="text-center p-2 bg-gray-50 rounded-xl">
                  <p className="text-lg font-bold text-gray-500">{totalNA}</p>
                  <p className="text-[10px] text-gray-400 font-medium">N/A</p>
                </div>
              </div>
              <p className="text-[10px] text-muted">{totalChecked} of {allItemList.length} items checked</p>
            </div>
          </div>
        </div>

        {/* Checklist Sections */}
        <div className="space-y-3">
          {SECTIONS.map(section => {
            const sectionItems = section.items.map(i => items[i.id]).filter(Boolean)
            const sectionPassed = sectionItems.filter(i => i.status === 'pass').length
            const isOpen = openSections[section.key]
            return (
              <div key={section.key} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <button
                  onClick={() => toggleSection(section.key)}
                  className="w-full flex items-center gap-3 p-4 text-left"
                >
                  <span className="text-xl">{section.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-ink">{section.title}</p>
                    <p className="text-[10px] text-muted">{sectionPassed}/{sectionItems.length} passed</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                      sectionPassed === sectionItems.length ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {sectionPassed === sectionItems.length ? 'Complete' : 'In Progress'}
                    </span>
                    <span className="text-muted text-sm transition-transform" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>▼</span>
                  </div>
                </button>

                {isOpen && (
                  <div className="px-4 pb-4 space-y-2">
                    {sectionItems.map(item => {
                      const isFail = item.status === 'fail'
                      const isPending = item.status === 'pending'
                      return (
                        <div key={item.id} className={`rounded-xl border p-3 transition-all ${
                          item.status === 'pass' ? 'bg-green-50/50 border-green-100' :
                          item.status === 'fail' ? 'bg-red-50 border-red-100' :
                          'bg-paper border-gray-100'
                        }`}>
                          <div className="flex items-start gap-3">
                            <div className="pt-0.5">
                              {item.status === 'pass' && <span className="text-green-600 text-lg font-bold">✓</span>}
                              {item.status === 'fail' && <span className="text-red-600 text-lg font-bold">✕</span>}
                              {isPending && <div className="w-4 h-4 rounded-full border-2 border-gray-300" />}
                            </div>
                            <div className="flex-1 min-w-0">
                              <p className={`text-sm font-medium ${
                                item.status === 'pass' ? 'text-green-800' :
                                item.status === 'fail' ? 'text-red-800' : 'text-ink'
                              }`}>
                                {item.text}
                              </p>
                              <p className="text-[10px] text-muted mt-0.5">Spec: {item.spec}</p>
                              {isPending && (
                                <div className="mt-2 flex flex-wrap items-center gap-2">
                                  <StatusSelect value={item.status} onChange={(v) => updateStatus(item.id, v)} />
                                  <button
                                    onClick={() => handlePhotoUpload(item.id)}
                                    className="text-[10px] px-2.5 py-1 rounded-lg border border-gray-200 text-muted hover:text-ink hover:border-terracotta transition-colors"
                                  >
                                    📷 Photo
                                  </button>
                                </div>
                              )}
                              {!isPending && (
                                <div className="mt-2 flex flex-wrap items-center gap-2">
                                  <StatusSelect value={item.status} onChange={(v) => updateStatus(item.id, v)} />
                                  <button
                                    onClick={() => handlePhotoUpload(item.id)}
                                    className="text-[10px] px-2.5 py-1 rounded-lg border border-gray-200 text-muted hover:text-ink hover:border-terracotta transition-colors"
                                  >
                                    📷 Photo
                                  </button>
                                </div>
                              )}
                              {showRemark[item.id] && isFail && (
                                <div className="mt-2 space-y-2">
                                  <textarea
                                    value={remarks[item.id] || ''}
                                    onChange={e => updateRemarks(item.id, e.target.value)}
                                    placeholder="Describe the defect / remarks..."
                                    rows={2}
                                    className="w-full px-3 py-2 rounded-lg border border-red-200 bg-white text-xs text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-red-300 resize-none"
                                  />
                                  <select
                                    value={inspectors[item.id] || ''}
                                    onChange={e => updateInspector(item.id, e.target.value)}
                                    className="w-full px-3 py-1.5 rounded-lg border border-gray-200 bg-white text-xs text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                                  >
                                    <option value="">Inspector (select)</option>
                                    {TEAM_MEMBERS.map(m => <option key={m} value={m}>{m}</option>)}
                                  </select>
                                </div>
                              )}
                            </div>
                            <div className="text-[10px] text-muted whitespace-nowrap">{now()}</div>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>

        {/* Defect Tracking */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-bold text-ink">Defect Tracking</h3>
              <p className="text-[10px] text-muted mt-0.5">
                {openDefects} open · {inProgressDefects} in progress
              </p>
            </div>
            <div className="flex gap-1">
              {['all', 'open', 'in-progress', 'closed'].map(f => (
                <button
                  key={f}
                  onClick={() => setDefectFilter(f)}
                  className={`text-[10px] px-2.5 py-1 rounded-lg font-medium capitalize transition-colors ${
                    defectFilter === f ? 'bg-terracotta text-white' : 'bg-paper text-muted hover:text-ink'
                  }`}
                >
                  {f === 'all' ? 'All' : f}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2.5">
            {filteredDefects.map(defect => (
              <div key={defect.id} className={`rounded-xl border p-3.5 ${
                defect.status === 'closed' ? 'bg-gray-50 border-gray-200 opacity-70' :
                defect.severity === 'Critical' ? 'bg-red-50 border-red-200' :
                defect.severity === 'High' ? 'bg-orange-50 border-orange-200' :
                defect.severity === 'Medium' ? 'bg-amber-50 border-amber-200' :
                'bg-paper border-gray-100'
              }`}>
                <div className="flex items-start justify-between mb-1.5">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-sm font-semibold text-ink">{defect.item}</span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold border ${SEVERITY_COLORS[defect.severity]}`}>
                      {defect.severity}
                    </span>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${STATUS_COLORS[defect.status]}`}>
                      {defect.status}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-muted mb-1">📍 {defect.location}</p>
                <p className="text-xs text-ink mb-2">{defect.action}</p>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] text-muted">Assigned to: {defect.assignedTo}</span>
                  {defect.status !== 'closed' && (
                    <div className="flex gap-1.5">
                      <button
                        onClick={() => handleDefectPhoto(defect.id)}
                        className="text-[10px] px-2.5 py-1 rounded-lg border border-gray-200 text-muted hover:text-ink transition-colors"
                      >
                        📷 Photo Proof
                      </button>
                      {defect.status === 'open' && (
                        <button
                          onClick={() => setDefects(prev => prev.map(d => d.id === defect.id ? { ...d, status: 'in-progress' } : d))}
                          className="text-[10px] px-2.5 py-1 rounded-lg bg-amber-100 text-amber-700 font-medium hover:bg-amber-200 transition-colors"
                        >
                          Start Work
                        </button>
                      )}
                      <button
                        onClick={() => markDefectResolved(defect.id)}
                        className="text-[10px] px-2.5 py-1 rounded-lg bg-green-100 text-green-700 font-medium hover:bg-green-200 transition-colors"
                      >
                        ✓ Resolved
                      </button>
                    </div>
                  )}
                </div>
              </div>
            ))}
            {filteredDefects.length === 0 && (
              <div className="text-center py-8">
                <p className="text-3xl mb-2">✅</p>
                <p className="text-xs text-muted">No defects in this category.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
