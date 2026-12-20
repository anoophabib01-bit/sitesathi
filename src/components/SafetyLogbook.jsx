import { useState } from 'react'

const SAFETY_CHECKLIST = [
  { id: 1, label: 'First aid box checked and stocked', critical: true },
  { id: 2, label: 'PPE available for all workers (helmets, shoes, gloves)', critical: true },
  { id: 3, label: 'Scaffolding checked and tagged', critical: true },
  { id: 4, label: 'Electrical wiring inspected', critical: true },
  { id: 5, label: 'Excavation sides shored/propped', critical: true },
  { id: 6, label: 'Ladder safety checked', critical: false },
  { id: 7, label: 'Material stacking proper', critical: false },
  { id: 8, label: 'Fire extinguisher available', critical: true },
  { id: 9, label: 'Safety signage posted', critical: false },
  { id: 10, label: 'Worker briefing done', critical: true },
]

const INITIAL_INCIDENTS = [
  {
    id: 1,
    date: '2026-12-10T14:30',
    type: 'Near miss',
    severity: 'Low',
    location: '3rd Floor — North wing',
    persons: 'Ramesh Kumar (helper)',
    description: 'A stack of bricks nearly fell while being shifted. No injury.',
    action: 'Re-stacked with proper support. Area barricaded.',
    reportedBy: 'Site Supervisor — Mahesh',
    reportedRole: 'Site Supervisor',
    followUp: true,
    status: 'Closed',
  },
  {
    id: 2,
    date: '2026-12-05T10:15',
    type: 'First aid injury',
    severity: 'Medium',
    location: 'Ground floor — Excavation area',
    persons: 'Suresh (mason)',
    description: 'Minor cut on left hand while handling rebar. First aid administered.',
    action: 'First aid given, tetanus shot recommended.',
    reportedBy: 'Safety Officer — Priya',
    reportedRole: 'Safety Officer',
    followUp: true,
    status: 'Open',
  },
  {
    id: 3,
    date: '2026-11-28T16:00',
    type: 'Property damage',
    severity: 'Medium',
    location: 'Site entrance — Gate',
    description: 'Truck hit the site gate pillar while reversing. Minor structural damage.',
    action: 'Driver cautioned. Gate pillar marked for repair.',
    reportedBy: 'Security Guard — Babu',
    reportedRole: 'Security',
    followUp: true,
    status: 'Open',
  },
]

const INITIAL_TOOLS = [
  { id: 1, name: 'Vibrator (needle)', icon: '🔧', category: 'Equipment', total: 4, available: 3, assigned: '—', condition: 'Good', lastMaintenance: '2026-11-15', nextMaintenance: '2027-02-15' },
  { id: 2, name: 'Concrete mixer', icon: '🏗️', category: 'Equipment', total: 2, available: 0, assigned: 'Ramesh', condition: 'Good', lastMaintenance: '2026-10-01', nextMaintenance: '2027-01-01' },
  { id: 3, name: 'Bar bending machine', icon: '⚙️', category: 'Equipment', total: 1, available: 1, assigned: '—', condition: 'Good', lastMaintenance: '2026-09-20', nextMaintenance: '2026-12-20' },
  { id: 4, name: 'Welding machine', icon: '🔥', category: 'Equipment', total: 2, available: 1, assigned: 'Suresh', condition: 'Fair', lastMaintenance: '2026-08-10', nextMaintenance: '2026-11-10' },
  { id: 5, name: 'Measuring tape', icon: '📏', category: 'Measuring', total: 15, available: 15, assigned: '—', condition: 'Good', lastMaintenance: '2026-11-01', nextMaintenance: '2027-05-01' },
  { id: 6, name: 'Spirit level', icon: '📐', category: 'Measuring', total: 6, available: 5, assigned: '—', condition: 'Good', lastMaintenance: '2026-10-15', nextMaintenance: '2027-04-15' },
  { id: 7, name: 'Mixer drum', icon: '🛢️', category: 'Equipment', total: 2, available: 0, assigned: 'Ramesh, Vikram', condition: 'Good', lastMaintenance: '2026-09-01', nextMaintenance: '2026-12-01' },
  { id: 8, name: 'Hoist / Ratchet', icon: '⚓', category: 'Equipment', total: 8, available: 6, assigned: '—', condition: 'Good', lastMaintenance: '2026-11-20', nextMaintenance: '2027-02-20' },
  { id: 9, name: 'Safety helmet', icon: '⛑️', category: 'Safety', total: 50, available: 48, assigned: '—', condition: 'Good', lastMaintenance: '2026-10-01', nextMaintenance: '2027-10-01' },
  { id: 10, name: 'Scaffolding pipes', icon: '🔩', category: 'Equipment', total: 200, available: 180, assigned: '—', condition: 'Fair', lastMaintenance: '2026-08-15', nextMaintenance: '2026-11-15' },
  { id: 11, name: 'Steel props', icon: '🏛️', category: 'Formwork', total: 100, available: 85, assigned: '—', condition: 'Good', lastMaintenance: '2026-09-10', nextMaintenance: '2027-03-10' },
  { id: 12, name: 'Shuttering plates', icon: '🪵', category: 'Formwork', total: 500, available: 0, assigned: '4th Floor work', condition: 'Good', lastMaintenance: '2026-10-05', nextMaintenance: '2027-01-05' },
  { id: 13, name: 'Concrete pump', icon: '🚛', category: 'Equipment', total: 1, available: 1, assigned: '—', condition: 'Good', lastMaintenance: '2026-11-01', nextMaintenance: '2027-05-01' },
  { id: 14, name: 'Water tanker', icon: '🚰', category: 'Equipment', total: 1, available: 1, assigned: '—', condition: 'Good', lastMaintenance: '2026-09-15', nextMaintenance: '2027-03-15' },
  { id: 15, name: 'Tower light', icon: '💡', category: 'Equipment', total: 4, available: 3, assigned: '—', condition: 'Good', lastMaintenance: '2026-10-20', nextMaintenance: '2027-01-20' },
]

