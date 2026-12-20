import { useState, useMemo } from 'react'

const TERRACOTTA = '#C85A3E'
const BLUE = '#3B82F6'
const GREEN = '#10B981'
const PURPLE = '#8B5CF6'

const CATEGORIES = [
  { id: 'shuttering', name: 'Shuttering / Formwork', icon: '🪜', color: '#F59E0B' },
  { id: 'reinforcement', name: 'Reinforcement', icon: '🔩', color: '#EF4444' },
  { id: 'concreting', name: 'Concreting', icon: '🏗️', color: '#6366F1' },
  { id: 'masonry', name: 'Masonry', icon: '🧱', color: '#F97316' },
  { id: 'plastering', name: 'Plastering', icon: '🖌️', color: '#EC4899' },
  { id: 'flooring', name: 'Flooring', icon: '🪵', color: '#14B8A6' },
  { id: 'painting', name: 'Painting', icon: '🎨', color: '#8B5CF6' },
  { id: 'plumbing', name: 'Plumbing', icon: '🚰', color: '#06B6D4' },
  { id: 'electrical', name: 'Electrical', icon: '⚡', color: '#EAB308' },
  { id: 'waterproofing', name: 'WATERPROOFING', icon: '💧', color: '#3B82F6' },
  { id: 'other', name: 'Other', icon: '📋', color: '#6B7280' },
]

const PREDEFINED_ITEMS = {
  shuttering: ['Slab shuttering', 'Beam shuttering', 'Column shuttering', 'Wall shuttering', 'Staircase shuttering'],
  reinforcement: ['Main bars', 'Distribution bars', 'Stirrups', 'Column ties', 'Slab mesh'],
  concreting: ['RCC slab', 'RCC beam', 'RCC column', 'PCC flooring', 'Footing'],
  masonry: ['Brickwork', 'AAC blockwork', 'Stone masonry', 'Partition wall'],
  plastering: ['Internal plaster', 'External plaster', 'Ceiling plaster'],
  flooring: ['Vitrified tile', 'Ceramic tile', 'Marble', 'Granite', 'Wooden floor'],
  painting: ['Primer coat', 'Putty', 'Emulsion paint', 'Distemper', 'Enamel paint'],
  plumbing: ['Pipe laying', 'Fixture installation', 'Drainage', 'Waterproofing'],
  electrical: ['Conduit laying', 'Wiring', 'Fixture installation', 'Panel board'],
  waterproofing: ['Terrace waterproofing', 'Bathroom waterproofing', 'Tank waterproofing'],
}

const UNITS = ['sq.ft', 'sq.m', 'running ft', 'each', 'cum', 'tonnes', 'bags', 'brass', 'kg', 'number', 'litre']

