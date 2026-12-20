import { useState } from 'react'

const TERRACOTTA = '#C85A3E'
const GOV_BLUE = '#1E40AF'
const GOV_BLUE_LIGHT = '#DBEAFE'

const SITE_NAME = 'Prestige Ozone — Tower C'

const SLUMP_RANGES = {
  M20: '75–100 mm',
  M25: '75–100 mm',
  M30: '50–100 mm',
  M35: '50–100 mm',
  M40: '50–100 mm',
}

const STRUCTURE_ELEMENTS = [
  'Foundation Footing', 'Foundation Column', 'Ground Floor Slab',
  '1st Floor Column', '1st Floor Slab', '2nd Floor Column',
  '2nd Floor Slab', '3rd Floor Column', '3rd Floor Slab',
  '4th Floor Column', '4th Floor Slab', '5th Floor Column', '5th Floor Slab',
]

const GRADES = ['M20', 'M25', 'M30', 'M35', 'M40']
const CURING_METHODS = ['Ponding', 'Curing compound', 'Wet gunny bags', 'Sprinkling']
const STATUSES = ['Scheduled', 'In Progress', 'Completed', 'Stripped', 'Cube Test Pending']

const INITIAL_POURS = [
  { id: 'PC-2025-001', date: '2025-09-15', element: 'Foundation Footing', grade: 'M25', volume: 45.5, slump: 85, status: 'Completed' },
  { id: 'PC-2025-002', date: '2025-09-22', element: 'Ground Floor Slab', grade: 'M30', volume: 62.0, slump: 90, status: 'Stripped' },
  { id: 'PC-2025-003', date: '2025-10-05', element: '1st Floor Column', grade: 'M25', volume: 18.3, slump: 78, status: 'Completed' },
  { id: 'PC-2025-004', date: '2025-10-18', element: '1st Floor Slab', grade: 'M30', volume: 60.5, slump: 92, status: 'Cube Test Pending' },
  { id: 'PC-2025-005', date: '2025-11-02', element: '2nd Floor Column', grade: 'M30', volume: 22.0, slump: 80, status: 'Scheduled' },
]

const QUALITY_CHECKLIST = [
  { label: 'Reinforcement checked as per drawing', checked: true },
  { label: 'Shuttering properly done and oiled', checked: true },
  { label: 'Cover blocks fixed correctly', checked: true },
  { label: 'Reinforcement cleaned of rust / debris', checked: true },
  { label: 'Concreting equipment ready (pump / mixer)', checked: true },
  { label: 'Test cubes prepared (3 standard + 3 accelerated)', checked: true },
  { label: 'Mix design approved by consultant', checked: true },
  { label: 'RMC truck dispatched / Materials available', checked: true },
  { label: 'Slump test conducted — within range', checked: true },
  { label: 'Pump / transit mixer arranged', checked: true },
]

const CUBE_RESULTS = [
  { id: 'PC-2025-001-C1', castDate: '2025-09-15', testDate: '2025-10-13', day7: 14.2, day28: 22.5, characteristic: 25 },
  { id: 'PC-2025-001-C2', castDate: '2025-09-15', testDate: '2025-10-13', day7: 13.8, day28: 21.8, characteristic: 25 },
  { id: 'PC-2025-002-C1', castDate: '2025-09-22', testDate: '2025-10-20', day7: 16.5, day28: 28.3, characteristic: 30 },
  { id: 'PC-2025-004-C1', castDate: '2025-10-18', testDate: null, day7: null, day28: null, characteristic: 30 },
]

const STATUS_COLORS = {
  'Scheduled': { bg: '#FEF3C7', color: '#D97706' },
  'In Progress': { bg: '#DBEAFE', color: GOV_BLUE },
  'Completed': { bg: '#D1FAE5', color: '#059669' },
  'Stripped': { bg: '#F3E8FF', color: '#7C3AED' },
  'Cube Test Pending': { bg: '#FEE2E2', color: '#DC2626' },
}

function StatusBadge({ status }) {
  const c = STATUS_COLORS[status] || STATUS_COLORS['Scheduled']
  return (
    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: c.bg, color: c.color }}>
      {status}
    </span>
  )
}