const INCIDENT_TYPE_COLORS = {
  'Near miss': 'bg-yellow-100 text-yellow-700 border-yellow-200',
  'First aid injury': 'bg-orange-100 text-orange-700 border-orange-200',
  'Medical injury': 'bg-orange-100 text-red-700 border-orange-200',
  'Property damage': 'bg-amber-100 text-amber-700 border-amber-200',
  Fatality: 'bg-red-100 text-red-700 border-red-200',
}

const SEVERITY_COLORS = {
  Low: 'bg-green-100 text-green-700',
  Medium: 'bg-amber-100 text-amber-700',
  High: 'bg-orange-100 text-orange-700',
  Critical: 'bg-red-100 text-red-700',
}

const CONDITION_COLORS = {
  Good: 'bg-green-100 text-green-700',
  Fair: 'bg-amber-100 text-amber-700',
  Damaged: 'bg-red-100 text-red-700',
  'Under repair': 'bg-orange-100 text-orange-700',
}

const TABS = ['Safety Log', 'Incident Reports', 'Tool Inventory']

export default function SafetyLogbook({ siteName = 'Vijayalakshmi Enclave' }) {
  const [activeTab, setActiveTab] = useState('Safety Log')
  const [checklist, setChecklist] = useState(() =>
    Object.fromEntries(SAFETY_CHECKLIST.map((item) => [item.id, false])),
  )
  const [checklistSubmitted, setChecklistSubmitted] = useState(false)
  const [checkedBy, setCheckedBy] = useState('')
  const [incidents, setIncidents] = useState(INITIAL_INCIDENTS)
  const [tools, setTools] = useState(INITIAL_TOOLS)
  const [showIncidentForm, setShowIncidentForm] = useState(false)
  const [showAssignForm, setShowAssignForm] = useState(false)
  const [assigningToolId, setAssigningToolId] = useState(null)

  const checkedCount = Object.values(checklist).filter(Boolean).length
  const safetyScore = Math.round((checkedCount / SAFETY_CHECKLIST.length) * 10)
  const scoreColor =
    safetyScore >= 9 ? 'text-green-600' : safetyScore >= 7 ? 'text-amber-600' : 'text-red-600'

  const toggleCheck = (id) => {
    if (checklistSubmitted) return
    setChecklist((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleSubmitChecklist = () => {
    if (!checkedBy.trim()) {
      alert('Please enter your name before submitting.')
      return
    }
    setChecklistSubmitted(true)
  }

  const addIncident = (incident) => {
    setIncidents((prev) => [{ ...incident, id: Date.now() }, ...prev])
    setShowIncidentForm(false)
  }

  const assignTool = (toolId, workerName) => {
    setTools((prev) =>
      prev.map((t) => {
        if (t.id !== toolId) return t
        return {
          ...t,
          available: Math.max(0, t.available - 1),
          assigned: workerName || '—',
        }
      }),
    )
    setShowAssignForm(false)
    setAssigningToolId(null)
  }

  const returnTool = (toolId) => {
    setTools((prev) =>
      prev.map((t) => {
        if (t.id !== toolId) return t
        return {
          ...t,
          available: Math.min(t.total, t.available + 1),
          assigned: '—',
        }
      }),
    )
  }

  const toolAvailability = useMemo(() => {
    const totalUnits = tools.reduce((sum, t) => sum + t.total, 0)
    const totalAvailable = tools.reduce((sum, t) => sum + t.available, 0)
    const totalAssigned = tools.reduce((sum, t) => sum + (t.total - t.available), 0)
    return { totalUnits, totalAvailable, totalAssigned }
  }, [tools])

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

  const formatTime = (dateStr) =>
    new Date(dateStr).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-ink">Safety & Equipment</h2>
          <p className="text-sm text-muted">{siteName}</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-1 bg-white rounded-2xl p-1 shadow-sm">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 rounded-xl text-sm font-medium transition-colors ${
              activeTab === tab
                ? 'bg-terracotta text-white shadow-sm'
                : 'text-muted hover:text-ink'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* ===== Safety Log Tab ===== */}
      {activeTab === 'Safety Log' && (
        <div className="space-y-4">
          {/* Safety Score Card */}
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted mb-1">Daily Safety Score</p>
                <div className="flex items-baseline gap-1">
                  <span className={`text-3xl font-bold ${scoreColor}`}>{safetyScore}</span>
                  <span className="text-muted text-sm">/ 10</span>
                </div>
                <p className="text-xs text-muted mt-1">
                  {checkedCount} of {SAFETY_CHECKLIST.length} items checked
                </p>
              </div>
              <div className="w-20 h-20 relative">
                <svg viewBox="0 0 36 36" className="w-20 h-20 -rotate-90">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#E5E7EB"
                    strokeWidth="3"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke={safetyScore >= 9 ? '#22C55E' : safetyScore >= 7 ? '#F59E0B' : '#EF4444'}
                    strokeWidth="3"
                    strokeDasharray={`${safetyScore * 10}, 100`}
                  />
                </svg>
              </div>
            </div>
          </div>

          {/* Checklist */}
          <div className="bg-white rounded-2xl shadow-sm p-5">
            <h3 className="font-semibold text-ink mb-1">Daily Safety Checklist</h3>
            <p className="text-xs text-muted mb-4">
              {formatDate(new Date().toISOString())} — {checklistSubmitted ? 'Submitted' : 'Pending submission'}
            </p>

            <div className="space-y-2.5">
              {SAFETY_CHECKLIST.map((item) => (
                <label
                  key={item.id}
                  className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all ${
                    checklist[item.id]
                      ? 'bg-green-50 border-green-200'
                      : 'bg-paper border-gray-200 hover:border-gray-300'
                  } ${checklistSubmitted ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  <input
                    type="checkbox"
                    checked={checklist[item.id] || false}
                    onChange={() => toggleCheck(item.id)}
                    disabled={checklistSubmitted}
                    className="w-5 h-5 rounded-md border-2 border-gray-300 text-terracotta focus:ring-terracotta/30 accent-[#C85A3E]"
                  />
                  <span
                    className={`text-sm flex-1 ${
                      checklist[item.id] ? 'text-ink line-through opacity-70' : 'text-ink'
                    }`}
                  >
                    {item.label}
                    {item.critical && (
                      <span className="ml-1.5 text-red-500 text-xs font-semibold">(Critical)</span>
                    )}
                  </span>
                </label>
              ))}
            </div>

            {!checklistSubmitted && (
              <div className="mt-4 space-y-3">
                <input
                  type="text"
                  placeholder="Enter your name"
                  value={checkedBy}
                  onChange={(e) => setCheckedBy(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-paper text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                />
                <button
                  onClick={handleSubmitChecklist}
                  disabled={checkedCount === 0}
                  className="w-full bg-terracotta text-white py-2.5 rounded-xl text-sm font-medium hover:bg-terracotta/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
                >
                  Submit Checklist
                </button>
              </div>
            )}

            {checklistSubmitted && (
              <div className="mt-4 p-3 bg-green-50 rounded-xl border border-green-200">
                <p className="text-sm text-green-700 font-medium">
                  ✅ Checklist submitted by {checkedBy} at {formatTime(new Date().toISOString())}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===== Incident Reports Tab ===== */}
      {activeTab === 'Incident Reports' && (
        <div className="space-y-4">
          <div className="flex justify-end">
            <button
              onClick={() => setShowIncidentForm(!showIncidentForm)}
              className="bg-terracotta text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-terracotta/90 transition-colors shadow-sm flex items-center gap-1.5"
            >
              {showIncidentForm ? 'Cancel' : '+ Report Incident'}
            </button>
          </div>

          {showIncidentForm && (
            <IncidentForm onSubmit={addIncident} onCancel={() => setShowIncidentForm(false)} />
          )}

          <div className="space-y-3">
            {incidents.map((incident) => (
              <div key={incident.id} className="bg-white rounded-2xl shadow-sm p-4 border-l-4" style={{ borderLeftColor: incident.type === 'Near miss' ? '#FBBF24' : incident.type === 'First aid injury' ? '#FB923C' : incident.type === 'Medical injury' ? '#EF4444' : incident.type === 'Property damage' ? '#F59E0B' : '#DC2626' }}>
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span
                      className={`px-2.5 py-0.5 rounded-lg text-xs font-semibold border ${
                        INCIDENT_TYPE_COLORS[incident.type] || 'bg-gray-100 text-gray-700'
                      }`}
                    >
                      {incident.type}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-xs font-semibold ${
                        SEVERITY_COLORS[incident.severity]
                      }`}
                    >
                      {incident.severity}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded-lg text-xs font-medium ${
                        incident.status === 'Closed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}
                    >
                      {incident.status}
                    </span>
                  </div>
                  <span className="text-xs text-muted whitespace-nowrap ml-2">
                    {formatDate(incident.date)} {formatTime(incident.date)}
                  </span>
                </div>
                <p className="text-sm text-ink mb-1.5">{incident.description}</p>
                <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
                  <span>📍 {incident.location}</span>
                  <span>👤 {incident.persons}</span>
                  <span>📝 {incident.reportedBy}</span>
                </div>
              </div>
            ))}
          </div>

          {incidents.length === 0 && (
            <div className="text-center py-10 bg-white rounded-2xl">
              <p className="text-4xl mb-2">✅</p>
              <p className="text-sm text-muted">No incidents reported yet.</p>
            </div>
          )}
        </div>
      )}

      {/* ===== Tool Inventory Tab ===== */}
      {activeTab === 'Tool Inventory' && (
        <div className="space-y-4">
          {/* Summary */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
              <p className="text-2xl font-bold text-ink">{toolAvailability.totalUnits}</p>
              <p className="text-xs text-muted">Total items</p>
            </div>
            <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
              <p className="text-2xl font-bold text-green-600">{toolAvailability.totalAvailable}</p>
              <p className="text-xs text-muted">Available</p>
            </div>
            <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
              <p className="text-2xl font-bold text-amber-600">{toolAvailability.totalAssigned}</p>
              <p className="text-xs text-muted">Assigned</p>
            </div>
          </div>

          {/* Tool Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tools.map((tool) => (
              <div key={tool.id} className="bg-white rounded-2xl shadow-sm p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{tool.icon}</span>
                    <div>
                      <h4 className="text-sm font-semibold text-ink leading-tight">{tool.name}</h4>
                      <span className="text-xs text-muted">{tool.category}</span>
                    </div>
                  </div>
                  <span
                    className={`px-2 py-0.5 rounded-lg text-xs font-semibold ${
                      CONDITION_COLORS[tool.condition]
                    }`}
                  >
                    {tool.condition}
                  </span>
                </div>

                <div className="flex items-center gap-3 mb-3 text-xs">
                  <span className="bg-gray-100 text-ink px-2 py-0.5 rounded-lg font-medium">
                    {tool.available}/{tool.total} available
                  </span>
                  {tool.assigned !== '—' && (
                    <span className="text-muted">→ {tool.assigned}</span>
                  )}
                </div>

                <div className="text-xs text-muted mb-3 space-y-0.5">
                  <p>
                    Last maintenance:{' '}
                    <span className="text-ink">
                      {formatDate(tool.lastMaintenance)}
                    </span>
                  </p>
                  <p>
                    Next due:{' '}
                    <span
                      className={
                        new Date(tool.nextMaintenance) < new Date() ? 'text-red-500 font-medium' : 'text-ink'
                      }
                    >
                      {formatDate(tool.nextMaintenance)}
                    </span>
                  </p>
                </div>

                <div className="flex gap-2">
                  {tool.available > 0 && (
                    <button
                      onClick={() => {
                        setAssigningToolId(tool.id)
                        setShowAssignForm(true)
                      }}
                      className="flex-1 text-xs bg-terracotta text-white py-1.5 rounded-lg font-medium hover:bg-terracotta/90 transition-colors"
                    >
                      Assign
                    </button>
                  )}
                  {tool.assigned !== '—' && (
                    <button
                      onClick={() => returnTool(tool.id)}
                      className="flex-1 text-xs bg-green-100 text-green-700 py-1.5 rounded-lg font-medium hover:bg-green-200 transition-colors"
                    >
                      Return
                    </button>
                  )}
                  {tool.available > 0 && tool.assigned === '—' && (
                    <span className="flex-1 text-xs text-center text-muted py-1.5">Unassigned</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Assign Tool Modal */}
      {showAssignForm && assigningToolId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl p-5 w-full max-w-sm">
            <h3 className="text-lg font-bold text-ink mb-4">Assign Tool</h3>
            <p className="text-sm text-muted mb-3">
              {tools.find((t) => t.id === assigningToolId)?.name}
            </p>
            <input
              type="text"
              placeholder="Enter worker name"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-paper text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30 mb-4"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && e.target.value.trim()) {
                  assignTool(assigningToolId, e.target.value.trim())
                }
              }}
              autoFocus
            />
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setShowAssignForm(false)
                  setAssigningToolId(null)
                }}
                className="flex-1 py-2 rounded-xl text-sm border border-gray-200 text-muted hover:text-ink transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={(e) => {
                  const input = e.target.parentElement?.previousElementSibling?.querySelector('input')
                  if (input?.value.trim()) assignTool(assigningToolId, input.value.trim())
                }}
                className="flex-1 py-2 rounded-xl text-sm bg-terracotta text-white font-medium hover:bg-terracotta/90 transition-colors"
              >
                Assign
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function IncidentForm({ onSubmit, onCancel }) {
  const today = new Date().toISOString().slice(0, 16)
  const [form, setForm] = useState({
    date: today,
    type: 'Near miss',
    severity: 'Low',
    location: '',
    persons: '',
    description: '',
    action: '',
    reportedBy: '',
    reportedRole: 'Site Supervisor',
    followUp: false,
    status: 'Open',
  })

  const update = (field, value) => setForm((prev) => ({ ...prev, [field]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit(form)
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-sm p-5 space-y-4">
      <h3 className="font-semibold text-ink">New Incident Report</h3>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-muted mb-1">Date & Time</label>
          <input
            type="datetime-local"
            value={form.date}
            onChange={(e) => update('date', e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/30"
          />
        </div>
        <div>
          <label className="block text-xs text-muted mb-1">Type</label>
          <select
            value={form.type}
            onChange={(e) => update('type', e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/30"
          >
            <option>Near miss</option>
            <option>First aid injury</option>
            <option>Medical injury</option>
            <option>Property damage</option>
            <option>Fatality</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-muted mb-1">Severity</label>
          <select
            value={form.severity}
            onChange={(e) => update('severity', e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/30"
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
            <option>Critical</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-muted mb-1">Location on site</label>
          <input
            type="text"
            value={form.location}
            onChange={(e) => update('location', e.target.value)}
            placeholder="e.g. 3rd Floor — North wing"
            className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs text-muted mb-1">Person(s) involved</label>
        <input
          type="text"
          value={form.persons}
          onChange={(e) => update('persons', e.target.value)}
          placeholder="Worker names"
          className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30"
        />
      </div>

      <div>
        <label className="block text-xs text-muted mb-1">Description of incident</label>
        <textarea
          value={form.description}
          onChange={(e) => update('description', e.target.value)}
          rows={3}
          placeholder="Describe what happened..."
          className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30 resize-none"
        />
      </div>

      <div>
        <label className="block text-xs text-muted mb-1">Immediate action taken</label>
        <textarea
          value={form.action}
          onChange={(e) => update('action', e.target.value)}
          rows={2}
          placeholder="What was done immediately..."
          className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30 resize-none"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs text-muted mb-1">Reported by (name)</label>
          <input
            type="text"
            value={form.reportedBy}
            onChange={(e) => update('reportedBy', e.target.value)}
            placeholder="Your name"
            className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30"
          />
        </div>
        <div>
          <label className="block text-xs text-muted mb-1">Role</label>
          <input
            type="text"
            value={form.reportedRole}
            onChange={(e) => update('reportedRole', e.target.value)}
            placeholder="Your role"
            className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30"
          />
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="followup"
          checked={form.followUp}
          onChange={(e) => update('followUp', e.target.checked)}
          className="w-4 h-4 rounded border-gray-300 accent-[#C85A3E]"
        />
        <label htmlFor="followup" className="text-sm text-ink">
          Follow-up action required
        </label>
      </div>

      <div className="flex gap-2 pt-1">
        <button
          type="button"
          onClick={onCancel}
          className="flex-1 py-2.5 rounded-xl text-sm border border-gray-200 text-muted hover:text-ink transition-colors"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="flex-1 py-2.5 rounded-xl text-sm bg-terracotta text-white font-medium hover:bg-terracotta/90 transition-colors shadow-sm"
        >
          Submit Report
        </button>
      </div>
    </form>
  )
}
