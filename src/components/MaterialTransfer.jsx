import { useState, useMemo } from 'react';

const CURRENT_SITE = 'Lakeview Tower A';

const OTHER_SITES = [
  { id: 1, name: 'Lakeview Tower B', stock: { 'Cement OPC 53': 200, 'TMT 12mm': 500, 'River Sand': 300, 'Bricks': 5000 } },
  { id: 2, name: 'Green Park Residency', stock: { 'Cement OPC 53': 150, 'TMT 10mm': 300, 'M-Sand': 200, 'Bricks': 3000 } },
  { id: 3, name: 'Sunshine Apartments', stock: { 'Cement PPC': 100, 'TMT 16mm': 200, 'Sand': 150, 'AAC Blocks': 1000 } },
  { id: 4, name: 'Royal Enclave', stock: { 'Cement OPC 43': 180, 'TMT 8mm': 400, 'Crushed Stone Dust': 250, 'Bricks': 4000 } },
];

const ALL_STOCK = [
  { name: 'Cement OPC 53', category: 'Cement', unit: 'bags', available: 320 },
  { name: 'Cement PPC', category: 'Cement', unit: 'bags', available: 180 },
  { name: 'Cement OPC 43', category: 'Cement', unit: 'bags', available: 150 },
  { name: 'TMT 8mm', category: 'Steel', unit: 'rods', available: 120 },
  { name: 'TMT 10mm', category: 'Steel', unit: 'rods', available: 85 },
  { name: 'TMT 12mm', category: 'Steel', unit: 'rods', available: 200 },
  { name: 'TMT 16mm', category: 'Steel', unit: 'rods', available: 150 },
  { name: 'TMT 20mm', category: 'Steel', unit: 'rods', available: 80 },
  { name: 'River Sand', category: 'Sand', unit: 'cft', available: 500 },
  { name: 'M-Sand', category: 'Sand', unit: 'cft', available: 350 },
  { name: 'Plastering Sand', category: 'Sand', unit: 'cft', available: 200 },
  { name: '10mm Aggregate', category: 'Aggregate', unit: 'cft', available: 300 },
  { name: '20mm Aggregate', category: 'Aggregate', unit: 'cft', available: 250 },
  { name: 'Red Clay Bricks', category: 'Bricks', unit: 'pieces', available: 15000 },
  { name: 'Fly Ash Bricks', category: 'Bricks', unit: 'pieces', available: 8000 },
  { name: 'AAC Blocks', category: 'Blocks', unit: 'pieces', available: 500 },
  { name: 'Vitrified Tiles 600×1200', category: 'Tiles', unit: 'sq.ft', available: 2000 },
  { name: 'Ceramic Tiles 300×300', category: 'Tiles', unit: 'sq.ft', available: 1500 },
  { name: 'Waterproofing', category: 'Chemical', unit: 'litres', available: 100 },
  { name: 'Wall Putty', category: 'Finishing', unit: 'bags', available: 200 },
];

const STATUS_CONFIG = {
  sent: { label: 'Sent', color: 'bg-blue-100 text-blue-700 border-blue-200', dot: 'bg-blue-500' },
  in_transit: { label: 'In Transit', color: 'bg-amber-100 text-amber-700 border-amber-200', dot: 'bg-amber-500' },
  received: { label: 'Received', color: 'bg-green-100 text-green-700 border-green-200', dot: 'bg-green-500' },
  cancelled: { label: 'Cancelled', color: 'bg-gray-100 text-gray-600 border-gray-200', dot: 'bg-gray-400' },
};

const INITIAL_TRANSFERS = [
  {
    id: 'TC-2025-001',
    date: '2025-12-18',
    fromSite: 'Lakeview Tower A',
    toSite: 'Lakeview Tower B',
    material: 'Cement OPC 53',
    quantity: 50,
    unit: 'bags',
    purpose: 'Tower B slab pouring — urgent requirement',
    driver: 'Ramesh Driver',
    vehicle: 'KA-03-AB-4567',
    expectedArrival: '2025-12-19',
    sentBy: 'Sathish (Supervisor)',
    receivedBy: '',
    status: 'in_transit',
  },
  {
    id: 'TC-2025-002',
    date: '2025-12-15',
    fromSite: 'Green Park Residency',
    toSite: 'Lakeview Tower A',
    material: 'River Sand',
    quantity: 5,
    unit: 'brass',
    purpose: 'Plastering work on 3rd floor',
    driver: 'Mohan Driver',
    vehicle: 'KA-05-CD-7890',
    expectedArrival: '2025-12-16',
    sentBy: 'Site Manager — Green Park',
    receivedBy: 'Rajesh Kumar (Mason)',
    status: 'received',
  },
];