function CubeResultModal({ pour, onClose }) {
  const cubes = CUBE_RESULTS.filter(c => c.id.startsWith(pour.id))
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5 bg-black/50" onClick={onClose}>
      <div className="bg-white rounded-3xl w-full max-w-md max-h-[90vh] overflow-y-auto shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-ink">Cube Test Results</h3>
            <p className="text-xs text-muted">{pour.id} · {pour.element} · {pour.grade}</p>
          </div>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream text-ink text-sm">✕</button>
        </div>

        <div className="p-5 space-y-4">
          <div className="rounded-xl overflow-hidden border border-gray-100">
            <table className="w-full text-xs">
              <thead>
                <tr className="bg-gray-50">
                  <th className="text-left py-2 px-3 text-muted font-medium">Cube ID</th>
                  <th className="text-right py-2 px-3 text-muted font-medium">7-day</th>
                  <th className="text-right py-2 px-3 text-muted font-medium">28-day</th>
                  <th className="text-center py-2 px-3 text-muted font-medium">Result</th>
                </tr>
              </thead>
              <tbody>
                {cubes.map((cube, i) => {
                  const pass28 = cube.day28 != null && cube.day28 >= cube.characteristic * 0.85
                  return (
                    <tr key={i} className={i < cubes.length - 1 ? 'border-b border-gray-50' : ''}>
                      <td className="py-2.5 px-3 text-ink font-mono text-[10px]">{cube.id}</td>
                      <td className="py-2.5 px-3 text-right text-ink">
                        {cube.day7 != null ? `${cube.day7} N/mm²` : '—'}
                      </td>
                      <td className="py-2.5 px-3 text-right">
                        {cube.day28 != null ? (
                          <span className={pass28 ? 'text-green-600 font-medium' : 'text-red-500 font-medium'}>
                            {cube.day28} N/mm²
                          </span>
                        ) : (
                          <span className="text-muted">Pending</span>
                        )}
                      </td>
                      <td className="py-2.5 px-3 text-center">
                        {cube.day28 != null ? (
                          pass28 ? (
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-green-100 text-green-600 text-xs">✓</span>
                          ) : (
                            <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-red-100 text-red-500 text-xs">✕</span>
                          )
                        ) : (
                          <span className="text-[10px] text-muted">—</span>
                        )}
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {cubes.some(c => c.day28 == null) && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl p-3">
              <p className="text-xs text-amber-700">⏳ 28-day test results pending. Submit after testing on {cubes.find(c => c.testDate == null)?.castDate ? new Date(cubes.find(c => c.testDate == null).castDate) : ''} + 28 days.</p>
            </div>
          )}

          {cubes.every(c => c.day28 != null) && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-3 flex items-center gap-2">
              <span className="text-green-600">✓</span>
              <p className="text-xs text-green-700 font-medium">All cube tests passed. Concrete meets {pour.grade} specification.</p>
            </div>
          )}
        </div>

        <div className="p-5 pt-0 flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-2xl bg-cream text-ink text-sm font-semibold active:scale-[0.98] transition-transform"
          >
            Close
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-3 rounded-2xl text-white text-sm font-semibold active:scale-[0.98] transition-transform"
            style={{ backgroundColor: GOV_BLUE }}
          >
            Submit Results
          </button>
        </div>
      </div>
    </div>
  )
}

export default function ConcretePourCard() {
  const [pours, setPours] = useState(INITIAL_POURS)
  const [showNewForm, setShowNewForm] = useState(false)
  const [expandedId, setExpandedId] = useState(null)
  const [selectedPour, setSelectedPour] = useState(null)
  const [checklist, setChecklist] = useState(QUALITY_CHECKLIST)

  const [form, setForm] = useState({
    element: '',
    grade: 'M25',
    mixRef: '',
    source: 'RMC',
    supplier: '',
    volume: '',
    slump: '',
    startTime: '',
    endTime: '',
    temperature: '',
    curingMethod: 'Ponding',
    cubesStandard: 3,
    cubesAccelerated: 3,
    mixDetails: { cement: 'OPC 53', sandZone: 'Zone II', aggregate: '20mm', wcRatio: '0.50', admixture: 'None' },
    steelCheck: false,
    shutteringCheck: false,
    cleanlinessCheck: false,
    concretingStarted: '',
    concretingFinished: '',
    remarks: '',
  })

  const handleNewPour = () => {
    const nextNum = pours.length + 1
    const newPour = {
      id: `PC-2025-${String(nextNum).padStart(3, '0')}`,
      date: new Date().toISOString().split('T')[0],
      element: form.element,
      grade: form.grade,
      volume: parseFloat(form.volume) || 0,
      slump: parseInt(form.slump) || 0,
      status: 'Scheduled',
    }
    setPours([newPour, ...pours])
    setShowNewForm(false)
    setForm({
      element: '', grade: 'M25', mixRef: '', source: 'RMC', supplier: '',
      volume: '', slump: '', startTime: '', endTime: '', temperature: '',
      curingMethod: 'Ponding', cubesStandard: 3, cubesAccelerated: 3,
      mixDetails: { cement: 'OPC 53', sandZone: 'Zone II', aggregate: '20mm', wcRatio: '0.50', admixture: 'None' },
      steelCheck: false, shutteringCheck: false, cleanlinessCheck: false,
      concretingStarted: '', concretingFinished: '', remarks: '',
    })
  }

  const updateStatus = (id, newStatus) => {
    setPours(pours.map(p => p.id === id ? { ...p, status: newStatus } : p))
  }

  return (
    <div className="min-h-screen bg-cream pb-8">
      {/* Header */}
      <div className="bg-paper px-5 pt-10 pb-5 rounded-b-[2.5rem]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-ink">Concrete Pour Card</h1>
            <p className="text-xs text-muted mt-1">{SITE_NAME} · CPWD / IS 456 compliant</p>
          </div>
          <button
            onClick={() => setShowNewForm(true)}
            className="px-4 py-2.5 rounded-2xl text-white text-xs font-semibold active:scale-[0.98] transition-transform"
            style={{ backgroundColor: TERRACOTTA }}
          >
            + New Pour
          </button>
        </div>
      </div>

      <div className="px-5 pt-5 space-y-5">
        {/* New Pour Form */}
        {showNewForm && (
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-ink">New Pour Card</h2>
              <button onClick={() => setShowNewForm(false)} className="text-muted text-sm">✕</button>
            </div>

            <div className="space-y-4">
              {/* Pour Reference */}
              <div className="rounded-xl p-4" style={{ backgroundColor: GOV_BLUE_LIGHT }}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-muted">Pour Reference</p>
                    <p className="text-sm font-bold" style={{ color: GOV_BLUE }}>
                      PC-2025-{String(pours.length + 1).padStart(3, '0')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted">Auto-generated</p>
                    <p className="text-xs" style={{ color: GOV_BLUE }}>CPWD format</p>
                  </div>
                </div>
              </div>

              {/* Basic Details */}
              <div>
                <p className="text-sm font-bold text-ink mb-2" style={{ color: GOV_BLUE }}>Basic Details</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted block mb-1">Date of Pour</label>
                    <input type="date" defaultValue={new Date().toISOString().split('T')[0]}
                      className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink shadow-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">Grade of Concrete</label>
                    <select className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink shadow-sm">
                      {GRADES.map(g => <option key={g}>{g}</option>)}
                    </select>
                  </div>
                  <div className="col-span-2">
                    <label className="text-xs text-muted block mb-1">Structure Element</label>
                    <select className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink shadow-sm">
                      <option value="">Select element...</option>
                      {STRUCTURE_ELEMENTS.map(s => <option key={s}>{s}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Mix Details */}
              <div>
                <p className="text-sm font-bold text-ink mb-2" style={{ color: GOV_BLUE }}>Mix Design Details</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted block mb-1">Mix Design Ref. No.</label>
                    <input type="text" placeholder="e.g., MD/25/001"
                      className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400 shadow-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">Source of Supply</label>
                    <select className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink shadow-sm">
                      <option>RMC</option>
                      <option>Site Mix</option>
                    </select>
                  </div>
                  {form.source === 'RMC' && (
                    <div className="col-span-2">
                      <label className="text-xs text-muted block mb-1">Supplier Name</label>
                      <input type="text" placeholder="e.g., UltraTech RMC, ACC Concrete"
                        className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400 shadow-sm" />
                    </div>
                  )}
                  <div>
                    <label className="text-xs text-muted block mb-1">Cement Type</label>
                    <select className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink shadow-sm">
                      <option>OPC 53</option>
                      <option>OPC 43</option>
                      <option>PPC</option>
                      <option>PSC</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">Sand Zone</label>
                    <select className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink shadow-sm">
                      <option>Zone I</option>
                      <option>Zone II</option>
                      <option>Zone III</option>
                      <option>Zone IV</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">Aggregate Size</label>
                    <select className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink shadow-sm">
                      <option>20 mm</option>
                      <option>10 mm</option>
                      <option>Mixed (20+10)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">Water-Cement Ratio</label>
                    <input type="text" placeholder="0.50" defaultValue="0.50"
                      className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400 shadow-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">Admixture</label>
                    <select className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink shadow-sm">
                      <option>None</option>
                      <option>Superplasticizer</option>
                      <option>Retarder</option>
                      <option>Accelerator</option>
                      <option>Air Entrainment</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Pour Details */}
              <div>
                <p className="text-sm font-bold text-ink mb-2" style={{ color: GOV_BLUE }}>Pour Details</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted block mb-1">Volume (cum)</label>
                    <input type="number" placeholder="0.00" step="0.1"
                      className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400 shadow-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">Slump (mm)</label>
                    <input type="number" placeholder="e.g., 85"
                      className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400 shadow-sm" />
                    <p className="text-[10px] text-muted mt-0.5">Acceptable: {SLUMP_RANGES[form.grade]}</p>
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">Start Time</label>
                    <input type="time"
                      className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink shadow-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">End Time</label>
                    <input type="time"
                      className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink shadow-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">Temp at Pour (°C)</label>
                    <input type="number" placeholder="e.g., 32"
                      className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400 shadow-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">Curing Method</label>
                    <select className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink shadow-sm">
                      {CURING_METHODS.map(m => <option key={m}>{m}</option>)}
                    </select>
                  </div>
                </div>
              </div>

              {/* Test Cubes */}
              <div>
                <p className="text-sm font-bold text-ink mb-2" style={{ color: GOV_BLUE }}>Test Cubes</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted block mb-1">Standard Cubes (IS 516)</label>
                    <input type="number" defaultValue={3}
                      className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink shadow-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">Accelerated Cubes</label>
                    <input type="number" defaultValue={3}
                      className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink shadow-sm" />
                  </div>
                </div>
                <div className="rounded-xl p-3 bg-cream mt-3">
                  <p className="text-xs text-muted mb-1">Cube markings:</p>
                  <p className="text-xs text-ink">Mix grade · Date · Location · Slump value</p>
                </div>
              </div>

              {/* Supervision */}
              <div>
                <p className="text-sm font-bold text-ink mb-2" style={{ color: GOV_BLUE }}>Supervision & Checks</p>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-muted block mb-1">Steel Reinforcement Checked By</label>
                    <select className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink shadow-sm">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">Shuttering Checked By</label>
                    <select className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink shadow-sm">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">Concreting Started By</label>
                    <input type="text" placeholder="Supervisor name"
                      className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400 shadow-sm" />
                  </div>
                  <div>
                    <label className="text-xs text-muted block mb-1">Concreting Finished By</label>
                    <input type="text" placeholder="Supervisor name"
                      className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400 shadow-sm" />
                  </div>
                </div>
              </div>

              {/* Quality Checklist */}
              <div>
                <p className="text-sm font-bold text-ink mb-2" style={{ color: GOV_BLUE }}>Pre-Pour Quality Checklist</p>
                <div className="space-y-2">
                  {checklist.map((item, i) => (
                    <label key={i} className="flex items-center gap-3 bg-cream rounded-xl px-4 py-3 cursor-pointer">
                      <input type="checkbox" defaultChecked={item.checked}
                        className="w-4 h-4 rounded accent-[#1E40AF]"
                        onChange={e => {
                          const next = [...checklist]
                          next[i].checked = e.target.checked
                          setChecklist(next)
                        }} />
                      <span className="text-xs text-ink">{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Remarks */}
              <div>
                <label className="text-xs text-muted block mb-1">Remarks</label>
                <textarea placeholder="Any observations, deviations, or notes..."
                  rows={3}
                  className="w-full bg-cream border-0 rounded-xl px-4 py-3 text-sm text-ink placeholder:text-gray-400 shadow-sm resize-none" />
              </div>

              <button
                onClick={handleNewPour}
                className="w-full py-4 rounded-2xl text-white text-sm font-semibold active:scale-[0.98] transition-transform"
                style={{ backgroundColor: TERRACOTTA }}
              >
                Create Pour Card →
              </button>
            </div>
          </div>
        )}

        {/* Pour Cards History */}
        <div>
          <h2 className="text-base font-bold text-ink mb-3">Pour Cards History</h2>
          <div className="space-y-3">
            {pours.map((pour) => (
              <div key={pour.id} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-xs"
                      style={{ backgroundColor: GOV_BLUE }}>
                      {pour.grade}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-ink">{pour.id}</p>
                      <p className="text-xs text-muted">{pour.element}</p>
                    </div>
                  </div>
                  <StatusBadge status={pour.status} />
                </div>

                <div className="flex items-center gap-4 text-xs text-muted mb-3">
                  <span>{pour.date}</span>
                  <span>·</span>
                  <span>{pour.volume} cum</span>
                  {pour.slump > 0 && (
                    <>
                      <span>·</span>
                      <span>Slump {pour.slump} mm</span>
                    </>
                  )}
                </div>

                {expandedId === pour.id && (
                  <div className="border-t border-gray-100 pt-3 mt-3 space-y-3">
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="bg-cream rounded-xl p-3 text-center">
                        <p className="text-muted text-[10px]">Grade</p>
                        <p className="font-bold text-ink">{pour.grade}</p>
                      </div>
                      <div className="bg-cream rounded-xl p-3 text-center">
                        <p className="text-muted text-[10px]">Volume</p>
                        <p className="font-bold text-ink">{pour.volume} cum</p>
                      </div>
                      <div className="bg-cream rounded-xl p-3 text-center">
                        <p className="text-muted text-[10px]">Slump</p>
                        <p className="font-bold text-ink">{pour.slump} mm</p>
                      </div>
                    </div>
                    <div className="text-xs text-muted bg-cream rounded-xl p-3">
                      <p>Structure: <strong className="text-ink">{pour.element}</strong></p>
                      <p>Date: <strong className="text-ink">{pour.date}</strong></p>
                      <p>Reference: <strong className="text-ink">{pour.id}</strong></p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => setSelectedPour(pour)}
                        className="flex-1 py-2.5 rounded-xl text-xs font-semibold border border-gray-200 text-ink active:scale-[0.98] transition-transform">
                        🧪 Cube Results
                      </button>
                      {pour.status === 'Scheduled' && (
                        <button onClick={() => updateStatus(pour.id, 'In Progress')}
                          className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-white active:scale-[0.98] transition-transform"
                          style={{ backgroundColor: GOV_BLUE }}>
                          Start Pour
                        </button>
                      )}
                      {pour.status === 'In Progress' && (
                        <button onClick={() => updateStatus(pour.id, 'Completed')}
                          className="flex-1 py-2.5 rounded-xl text-xs font-semibold text-white active:scale-[0.98] transition-transform"
                          style={{ backgroundColor: GREEN }}>
                          Mark Complete
                        </button>
                      )}
                    </div>
                  </div>
                )}

                <div className="flex gap-2">
                  <button onClick={() => setExpandedId(expandedId === pour.id ? null : pour.id)}
                    className="flex-1 py-2 text-xs font-medium text-muted bg-cream rounded-xl active:scale-[0.98] transition-transform">
                    {expandedId === pour.id ? 'Hide' : 'View details'}
                  </button>
                  <button
                    onClick={() => {
                      const next = STATUSES[STATUSES.indexOf(pour.status) + 1]
                      if (next) updateStatus(pour.id, next)
                    }}
                    className="py-2 px-3 text-xs font-medium rounded-xl border border-gray-200 text-ink active:scale-[0.98] transition-transform">
                    Advance →
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quality Reference */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h2 className="text-base font-bold text-ink mb-3">📋 IS 456 Slump Reference</h2>
          <div className="grid grid-cols-2 gap-2">
            {Object.entries(SLUMP_RANGES).map(([grade, range]) => (
              <div key={grade} className="flex items-center justify-between bg-cream rounded-xl px-4 py-2.5">
                <span className="text-xs font-bold text-ink">{grade}</span>
                <span className="text-xs text-muted">{range}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Cube Result Modal */}
      {selectedPour && (
        <CubeResultModal pour={selectedPour} onClose={() => setSelectedPour(null)} />
      )}
    </div>
  )
}