const STATUS_COLORS = {
  measured: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', dot: BLUE },
  approved: { bg: 'bg-green-50', text: 'text-green-700', border: 'border-green-200', dot: GREEN },
  invoiced: { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-200', dot: PURPLE },
}

function formatINR(n) {
  if (n == null || isNaN(n)) return '₹0'
  return '₹' + Number(n).toLocaleString('en-IN')
}

export default function MeasurementBook({ onBack, onNavigate }) {
  const [activeTab, setActiveTab] = useState('today')
  const [expandedId, setExpandedId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [saved, setSaved] = useState(false)
  const [contractorQuery, setContractorQuery] = useState('')
  const [itemQuery, setItemQuery] = useState('')
  const [form, setForm] = useState({
    date: new Date().toISOString().split('T')[0],
    contractor: '',
    description: '',
    category: '',
    item: '',
    location: '',
    qty: '',
    unit: 'sq.ft',
    rate: '',
    remarks: '',
    reference: '',
  })

  const [entries, setEntries] = useState([
    { id: 1, date: '2025-12-15', contractor: 'Ramesh (Civil)', description: '5th floor slab shuttering', category: 'shuttering', item: 'Slab shuttering', location: 'Tower B, 5th Floor', qty: 1200, unit: 'sq.ft', rate: 45, remarks: 'As per drawing A-12', reference: 'BOQ item 5.3', status: 'measured', createdAt: Date.now() - 86400000 },
    { id: 2, date: '2025-12-15', contractor: 'Ramesh (Civil)', description: '5th floor beam shuttering', category: 'shuttering', item: 'Beam shuttering', location: 'Tower B, 5th Floor', qty: 450, unit: 'sq.ft', rate: 48, remarks: '', reference: '', status: 'measured', createdAt: Date.now() - 86000000 },
    { id: 3, date: '2025-12-14', contractor: 'Rajesh Steel', description: '5th floor main reinforcement bars', category: 'reinforcement', item: 'Main bars', location: 'Tower B, 5th Floor', qty: 3.2, unit: 'tonnes', rate: 5500, remarks: 'Fe500 grade', reference: 'Drawing S-08', status: 'approved', createdAt: Date.now() - 172800000 },
    { id: 4, date: '2025-12-14', contractor: 'Rajesh Steel', description: '5th floor distribution bars', category: 'reinforcement', item: 'Distribution bars', location: 'Tower B, 5th Floor', qty: 1.5, unit: 'tonnes', rate: 5400, remarks: '', reference: '', status: 'approved', createdAt: Date.now() - 172000000 },
    { id: 5, date: '2025-12-14', contractor: 'Sri Lakshmi Concrete', description: 'RCC concreting for 5th floor slab', category: 'concreting', item: 'RCC slab', location: 'Tower B, 5th Floor', qty: 12, unit: 'cum', rate: 8500, remarks: 'M30 grade', reference: 'BOQ item 6.1', status: 'approved', createdAt: Date.now() - 170000000 },
    { id: 6, date: '2025-12-13', contractor: 'Kumar Masonry', description: 'Ground floor brickwork', category: 'masonry', item: 'Brickwork', location: 'Tower A, Ground Floor', qty: 450, unit: 'sq.ft', rate: 18, remarks: '1:6 mortar', reference: '', status: 'invoiced', createdAt: Date.now() - 259200000 },
    { id: 7, date: '2025-12-13', contractor: 'Kumar Masonry', description: 'Ground floor internal plaster', category: 'plastering', item: 'Internal plaster', location: 'Tower A, Ground Floor', qty: 800, unit: 'sq.ft', rate: 22, remarks: '12mm thick', reference: '', status: 'invoiced', createdAt: Date.now() - 258000000 },
    { id: 8, date: '2025-12-12', contractor: 'Arjun Electricals', description: '4th floor conduit laying', category: 'electrical', item: 'Conduit laying', location: 'Tower B, 4th Floor', qty: 450, unit: 'running ft', rate: 35, remarks: 'PVC 25mm', reference: 'Electrical drawing E-04', status: 'measured', createdAt: Date.now() - 345600000 },
    { id: 9, date: '2025-12-12', contractor: 'Sri Lakshmi Plumbing', description: '3rd floor water supply pipe laying', category: 'plumbing', item: 'Pipe laying', location: 'Tower B, 3rd Floor', qty: 120, unit: 'running ft', rate: 150, remarks: 'UPVC 50mm', reference: '', status: 'measured', createdAt: Date.now() - 344000000 },
    { id: 10, date: '2025-12-11', contractor: 'Kumar Masonry', description: '3rd floor vitrified tile flooring', category: 'flooring', item: 'Vitrified tile', location: 'Tower A, 3rd Floor', qty: 600, unit: 'sq.ft', rate: 85, remarks: '600x600mm', reference: 'BOQ item 9.2', status: 'approved', createdAt: Date.now() - 432000000 },
    { id: 11, date: '2025-12-11', contractor: 'Kumar Masonry', description: 'Ground floor primer coat', category: 'painting', item: 'Primer coat', location: 'Tower A, Ground Floor', qty: 900, unit: 'sq.ft', rate: 8, remarks: 'White cement based', reference: '', status: 'approved', createdAt: Date.now() - 430000000 },
    { id: 12, date: '2025-12-10', contractor: 'Arjun Electricals', description: '4th floor electrical wiring', category: 'electrical', item: 'Wiring', location: 'Tower B, 4th Floor', qty: 320, unit: 'running ft', rate: 28, remarks: '1.5 sq.mm FRLS', reference: '', status: 'measured', createdAt: Date.now() - 518400000 },
    { id: 13, date: '2025-12-10', contractor: 'Waterproof Pro', description: '5th floor terrace waterproofing', category: 'waterproofing', item: 'Terrace waterproofing', location: 'Tower B, Terrace', qty: 800, unit: 'sq.ft', rate: 35, remarks: 'Dr. Fixit LWC', reference: 'BOQ item 11.1', status: 'approved', createdAt: Date.now() - 516000000 },
    { id: 14, date: '2025-12-09', contractor: 'Ramesh (Civil)', description: '5th floor column shuttering', category: 'shuttering', item: 'Column shuttering', location: 'Tower B, 5th Floor', qty: 85, unit: 'each', rate: 2200, remarks: '8 columns', reference: '', status: 'invoiced', createdAt: Date.now() - 604800000 },
    { id: 15, date: '2025-12-09', contractor: 'Sri Lakshmi Concrete', description: 'RCC concreting for 5th floor columns', category: 'concreting', item: 'RCC column', location: 'Tower B, 5th Floor', qty: 4.5, unit: 'cum', rate: 9200, remarks: 'M30 grade', reference: 'BOQ item 6.3', status: 'invoiced', createdAt: Date.now() - 602000000 },
    { id: 16, date: '2025-12-08', contractor: 'Rajesh Steel', description: '5th floor stirrups', category: 'reinforcement', item: 'Stirrups', location: 'Tower B, 5th Floor', qty: 820, unit: 'kg', rate: 72, remarks: '8mm MS bars', reference: '', status: 'measured', createdAt: Date.now() - 691200000 },
  ])

  const [suggestions] = useState(['Ramesh (Civil)', 'Rajesh Steel', 'Sri Lakshmi Concrete', 'Kumar Masonry', 'Arjun Electricals', 'Sri Lakshmi Plumbing', 'Waterproof Pro'])

  const filteredContractors = useMemo(() => {
    if (!contractorQuery) return []
    return suggestions.filter(c => c.toLowerCase().includes(contractorQuery.toLowerCase())).slice(0, 5)
  }, [contractorQuery, suggestions])

  const filteredItems = useMemo(() => {
    if (!itemQuery || !form.category) return []
    const items = PREDEFINED_ITEMS[form.category] || []
    return items.filter(item => item.toLowerCase().includes(itemQuery.toLowerCase()))
  }, [itemQuery, form.category])

  const filteredEntries = useMemo(() => {
    const today = new Date().toISOString().split('T')[0]
    if (activeTab === 'today') return entries.filter(e => e.date === today).sort((a, b) => b.id - a.id)
    if (activeTab === 'pending') return entries.filter(e => e.status === 'measured').sort((a, b) => b.id - a.id)
    return [...entries].sort((a, b) => b.id - a.id)
  }, [entries, activeTab])

  const totals = useMemo(() => {
    const t = { measured: 0, approved: 0, invoiced: 0 }
    entries.forEach(e => {
      const amt = e.qty * e.rate
      if (e.status === 'measured') t.measured += amt
      else if (e.status === 'approved') t.approved += amt
      else if (e.status === 'invoiced') t.invoiced += amt
    })
    return t
  }, [entries])

  const catForItem = (catId) => CATEGORIES.find(c => c.id === catId)

  const handleApprove = (entry) => {
    setEntries(es => es.map(e => e.id === entry.id ? { ...e, status: 'approved' } : e))
  }

  const handleSubmit = () => {
    if (!form.contractor || !form.description || !form.qty || !form.rate) return
    const amount = parseFloat(form.qty) * parseFloat(form.rate)
    const entry = {
      id: Date.now(),
      date: form.date,
      contractor: form.contractor,
      description: form.description,
      category: form.category || 'other',
      item: form.item || form.description,
      location: form.location,
      qty: parseFloat(form.qty),
      unit: form.unit,
      rate: parseFloat(form.rate),
      remarks: form.remarks,
      reference: form.reference,
      status: 'measured',
      createdAt: Date.now(),
    }
    setEntries(es => [entry, ...es])
    setForm({ date: new Date().toISOString().split('T')[0], contractor: '', description: '', category: '', item: '', location: '', qty: '', unit: 'sq.ft', rate: '', remarks: '', reference: '' })
    setContractorQuery('')
    setItemQuery('')
    setShowForm(false)
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const selectContractor = (name) => {
    setForm(f => ({ ...f, contractor: name }))
    setContractorQuery('')
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream flex-shrink-0"><span>←</span></button>
          <div>
            <h2 className="text-lg font-bold text-ink">Measurement Book</h2>
            <p className="text-xs text-muted">Lakeview Heights · Tower B</p>
          </div>
          <button onClick={() => onNavigate('ra_bill')} className="ml-auto text-xs px-3 py-1.5 rounded-full font-medium bg-purple-100 text-purple-700">
            📄 RA Bill
          </button>
        </div>
        <div className="flex items-center gap-2 ml-11">
          <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
            className="bg-cream border-0 rounded-xl px-3 py-2 text-xs text-ink" />
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 mt-4">
        <div className="flex gap-2">
          {[
            { key: 'today', label: "Today's entries", count: entries.filter(e => e.date === new Date().toISOString().split('T')[0]).length },
            { key: 'pending', label: 'Pending approval', count: entries.filter(e => e.status === 'measured').length },
            { key: 'all', label: 'History', count: entries.length },
          ].map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)}
              className={`flex-1 py-2.5 rounded-2xl text-xs font-medium transition-all ${activeTab === tab.key ? 'bg-terracotta text-white shadow-sm' : 'bg-white text-muted'}`}>
              {tab.label}
              {tab.count > 0 && <span className={`ml-1.5 px-1.5 py-0.5 rounded-full text-[10px] ${activeTab === tab.key ? 'bg-white/30 text-white' : 'bg-gray-100 text-gray-600'}`}>{tab.count}</span>}
            </button>
          ))}
        </div>
      </div>

      {/* Entries */}
      <div className="px-5 mt-4 space-y-3">
        {filteredEntries.map(entry => {
          const amount = entry.qty * entry.rate
          const statusStyle = STATUS_COLORS[entry.status] || STATUS_COLORS.measured
          const catInfo = catForItem(entry.category)
          const isExpanded = expandedId === entry.id
          return (
            <div key={entry.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <button onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                className="w-full text-left p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                      style={{ backgroundColor: (catInfo?.color || '#6B7280') + '18' }}>
                      {catInfo?.icon || '📋'}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-ink truncate">{entry.description}</p>
                      <p className="text-xs text-muted">{entry.contractor} · {entry.location}</p>
                    </div>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium flex-shrink-0 ${statusStyle.bg} ${statusStyle.text} border ${statusStyle.border}`}>
                    {entry.status.charAt(0).toUpperCase() + entry.status.slice(1)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <p className="text-xs text-muted">
                    {entry.item} · {entry.qty} {entry.unit} @ ₹{entry.rate}/{entry.unit}
                  </p>
                  <p className="text-sm font-bold text-ink">{formatINR(amount)}</p>
                </div>
                <p className="text-[10px] text-muted mt-1">{entry.date}</p>
              </button>

              {isExpanded && (
                <div className="px-4 pb-4 pt-1 border-t border-gray-50">
                  <div className="grid grid-cols-2 gap-2 mt-3">
                    <div className="bg-cream rounded-xl p-2.5">
                      <p className="text-[10px] text-muted">Quantity</p>
                      <p className="text-sm font-medium text-ink">{entry.qty} {entry.unit}</p>
                    </div>
                    <div className="bg-cream rounded-xl p-2.5">
                      <p className="text-[10px] text-muted">Rate per unit</p>
                      <p className="text-sm font-medium text-ink">₹{entry.rate}/{entry.unit}</p>
                    </div>
                    <div className="bg-cream rounded-xl p-2.5">
                      <p className="text-[10px] text-muted">Amount</p>
                      <p className="text-sm font-bold text-ink">{formatINR(amount)}</p>
                    </div>
                    <div className="bg-cream rounded-xl p-2.5">
                      <p className="text-[10px] text-muted">Category</p>
                      <p className="text-sm font-medium text-ink">{catInfo?.name || entry.category}</p>
                    </div>
                  </div>
                  {entry.reference && (
                    <div className="mt-2 bg-terracotta/5 rounded-xl p-2.5">
                      <p className="text-[10px] text-terracotta font-medium">Reference</p>
                      <p className="text-xs text-ink">{entry.reference}</p>
                    </div>
                  )}
                  {entry.remarks && (
                    <div className="mt-2 bg-gray-50 rounded-xl p-2.5">
                      <p className="text-[10px] text-muted font-medium">Remarks</p>
                      <p className="text-xs text-ink">{entry.remarks}</p>
                    </div>
                  )}
                  {entry.status === 'measured' && (
                    <button onClick={() => handleApprove(entry)}
                      className="w-full mt-3 py-2.5 rounded-xl text-white text-xs font-medium"
                      style={{ backgroundColor: GREEN }}>
                      ✓ Approve entry
                    </button>
                  )}
                </div>
              )}
            </div>
          )
        })}
        {filteredEntries.length === 0 && (
          <div className="text-center py-10">
            <span className="text-4xl block mb-2">📋</span>
            <p className="text-sm text-muted">
              {activeTab === 'today' ? "No entries for today" : activeTab === 'pending' ? 'Nothing pending approval' : 'No entries yet'}
            </p>
            <p className="text-xs text-muted mt-1">
              {activeTab === 'today' ? 'Tap the + button to add a measurement' : ''}
            </p>
          </div>
        )}
      </div>

      {/* Summary */}
      <div className="px-5 mt-4 mb-6">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-xs font-medium text-muted mb-2">Summary</p>
          <div className="space-y-1.5">
            <div className="flex justify-between text-sm">
              <span className="text-muted">Total measured</span>
              <span className="font-medium text-ink">{formatINR(totals.measured)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted">Pending approval</span>
              <span className="font-medium" style={{ color: BLUE }}>{formatINR(totals.measured)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted">Invoiced</span>
              <span className="font-medium" style={{ color: PURPLE }}>{formatINR(totals.invoiced)}</span>
            </div>
            <div className="flex justify-between text-sm pt-2 border-t border-gray-100">
              <span className="font-medium text-ink">Total value</span>
              <span className="font-bold text-ink">{formatINR(totals.measured + totals.approved + totals.invoiced)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Add Entry Button */}
      <div className="fixed bottom-6 right-5">
        <button onClick={() => setShowForm(true)}
          className="w-14 h-14 rounded-full text-white text-2xl shadow-lg flex items-center justify-center active:scale-95 transition-transform"
          style={{ backgroundColor: TERRACOTTA }}>
          +
        </button>
      </div>

      {/* Add Entry Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/40 flex items-end sm:items-center justify-center z-50">
          <div className="bg-paper rounded-t-[2rem] sm:rounded-3xl p-5 w-full max-w-lg space-y-3.5 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-base font-bold text-ink">New Measurement Entry</h3>
              <button onClick={() => setShowForm(false)} className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-muted">✕</button>
            </div>

            {saved && (
              <div className="bg-green-50 border border-green-200 rounded-2xl p-3 text-center text-sm text-green-700">
                ✓ Entry saved to measurement book
              </div>
            )}

            <div>
              <label className="text-xs font-medium text-muted block mb-1.5">Date</label>
              <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
                className="w-full bg-cream border-0 rounded-xl px-4 py-2.5 text-sm text-ink" />
            </div>

            <div className="relative">
              <label className="text-xs font-medium text-muted block mb-1.5">Contractor name</label>
              <input type="text" placeholder="e.g. Ramesh (Civil)" value={contractorQuery}
                onChange={e => { setContractorQuery(e.target.value); setForm(f => ({ ...f, contractor: e.target.value })) }}
                className="w-full bg-cream border-0 rounded-xl px-4 py-2.5 text-sm text-ink placeholder:text-gray-400" />
              {filteredContractors.length > 0 && (
                <div className="absolute z-10 left-0 right-0 mt-1 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                  {filteredContractors.map((c, i) => (
                    <button key={i} onClick={() => selectContractor(c)}
                      className="w-full text-left px-4 py-2.5 text-sm text-ink hover:bg-cream flex items-center gap-2">
                      <span>👷</span> {c}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="text-xs font-medium text-muted block mb-1.5">Work description</label>
              <input type="text" placeholder="e.g. 5th floor slab shuttering" value={form.description}
                onChange={e => setForm(f => ({ ...f, description: e.target.value }))}
                className="w-full bg-cream border-0 rounded-xl px-4 py-2.5 text-sm text-ink placeholder:text-gray-400" />
            </div>

            <div>
              <label className="text-xs font-medium text-muted block mb-1.5">Category</label>
              <div className="grid grid-cols-2 gap-1.5 max-h-40 overflow-y-auto">
                {CATEGORIES.map(cat => (
                  <button key={cat.id} onClick={() => { setForm(f => ({ ...f, category: cat.id, item: '' })); setItemQuery('') }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all ${form.category === cat.id ? 'border-2 shadow-sm' : 'border border-gray-200 bg-white'}`}
                    style={form.category === cat.id ? { borderColor: cat.color, backgroundColor: cat.color + '10' } : {}}>
                    <span>{cat.icon}</span>
                    <span className={form.category === cat.id ? 'font-medium text-ink' : 'text-muted'}>{cat.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {form.category && (
              <div className="relative">
                <label className="text-xs font-medium text-muted block mb-1.5">Measurement item</label>
                <input type="text" placeholder="Type or select item..." value={itemQuery}
                  onChange={e => { setItemQuery(e.target.value); setForm(f => ({ ...f, item: e.target.value })) }}
                  className="w-full bg-cream border-0 rounded-xl px-4 py-2.5 text-sm text-ink placeholder:text-gray-400" />
                {filteredItems.length > 0 && (
                  <div className="absolute z-10 left-0 right-0 mt-1 bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
                    {filteredItems.map((item, i) => (
                      <button key={i} onClick={() => { setForm(f => ({ ...f, item })); setItemQuery('') }}
                        className="w-full text-left px-4 py-2.5 text-sm text-ink hover:bg-cream">
                        {item}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div>
              <label className="text-xs font-medium text-muted block mb-1.5">Location / Area</label>
              <input type="text" placeholder="e.g. 5th Floor, Tower B" value={form.location}
                onChange={e => setForm(f => ({ ...f, location: e.target.value }))}
                className="w-full bg-cream border-0 rounded-xl px-4 py-2.5 text-sm text-ink placeholder:text-gray-400" />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <div>
                <label className="text-xs font-medium text-muted block mb-1.5">Quantity</label>
                <input type="number" placeholder="0" value={form.qty}
                  onChange={e => setForm(f => ({ ...f, qty: e.target.value }))}
                  className="w-full bg-cream border-0 rounded-xl px-4 py-2.5 text-sm text-ink placeholder:text-gray-400" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted block mb-1.5">Unit</label>
                <select value={form.unit} onChange={e => setForm(f => ({ ...f, unit: e.target.value }))}
                  className="w-full bg-cream border-0 rounded-xl px-2 py-2.5 text-sm text-ink">
                  {UNITS.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted block mb-1.5">Rate (₹)</label>
                <input type="number" placeholder="0" value={form.rate}
                  onChange={e => setForm(f => ({ ...f, rate: e.target.value }))}
                  className="w-full bg-cream border-0 rounded-xl px-4 py-2.5 text-sm text-ink placeholder:text-gray-400" />
              </div>
            </div>

            {/* Auto-calculated amount */}
            {form.qty && form.rate && (
              <div className="bg-terracotta/5 border border-terracotta/20 rounded-2xl px-4 py-3 flex items-center justify-between">
                <span className="text-xs font-medium" style={{ color: TERRACOTTA }}>Auto-calculated amount</span>
                <span className="text-lg font-bold" style={{ color: TERRACOTTA }}>{formatINR(parseFloat(form.qty || 0) * parseFloat(form.rate || 0))}</span>
              </div>
            )}

            <div>
              <label className="text-xs font-medium text-muted block mb-1.5">Reference <span className="text-gray-400">(optional)</span></label>
              <input type="text" placeholder="e.g. Drawing no. A-12, BOQ item 5.3" value={form.reference}
                onChange={e => setForm(f => ({ ...f, reference: e.target.value }))}
                className="w-full bg-cream border-0 rounded-xl px-4 py-2.5 text-sm text-ink placeholder:text-gray-400" />
            </div>

            <div>
              <label className="text-xs font-medium text-muted block mb-1.5">Remarks <span className="text-gray-400">(optional)</span></label>
              <textarea placeholder="Any additional notes..." value={form.remarks}
                onChange={e => setForm(f => ({ ...f, remarks: e.target.value }))}
                className="w-full bg-cream border-0 rounded-xl px-4 py-2.5 text-sm text-ink placeholder:text-gray-400 h-16" />
            </div>

            <button onClick={handleSubmit}
              disabled={!form.contractor || !form.description || !form.qty || !form.rate}
              className="w-full py-3.5 rounded-2xl text-white text-sm font-medium disabled:opacity-50 active:scale-95 transition-all"
              style={{ backgroundColor: TERRACOTTA }}>
              Save Entry
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