const INITIAL_STOCK = {
  'Cement OPC 53': 270,
  'TMT 12mm': 198,
  'River Sand': 495,
  'Cement PPC': 180,
  'TMT 10mm': 85,
  'M-Sand': 350,
  'TMT 16mm': 150,
  'TMT 8mm': 120,
  'Red Clay Bricks': 15000,
  'Fly Ash Bricks': 8000,
  'AAC Blocks': 500,
  '10mm Aggregate': 300,
  '20mm Aggregate': 250,
  'Vitrified Tiles 600×1200': 2000,
  'Ceramic Tiles 300×300': 1500,
  'Waterproofing': 100,
  'Wall Putty': 200,
};

function generateChallanNumber() {
  const num = Math.floor(Math.random() * 999) + 1;
  const year = new Date().getFullYear();
  return `TC-${year}-${String(num).padStart(3, '0')}`;
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

function getStatusTimeline(status) {
  const steps = [
    { key: 'sent', label: 'Sent' },
    { key: 'in_transit', label: 'In Transit' },
    { key: 'received', label: 'Received' },
  ];
  const currentIdx = steps.findIndex((s) => s.key === status);
  if (currentIdx === -1) return steps.map((s) => ({ ...s, done: false, current: false }));
  return steps.map((s, i) => ({ ...s, done: i <= currentIdx, current: i === currentIdx }));
}

export default function MaterialTransfer() {
  const [activeTab, setActiveTab] = useState('all');
  const [transfers, setTransfers] = useState(INITIAL_TRANSFERS);
  const [stock, setStock] = useState(INITIAL_STOCK);
  const [expandedId, setExpandedId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [nextChallanNum] = useState(() => {
    const maxNum = transfers.reduce((max, t) => {
      const num = parseInt(t.id.split('-')[2]);
      return num > max ? num : max;
    }, 0);
    return `TC-${new Date().getFullYear()}-${String(maxNum + 1).padStart(3, '0')}`;
  });

  const [form, setForm] = useState({
    fromSite: '',
    toSite: '',
    material: '',
    quantity: '',
    unit: '',
    purpose: '',
    driver: '',
    vehicle: '',
    expectedArrival: '',
  });

  const filteredTransfers = useMemo(() => {
    if (activeTab === 'all') return transfers;
    if (activeTab === 'outgoing') return transfers.filter((t) => t.fromSite === CURRENT_SITE);
    if (activeTab === 'incoming') return transfers.filter((t) => t.toSite === CURRENT_SITE);
    return transfers;
  }, [transfers, activeTab]);

  function handleCreateTransfer(e) {
    e.preventDefault();
    const newTransfer = {
      id: nextChallanNum,
      date: new Date().toISOString().split('T')[0],
      fromSite: form.fromSite,
      toSite: form.toSite,
      material: form.material,
      quantity: parseInt(form.quantity) || 0,
      unit: form.unit,
      purpose: form.purpose,
      driver: form.driver,
      vehicle: form.vehicle,
      expectedArrival: form.expectedArrival,
      sentBy: 'Current User',
      receivedBy: '',
      status: 'sent',
    };
    setTransfers((prev) => [newTransfer, ...prev]);
    setForm({ fromSite: '', toSite: '', material: '', quantity: '', unit: '', purpose: '', driver: '', vehicle: '', expectedArrival: '' });
    setShowForm(false);
  }

  function markStatus(challanId, newStatus) {
    setTransfers((prev) =>
      prev.map((t) => {
        if (t.id !== challanId) return t;
        const updated = { ...t, status: newStatus };

        // Stock updates
        if (newStatus === 'received') {
          const sourceStock = OTHER_SITES.find((s) => s.name === t.fromSite)?.stock;
          const matName = t.material;

          // Deduct from source (simulated)
          if (sourceStock && sourceStock[matName] !== undefined) {
            sourceStock[matName] = Math.max(0, sourceStock[matName] - t.quantity);
          }

          // Add to destination
          setStock((prevStock) => ({
            ...prevStock,
            [matName]: (prevStock[matName] || 0) + t.quantity,
          }));
        }

        return updated;
      })
    );
  }

  function cancelTransfer(challanId) {
    setTransfers((prev) => prev.map((t) => (t.id === challanId ? { ...t, status: 'cancelled' } : t)));
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      {/* ─── Header ─── */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-ink tracking-tight">Material Transfer</h1>
          <p className="text-muted text-sm mt-0.5">
            {CURRENT_SITE} · Transfer challan management
          </p>
        </div>
        <button
          onClick={() => setShowForm((p) => !p)}
          className="px-5 py-2.5 bg-terracotta text-white text-sm font-medium rounded-xl hover:bg-terracotta-dark transition-colors shadow-sm flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
          New Transfer
        </button>
      </div>

      {/* ─── New Transfer Form ─── */}
      {showForm && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 bg-cream/50">
            <h2 className="font-bold text-ink">New Transfer Challan</h2>
            <p className="text-xs text-muted mt-0.5">Challan: {nextChallanNum} · Auto-generated</p>
          </div>
          <form onSubmit={handleCreateTransfer} className="p-6 space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">From Site</label>
                <select
                  required
                  value={form.fromSite}
                  onChange={(e) => setForm((f) => ({ ...f, fromSite: e.target.value, toSite: e.target.value === e.target.value ? '' : f.toSite }))}
                  className="w-full bg-cream border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                >
                  <option value="">Select site...</option>
                  {OTHER_SITES.map((s) => (
                    <option key={s.id} value={s.name}>{s.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">To Site</label>
                <select
                  required
                  value={form.toSite}
                  onChange={(e) => setForm((f) => ({ ...f, toSite: e.target.value }))}
                  className="w-full bg-cream border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                >
                  <option value="">Select site...</option>
                  {OTHER_SITES.filter((s) => s.name !== form.fromSite).map((s) => (
                    <option key={s.id} value={s.name}>{s.name}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* From → To Arrow */}
            {form.fromSite && form.toSite && (
              <div className="flex items-center justify-center gap-3 py-2">
                <span className="px-3 py-1.5 bg-cream rounded-lg text-xs font-medium text-ink">{form.fromSite}</span>
                <svg className="w-5 h-5 text-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                <span className="px-3 py-1.5 bg-terracotta/10 rounded-lg text-xs font-medium text-terracotta">{form.toSite}</span>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">Material</label>
                <select
                  required
                  value={form.material}
                  onChange={(e) => setForm((f) => ({ ...f, material: e.target.value }))}
                  className="w-full bg-cream border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                >
                  <option value="">Select material...</option>
                  {ALL_STOCK.map((m) => (
                    <option key={m.name} value={m.name}>
                      {m.name} ({m.available} {m.unit} available)
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">Quantity</label>
                <input
                  type="number"
                  required
                  min="1"
                  value={form.quantity}
                  onChange={(e) => setForm((f) => ({ ...f, quantity: e.target.value }))}
                  className="w-full bg-cream border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">Unit</label>
                <input
                  type="text"
                  required
                  value={form.unit}
                  onChange={(e) => setForm((f) => ({ ...f, unit: e.target.value }))}
                  className="w-full bg-cream border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                  placeholder="bags, rods, cft..."
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">Driver Name (optional)</label>
                <input
                  type="text"
                  value={form.driver}
                  onChange={(e) => setForm((f) => ({ ...f, driver: e.target.value }))}
                  className="w-full bg-cream border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                  placeholder="Driver name"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1.5">Vehicle Number (optional)</label>
                <input
                  type="text"
                  value={form.vehicle}
                  onChange={(e) => setForm((f) => ({ ...f, vehicle: e.target.value }))}
                  className="w-full bg-cream border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30"
                  placeholder="KA-XX-XX-XXXX"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Purpose / Remarks</label>
              <textarea
                required
                value={form.purpose}
                onChange={(e) => setForm((f) => ({ ...f, purpose: e.target.value }))}
                rows={2}
                className="w-full bg-cream border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30 resize-none"
                placeholder="Why is this material being transferred?"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-muted mb-1.5">Expected Arrival Date</label>
              <input
                type="date"
                required
                value={form.expectedArrival}
                onChange={(e) => setForm((f) => ({ ...f, expectedArrival: e.target.value }))}
                className="bg-cream border border-gray-200 rounded-xl px-3 py-2.5 text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/30"
              />
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 bg-terracotta text-white text-sm font-medium rounded-xl hover:bg-terracotta-dark transition-colors shadow-sm"
              >
                Create Transfer Challan
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="px-6 py-2.5 bg-white border border-gray-200 text-muted text-sm font-medium rounded-xl hover:bg-cream transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ─── Tabs ─── */}
      <div className="flex items-center gap-1 bg-cream-dark rounded-xl p-1 w-fit">
        {[
          { key: 'all', label: 'All Transfers' },
          { key: 'outgoing', label: 'Outgoing' },
          { key: 'incoming', label: 'Incoming' },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === tab.key ? 'bg-white text-ink shadow-sm' : 'text-muted hover:text-ink'
            }`}
          >
            {tab.label}
            {tab.key === 'all' && (
              <span className="ml-1.5 text-xs bg-cream px-1.5 py-0.5 rounded-full">{transfers.length}</span>
            )}
          </button>
        ))}
      </div>

      {/* ─── Transfer Cards ─── */}
      <div className="space-y-3">
        {filteredTransfers.length === 0 && (
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
            <p className="text-4xl mb-3">📦</p>
            <p className="text-muted font-medium">No transfers found</p>
            <p className="text-xs text-muted mt-1">Create a new transfer to get started</p>
          </div>
        )}

        {filteredTransfers.map((transfer) => {
          const statusCfg = STATUS_CONFIG[transfer.status];
          const isOutgoing = transfer.fromSite === CURRENT_SITE;
          const isExpanded = expandedId === transfer.id;
          const timeline = getStatusTimeline(transfer.status);

          return (
            <div
              key={transfer.id}
              className={`bg-white rounded-2xl shadow-sm border transition-all ${
                isExpanded ? 'border-terracotta/30 ring-1 ring-terracotta/10' : 'border-gray-100 hover:border-gray-200'
              }`}
            >
              {/* Card Header — always visible */}
              <button
                onClick={() => setExpandedId(isExpanded ? null : transfer.id)}
                className="w-full px-5 py-4 flex items-center gap-4 text-left"
              >
                {/* Status dot + Challan number */}
                <div className="flex items-center gap-3 min-w-[140px]">
                  <span className={`w-2.5 h-2.5 rounded-full ${statusCfg.dot} shrink-0`} />
                  <div>
                    <p className="text-sm font-bold text-ink">{transfer.id}</p>
                    <p className="text-xs text-muted">{formatDate(transfer.date)}</p>
                  </div>
                </div>

                {/* From → To */}
                <div className="hidden sm:flex items-center gap-2 flex-1">
                  <span className="text-xs font-medium text-ink bg-cream px-2 py-1 rounded-lg truncate max-w-[140px]">
                    {transfer.fromSite}
                  </span>
                  <svg className="w-4 h-4 text-terracotta shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                  <span className="text-xs font-medium text-ink bg-terracotta/10 text-terracotta px-2 py-1 rounded-lg truncate max-w-[140px]">
                    {transfer.toSite}
                  </span>
                </div>

                {/* Material + Qty */}
                <div className="hidden md:block flex-1">
                  <p className="text-sm text-ink font-medium">{transfer.material}</p>
                  <p className="text-xs text-muted">{transfer.quantity} {transfer.unit}</p>
                </div>

                {/* Status Badge */}
                <span className={`px-3 py-1 rounded-lg text-xs font-medium border ${statusCfg.color} shrink-0`}>
                  {statusCfg.label}
                </span>

                {/* Expand chevron */}
                <svg
                  className={`w-4 h-4 text-muted shrink-0 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Expanded Details */}
              {isExpanded && (
                <div className="px-5 pb-5 space-y-5 border-t border-gray-50">
                  {/* Mobile From → To */}
                  <div className="sm:hidden flex items-center gap-2 pt-4">
                    <span className="text-xs font-medium text-ink bg-cream px-2 py-1 rounded-lg">{transfer.fromSite}</span>
                    <svg className="w-4 h-4 text-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    <span className="text-xs font-medium text-ink bg-terracotta/10 text-terracotta px-2 py-1 rounded-lg">{transfer.toSite}</span>
                  </div>

                  {/* Mobile Material */}
                  <div className="md:hidden">
                    <p className="text-sm text-ink font-medium">{transfer.material}</p>
                    <p className="text-xs text-muted">{transfer.quantity} {transfer.unit}</p>
                  </div>

                  {/* Status Timeline */}
                  <div className="flex items-center gap-2 pt-3">
                    {timeline.map((step, i) => (
                      <div key={step.key} className="flex items-center gap-2 flex-1">
                        <div className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium ${
                          step.done ? 'bg-green-50 text-green-700' : 'bg-gray-100 text-gray-400'
                        }`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${step.done ? 'bg-green-500' : 'bg-gray-300'}`} />
                          {step.label}
                        </div>
                        {i < timeline.length - 1 && (
                          <div className={`h-px flex-1 ${step.done ? 'bg-green-300' : 'bg-gray-200'}`} />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Challan Details */}
                  <div className="bg-cream rounded-xl p-5 space-y-3 border border-gray-100">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-ink flex items-center gap-2">
                        <svg className="w-4 h-4 text-terracotta" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                        Transfer Challan
                      </h3>
                      <span className="text-xs font-mono bg-white px-2 py-0.5 rounded border border-gray-200 text-muted">
                        {transfer.id}
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                      <div>
                        <p className="text-xs text-muted">From</p>
                        <p className="font-medium text-ink text-sm">{transfer.fromSite}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted">To</p>
                        <p className="font-medium text-ink text-sm">{transfer.toSite}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted">Material</p>
                        <p className="font-medium text-ink text-sm">{transfer.material}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted">Quantity</p>
                        <p className="font-medium text-ink text-sm">{transfer.quantity} {transfer.unit}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted">Driver</p>
                        <p className="font-medium text-ink text-sm">{transfer.driver || '—'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted">Vehicle</p>
                        <p className="font-medium text-ink text-sm">{transfer.vehicle || '—'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted">Expected Arrival</p>
                        <p className="font-medium text-ink text-sm">{formatDate(transfer.expectedArrival)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted">Purpose</p>
                        <p className="font-medium text-ink text-sm">{transfer.purpose}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted">Sent By</p>
                        <p className="font-medium text-ink text-sm">{transfer.sentBy}</p>
                      </div>
                      <div>
                        <p className="text-xs text-muted">Received By</p>
                        <p className="font-medium text-ink text-sm">
                          {transfer.receivedBy || (
                            <span className="text-muted italic">Awaiting signature...</span>
                          )}
                        </p>
                      </div>
                    </div>

                    {/* QR Placeholder */}
                    <div className="flex items-center gap-3 pt-3 border-t border-gray-200">
                      <div className="w-16 h-16 bg-white border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                        <span className="text-xs text-muted font-mono">QR</span>
                      </div>
                      <div>
                        <p className="text-xs font-medium text-ink">Verification QR Code</p>
                        <p className="text-xs text-muted">Scan to verify challan authenticity</p>
                        <p className="text-xs text-muted font-mono mt-0.5">{transfer.id}</p>
                      </div>
                    </div>
                  </div>

                  {/* Stock Update */}
                  {transfer.status === 'received' && (
                    <div className="bg-green-50 rounded-xl p-4 border border-green-100">
                      <p className="text-xs font-medium text-green-700 mb-2 flex items-center gap-1.5">
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        Stock Updated
                      </p>
                      <p className="text-xs text-green-600">
                        {transfer.material}: {transfer.quantity} {transfer.unit} added to {transfer.toSite} stock
                      </p>
                    </div>
                  )}

                  {/* Actions */}
                  {transfer.status !== 'cancelled' && (
                    <div className="flex flex-wrap items-center gap-2 pt-2">
                      {isOutgoing && transfer.status === 'sent' && (
                        <button
                          onClick={() => markStatus(transfer.id, 'in_transit')}
                          className="px-4 py-2 bg-amber-50 text-amber-700 border border-amber-200 text-xs font-medium rounded-xl hover:bg-amber-100 transition-colors"
                        >
                          Mark In Transit
                        </button>
                      )}
                      {transfer.status === 'in_transit' && !isOutgoing && (
                        <button
                          onClick={() => markStatus(transfer.id, 'received')}
                          className="px-4 py-2 bg-green-50 text-green-700 border border-green-200 text-xs font-medium rounded-xl hover:bg-green-100 transition-colors"
                        >
                          Mark Received
                        </button>
                      )}
                      {isOutgoing && transfer.status === 'sent' && (
                        <button
                          onClick={() => markStatus(transfer.id, 'received')}
                          className="px-4 py-2 bg-green-50 text-green-700 border border-green-200 text-xs font-medium rounded-xl hover:bg-green-100 transition-colors"
                        >
                          Mark Received (Direct)
                        </button>
                      )}
                      {transfer.status === 'sent' && (
                        <button
                          onClick={() => cancelTransfer(transfer.id)}
                          className="px-4 py-2 bg-red-50 text-red-600 border border-red-200 text-xs font-medium rounded-xl hover:bg-red-100 transition-colors"
                        >
                          Cancel Transfer
                        </button>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
