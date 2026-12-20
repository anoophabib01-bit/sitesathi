import { useState, useMemo } from 'react'

const CATEGORIES = [
  'Cement', 'Steel', 'Sand', 'Bricks', 'Electrical', 'Plumbing', 'Labour', 'Equipment', 'Other',
]

const CATEGORY_COLORS = {
  Cement: 'bg-gray-200 text-gray-700',
  Steel: 'bg-orange-200 text-orange-700',
  Sand: 'bg-yellow-200 text-yellow-700',
  Bricks: 'bg-red-200 text-red-700',
  Electrical: 'bg-yellow-200 text-yellow-800',
  Plumbing: 'bg-blue-200 text-blue-700',
  Labour: 'bg-green-200 text-green-700',
  Equipment: 'bg-purple-200 text-purple-700',
  Other: 'bg-gray-200 text-gray-600',
}

const PAYMENT_STATUS_COLORS = {
  Clear: 'bg-green-100 text-green-700',
  Pending: 'bg-amber-100 text-amber-700',
  Overdue: 'bg-red-100 text-red-700',
}

const FILTER_TABS = ['All', 'Active', 'Pending Payment', 'Completed']

const INITIAL_VENDORS = [
  {
    id: 1,
    name: 'Lakshmi Cement Traders',
    category: 'Cement',
    contact: '+91 98765 43210',
    address: 'Yelahanka, Bangalore',
    gstin: '29AABCL1234R1ZX',
    pan: 'AABCL1234R',
    status: 'Active',
    paymentStatus: 'Pending',
    paymentAmount: 285000,
    rates: [
      { material: 'OPC 53 Grade', rate: 410, date: '2026-12-10', unit: 'bag', remarks: 'Current rate' },
      { material: 'OPC 53 Grade', rate: 405, date: '2026-11-05', unit: 'bag', remarks: 'Rate hike' },
      { material: 'PPC Cement', rate: 385, date: '2026-12-01', unit: 'bag', remarks: 'New material' },
      { material: 'OPC 43 Grade', rate: 370, date: '2026-10-15', unit: 'bag', remarks: '' },
      { material: 'OPC 53 Grade', rate: 400, date: '2026-09-20', unit: 'bag', remarks: '' },
    ],
    deliveries: [
      { date: '2026-12-15', material: 'OPC 53 Grade', qty: 500, challan: 'CH-112', amount: 205000, status: 'Delivered' },
      { date: '2026-12-08', material: 'PPC Cement', qty: 200, challan: 'CH-109', amount: 77000, status: 'Delivered' },
      { date: '2026-11-28', material: 'OPC 53 Grade', qty: 100, challan: 'CH-104', amount: 41000, status: 'Delivered' },
    ],
    payments: [
      { date: '2026-12-01', billNo: 'BL-201', amount: 150000, paid: 50000, tds: 7500, balance: 92500, mode: 'UPI' },
      { date: '2026-11-20', billNo: 'BL-198', amount: 95000, paid: 95000, tds: 0, balance: 0, mode: 'NEFT' },
      { date: '2026-11-01', billNo: 'BL-195', amount: 120000, paid: 60000, tds: 3000, balance: 57000, mode: 'Cheque' },
    ],
  },
  {
    id: 2,
    name: 'Durga Steel Services',
    category: 'Steel',
    contact: '+91 87654 32109',
    address: 'Peenya, Bangalore',
    gstin: '29AABCD5678N2ZY',
    pan: 'AABCD5678N',
    status: 'Active',
    paymentStatus: 'Clear',
    paymentAmount: 0,
    rates: [
      { material: 'TMT Fe500', rate: 62, date: '2026-12-12', unit: 'kg', remarks: 'Current rate' },
      { material: 'TMT Fe500', rate: 60, date: '2026-11-01', unit: 'kg', remarks: '' },
      { material: 'Binding Wire', rate: 85, date: '2026-12-01', unit: 'kg', remarks: 'New' },
      { material: 'TMT Fe415', rate: 58, date: '2026-10-15', unit: 'kg', remarks: '' },
    ],
    deliveries: [
      { date: '2026-12-14', material: 'TMT Fe500', qty: 2000, challan: 'CH-045', amount: 124000, status: 'Delivered' },
      { date: '2026-12-01', material: 'Binding Wire', qty: 100, challan: 'CH-042', amount: 8500, status: 'Delivered' },
    ],
    payments: [
      { date: '2026-12-10', billNo: 'BL-089', amount: 132500, paid: 132500, tds: 0, balance: 0, mode: 'NEFT' },
      { date: '2026-11-25', billNo: 'BL-085', amount: 180000, paid: 180000, tds: 5400, balance: 0, mode: 'UPI' },
    ],
  },
  {
    id: 3,
    name: 'RK Suppliers',
    category: 'Sand',
    contact: '+91 76543 21098',
    address: 'Bommanahalli, Bangalore',
    gstin: '29AABCR9012P3ZW',
    pan: 'AABCR9012P',
    status: 'Active',
    paymentStatus: 'Pending',
    paymentAmount: 45000,
    rates: [
      { material: 'River Sand', rate: 3500, date: '2026-12-08', unit: 'truck (6 units)', remarks: 'Current rate' },
      { material: 'M-Sand', rate: 2800, date: '2026-12-08', unit: 'truck (6 units)', remarks: 'Current rate' },
      { material: 'Aggregate 20mm', rate: 3200, date: '2026-11-15', unit: 'truck (6 units)', remarks: '' },
      { material: 'River Sand', rate: 3400, date: '2026-10-20', unit: 'truck (6 units)', remarks: '' },
    ],
    deliveries: [
      { date: '2026-12-12', material: 'River Sand', qty: 6, challan: 'CH-234', amount: 21000, status: 'Delivered' },
      { date: '2026-12-05', material: 'M-Sand', qty: 6, challan: 'CH-231', amount: 16800, status: 'Delivered' },
    ],
    payments: [
      { date: '2026-12-01', billNo: 'BL-312', amount: 45000, paid: 0, tds: 0, balance: 45000, mode: 'Cash' },
    ],
  },
  {
    id: 4,
    name: 'Sri Venkateshwara Sand',
    category: 'Sand',
    contact: '+91 65432 10987',
    address: 'Electronic City, Bangalore',
    gstin: '29AABCS3456Q4ZV',
    pan: 'AABCS3456Q',
    status: 'Active',
    paymentStatus: 'Clear',
    paymentAmount: 0,
    rates: [
      { material: 'River Sand', rate: 3550, date: '2026-12-10', unit: 'truck (6 units)', remarks: 'Current rate' },
      { material: 'M-Sand', rate: 2750, date: '2026-12-10', unit: 'truck (6 units)', remarks: '' },
    ],
    deliveries: [
      { date: '2026-12-11', material: 'River Sand', qty: 3, challan: 'CH-567', amount: 10650, status: 'Delivered' },
    ],
    payments: [
      { date: '2026-12-05', billNo: 'BL-445', amount: 10650, paid: 10650, tds: 0, balance: 0, mode: 'UPI' },
    ],
  },
  {
    id: 5,
    name: 'Ganesh Bricks',
    category: 'Bricks',
    contact: '+91 54321 09876',
    address: 'Krishnarajapuram, Bangalore',
    gstin: '29AABCS3456Q5ZV',
    pan: 'AABCS3456Q',
    status: 'Active',
    paymentStatus: 'Pending',
    paymentAmount: 8500,
    rates: [
      { material: 'Red Bricks', rate: 8, date: '2026-12-09', unit: 'piece', remarks: 'Current rate' },
      { material: 'AAC Blocks', rate: 55, date: '2026-12-09', unit: 'piece', remarks: 'New material' },
      { material: 'Red Bricks', rate: 7.5, date: '2026-10-01', unit: 'piece', remarks: '' },
    ],
    deliveries: [
      { date: '2026-12-13', material: 'Red Bricks', qty: 5000, challan: 'CH-901', amount: 40000, status: 'Delivered' },
      { date: '2026-12-06', material: 'AAC Blocks', qty: 500, challan: 'CH-898', amount: 27500, status: 'Delivered' },
    ],
    payments: [
      { date: '2026-12-01', billNo: 'BL-567', amount: 35000, paid: 26500, tds: 0, balance: 8500, mode: 'Cash' },
    ],
  },
  {
    id: 6,
    name: 'A1 Plumbing Supplies',
    category: 'Plumbing',
    contact: '+91 43210 98765',
    address: 'Rajajinagar, Bangalore',
    gstin: '29AABCA2345S6ZT',
    pan: 'AABCA2345S',
    status: 'Active',
    paymentStatus: 'Clear',
    paymentAmount: 0,
    rates: [
      { material: 'PVC Pipe 4 inch', rate: 380, date: '2026-12-11', unit: 'piece (3m)', remarks: 'Current rate' },
      { material: 'CPVC Pipe 1 inch', rate: 95, date: '2026-12-11', unit: 'piece (3m)', remarks: '' },
      { material: 'PVC Pipe 3 inch', rate: 280, date: '2026-11-01', unit: 'piece (3m)', remarks: '' },
    ],
    deliveries: [
      { date: '2026-12-10', material: 'PVC Pipe 4 inch', qty: 50, challan: 'CH-334', amount: 19000, status: 'Delivered' },
    ],
    payments: [
      { date: '2026-12-05', billNo: 'BL-678', amount: 19000, paid: 19000, tds: 0, balance: 0, mode: 'UPI' },
    ],
  },
  {
    id: 7,
    name: 'Modern Electrical Co',
    category: 'Electrical',
    contact: '+91 32109 87654',
    address: 'Chickpet, Bangalore',
    gstin: '29AABME5678T7ZS',
    pan: 'AABME5678T',
    status: 'Active',
    paymentStatus: 'Pending',
    paymentAmount: 18500,
    rates: [
      { material: 'Wire 2.5 sq.mm', rate: 28, date: '2026-12-12', unit: 'meter', remarks: 'Current rate' },
      { material: 'MCB 32A', rate: 285, date: '2026-12-12', unit: 'piece', remarks: '' },
      { material: 'Conduit 25mm', rate: 65, date: '2026-12-01', unit: 'piece (3m)', remarks: '' },
      { material: 'Wire 1.5 sq.mm', rate: 18, date: '2026-11-10', unit: 'meter', remarks: '' },
    ],
    deliveries: [
      { date: '2026-12-13', material: 'Wire 2.5 sq.mm', qty: 500, challan: 'CH-778', amount: 14000, status: 'Delivered' },
      { date: '2026-12-07', material: 'MCB 32A', qty: 20, challan: 'CH-775', amount: 5700, status: 'Delivered' },
    ],
    payments: [
      { date: '2026-12-01', billNo: 'BL-890', amount: 19700, paid: 1200, tds: 0, balance: 18500, mode: 'Cash' },
    ],
  },
  {
    id: 8,
    name: 'Arun RMC',
    category: 'Equipment',
    contact: '+91 21098 76543',
    address: 'Hoskote, Bangalore',
    gstin: '29AABAR9012U8ZR',
    pan: 'AABAR9012U',
    status: 'Active',
    paymentStatus: 'Clear',
    paymentAmount: 0,
    rates: [
      { material: 'M20 Ready Mix', rate: 4100, date: '2026-12-14', unit: 'cum', remarks: 'Current rate' },
      { material: 'M25 Ready Mix', rate: 4400, date: '2026-12-14', unit: 'cum', remarks: '' },
      { material: 'M20 Ready Mix', rate: 4000, date: '2026-11-15', unit: 'cum', remarks: 'Rate revision' },
    ],
    deliveries: [
      { date: '2026-12-14', material: 'M20 Ready Mix', qty: 10, challan: 'CH-556', amount: 41000, status: 'Delivered' },
      { date: '2026-12-08', material: 'M20 Ready Mix', qty: 8, challan: 'CH-551', amount: 32800, status: 'Delivered' },
    ],
    payments: [
      { date: '2026-12-10', billNo: 'BL-445', amount: 41000, paid: 41000, tds: 1230, balance: 0, mode: 'NEFT' },
      { date: '2026-11-20', billNo: 'BL-440', amount: 32800, paid: 32800, tds: 984, balance: 0, mode: 'UPI' },
    ],
  },
]

function RateTrendIndicator({ rates, material }) {
  const materialRates = rates
    .filter((r) => r.material === material)
    .sort((a, b) => new Date(b.date) - new Date(a.date))

  if (materialRates.length < 2) return null
  const latest = materialRates[0].rate
  const previous = materialRates[1].rate
  if (latest > previous)
    return (
      <span className="text-red-500 text-xs font-semibold ml-1" title="Rate increased">
        ↑ +₹{(latest - previous).toFixed(2)}
      </span>
    )
  if (latest < previous)
    return (
      <span className="text-green-500 text-xs font-semibold ml-1" title="Rate decreased">
        ↓ -₹{(previous - latest).toFixed(2)}
      </span>
    )
  return (
    <span className="text-gray-400 text-xs ml-1" title="Same rate">
      →
    </span>
  )
}

export default function VendorManagement({ siteName = 'Vijayalakshmi Enclave' }) {
  const [vendors] = useState(INITIAL_VENDORS)
  const [search, setSearch] = useState('')
  const [activeFilter, setActiveFilter] = useState('All')
  const [selectedVendor, setSelectedVendor] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)

  const filtered = useMemo(() => {
    let list = vendors
    if (activeFilter === 'Active') list = list.filter((v) => v.status === 'Active')
    else if (activeFilter === 'Pending Payment') list = list.filter((v) => v.paymentStatus === 'Pending')
    else if (activeFilter === 'Completed') list = list.filter((v) => v.paymentStatus === 'Clear')
    if (search.trim()) {
      const q = search.toLowerCase()
      list = list.filter(
        (v) => v.name.toLowerCase().includes(q) || v.gstin.toLowerCase().includes(q),
      )
    }
    return list
  }, [vendors, search, activeFilter])

  const getStatusCounts = () => ({
    All: vendors.length,
    Active: vendors.filter((v) => v.status === 'Active').length,
    'Pending Payment': vendors.filter((v) => v.paymentStatus === 'Pending').length,
    Completed: vendors.filter((v) => v.paymentStatus === 'Clear').length,
  })

  const counts = getStatusCounts()

  const formatINR = (n) => '₹' + n.toLocaleString('en-IN')

  const handleWhatsApp = (vendor) => {
    const msg = encodeURIComponent(
      `Dear ${vendor.name},\n\nWe would like to initiate payment for the pending amount of ${formatINR(vendor.paymentAmount)}. Please confirm your bank details.\n\nRegards,`,
    )
    window.open(`https://wa.me/${vendor.contact.replace(/\D/g, '')}?text=${msg}`, '_blank')
  }

  if (selectedVendor) {
    return (
      <div className="space-y-4">
        <button
          onClick={() => setSelectedVendor(null)}
          className="text-sm text-muted hover:text-ink flex items-center gap-1 mb-2"
        >
          ← Back to vendors
        </button>

        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-bold text-ink">{selectedVendor.name}</h3>
              <span
                className={`inline-block mt-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  CATEGORY_COLORS[selectedVendor.category] || CATEGORY_COLORS['Other']
                }`}
              >
                {selectedVendor.category}
              </span>
            </div>
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                PAYMENT_STATUS_COLORS[selectedVendor.paymentStatus]
              }`}
            >
              {selectedVendor.paymentStatus}
              {selectedVendor.paymentAmount > 0 && ` — ${formatINR(selectedVendor.paymentAmount)}`}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <span className="text-muted block text-xs">Contact</span>
              <span className="text-ink font-medium">{selectedVendor.contact}</span>
            </div>
            <div>
              <span className="text-muted block text-xs">Address</span>
              <span className="text-ink font-medium">{selectedVendor.address}</span>
            </div>
            <div>
              <span className="text-muted block text-xs">GSTIN</span>
              <span className="text-ink font-mono text-xs">{selectedVendor.gstin}</span>
            </div>
            <div>
              <span className="text-muted block text-xs">PAN</span>
              <span className="text-ink font-mono text-xs">{selectedVendor.pan}</span>
            </div>
          </div>
        </div>

        {/* Rate History */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h4 className="font-semibold text-ink">Rate History</h4>
            <button className="text-xs bg-terracotta text-white px-3 py-1.5 rounded-xl font-medium hover:bg-terracotta/90 transition-colors">
              + Add New Rate
            </button>
          </div>
          {(() => {
            const materialMap = new Map()
            selectedVendor.rates.forEach((r) => {
              if (!materialMap.has(r.material)) materialMap.set(r.material, [])
              materialMap.get(r.material).push(r)
            })
            return Array.from(materialMap.entries()).map(([material, materialRates]) => (
              <div key={material} className="mb-4 last:mb-0">
                <div className="flex items-center gap-1 mb-2">
                  <span className="text-sm font-medium text-ink">{material}</span>
                  <RateTrendIndicator rates={selectedVendor.rates} material={material} />
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b border-gray-200 text-left text-muted">
                        <th className="pb-1.5 pr-3 font-medium">Rate</th>
                        <th className="pb-1.5 pr-3 font-medium">Date</th>
                        <th className="pb-1.5 pr-3 font-medium">Unit</th>
                        <th className="pb-1.5 font-medium">Remarks</th>
                      </tr>
                    </thead>
                    <tbody>
                      {materialRates.map((r, i) => (
                        <tr key={i} className="border-b border-gray-50">
                          <td className="py-1.5 pr-3 font-medium text-ink">{formatINR(r.rate)}</td>
                          <td className="py-1.5 pr-3 text-muted">
                            {new Date(r.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </td>
                          <td className="py-1.5 pr-3 text-muted">{r.unit}</td>
                          <td className="py-1.5 text-muted italic">{r.remarks || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))
          })()}
        </div>

        {/* Recent Deliveries */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h4 className="font-semibold text-ink mb-3">Recent Deliveries</h4>
          <div className="space-y-2">
            {selectedVendor.deliveries.map((d, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
              >
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-ink">{d.material}</div>
                  <div className="text-xs text-muted">
                    {new Date(d.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })} ·{' '}
                    {d.qty} units · Challan: {d.challan}
                  </div>
                </div>
                <div className="text-right ml-4">
                  <div className="text-sm font-semibold text-ink">{formatINR(d.amount)}</div>
                  <span className="text-xs text-green-600">{d.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Payment History */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h4 className="font-semibold text-ink mb-3">Payment History</h4>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-gray-200 text-left text-muted">
                  <th className="pb-2 pr-2 font-medium">Date</th>
                  <th className="pb-2 pr-2 font-medium">Bill No</th>
                  <th className="pb-2 pr-2 font-medium">Amount</th>
                  <th className="pb-2 pr-2 font-medium">Paid</th>
                  <th className="pb-2 pr-2 font-medium">TDS</th>
                  <th className="pb-2 pr-2 font-medium">Balance</th>
                  <th className="pb-2 font-medium">Mode</th>
                </tr>
              </thead>
              <tbody>
                {selectedVendor.payments.map((p, i) => (
                  <tr key={i} className="border-b border-gray-50">
                    <td className="py-2 pr-2 text-muted whitespace-nowrap">
                      {new Date(p.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </td>
                    <td className="py-2 pr-2 text-ink font-medium">{p.billNo}</td>
                    <td className="py-2 pr-2 text-ink">{formatINR(p.amount)}</td>
                    <td className="py-2 pr-2 text-green-600">{formatINR(p.paid)}</td>
                    <td className="py-2 pr-2 text-muted">{p.tds > 0 ? formatINR(p.tds) : '—'}</td>
                    <td
                      className={`py-2 pr-2 font-medium ${p.balance > 0 ? 'text-red-500' : 'text-green-600'}`}
                    >
                      {formatINR(p.balance)}
                    </td>
                    <td className="py-2">
                      <span
                        className={`px-2 py-0.5 rounded-lg text-xs ${
                          p.mode === 'Cash'
                            ? 'bg-green-100 text-green-700'
                            : p.mode === 'UPI'
                              ? 'bg-purple-100 text-purple-700'
                              : p.mode === 'Cheque'
                                ? 'bg-blue-100 text-blue-700'
                                : 'bg-gray-100 text-gray-700'
                        }`}
                      >
                        {p.mode}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h4 className="font-semibold text-ink mb-3">Quick Actions</h4>
          <div className="grid grid-cols-3 gap-3">
            <button className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-200 hover:border-terracotta/40 hover:bg-terracotta/5 transition-colors">
              <span className="text-2xl">📋</span>
              <span className="text-xs font-medium text-ink">Place Order</span>
            </button>
            <button
              onClick={() => handleWhatsApp(selectedVendor)}
              className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-200 hover:border-[#25D366]/40 hover:bg-[#25D366]/5 transition-colors"
            >
              <span className="text-2xl">💬</span>
              <span className="text-xs font-medium text-ink">Send Payment</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-4 rounded-xl border border-gray-200 hover:border-terracotta/40 hover:bg-terracotta/5 transition-colors">
              <span className="text-2xl">📄</span>
              <span className="text-xs font-medium text-ink">Download Ledger</span>
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-ink">Vendors & Suppliers</h2>
          <p className="text-sm text-muted">{siteName}</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-terracotta text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-terracotta/90 transition-colors flex items-center gap-1.5 shadow-sm"
        >
          <span>+</span> Add Vendor
        </button>
      </div>

      <input
        type="text"
        placeholder="Search by vendor name or GSTIN..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30 focus:border-terracotta/50"
      />

      <div className="flex gap-1 overflow-x-auto pb-1">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveFilter(tab)}
            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
              activeFilter === tab
                ? 'bg-terracotta text-white shadow-sm'
                : 'bg-white text-muted border border-gray-200 hover:text-ink'
            }`}
          >
            {tab}
            <span
              className={`ml-1.5 text-xs ${
                activeFilter === tab ? 'text-white/80' : 'text-gray-400'
              }`}
            >
              {counts[tab]}
            </span>
          </button>
        ))}
      </div>

      <div className="grid gap-3">
        {filtered.map((vendor) => (
          <button
            key={vendor.id}
            onClick={() => setSelectedVendor(vendor)}
            className="w-full bg-white rounded-2xl shadow-sm p-4 text-left hover:shadow-md transition-all border border-transparent hover:border-terracotta/20"
          >
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-ink truncate">{vendor.name}</h3>
                <div className="flex items-center gap-2 mt-1.5">
                  <span
                    className={`px-2 py-0.5 rounded-lg text-xs font-medium ${
                      CATEGORY_COLORS[vendor.category] || CATEGORY_COLORS['Other']
                    }`}
                  >
                    {vendor.category}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                      PAYMENT_STATUS_COLORS[vendor.paymentStatus]
                    }`}
                  >
                    {vendor.paymentStatus}
                    {vendor.paymentAmount > 0 && ` · ${formatINR(vendor.paymentAmount)}`}
                  </span>
                </div>
              </div>
              <span className="text-gray-400 text-lg leading-none ml-2">›</span>
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
              <span>📞 {vendor.contact}</span>
              <span>📍 {vendor.address}</span>
              <span className="font-mono">GST: {vendor.gstin}</span>
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-10">
          <p className="text-muted text-sm">No vendors found matching your criteria.</p>
        </div>
      )}
    </div>
  )
}
