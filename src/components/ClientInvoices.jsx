import { useState } from 'react'

const TERRACOTTA = '#C85A3E'
const WHATSAPP_GREEN = '#25D366'

const STATUS_COLORS = {
  Draft: 'bg-gray-100 text-gray-600',
  Sent: 'bg-blue-100 text-blue-700',
  Viewed: 'bg-indigo-100 text-indigo-700',
  Paid: 'bg-green-100 text-green-700',
  Overdue: 'bg-red-100 text-red-700',
  'Partially Paid': 'bg-amber-100 text-amber-700',
}

const PAYMENT_MODES = ['Cash', 'UPI', 'Cheque', 'NEFT', 'RTGS']

const INITIAL_INVOICES = [
  {
    id: 'INV-2025-001',
    client: 'Lakeview Apartments',
    clientAddress: 'Plot 42, Bannerghatta Road, Bangalore 560076',
    date: '2025-06-01',
    periodFrom: '2025-06-01',
    periodTo: '2025-06-30',
    raBills: 'RA-2025-018, RA-2025-019',
    items: [
      { description: 'RCC work — 1st to 3rd floor slabs & columns', boq: 'BOQ-01-A', category: 'RCC', amount: 1050000 },
      { description: 'Formwork & shuttering for RCC', boq: 'BOQ-02-B', category: 'Shuttering', amount: 125000 },
    ],
    subtotal: 1175000,
    gst: 0,
    tds: 0,
    total: 1175000,
    terms: 'Within 15 days',
    remarks: 'First RA bill milestone. GST applicable — works contract.',
    status: 'Paid',
    payments: [
      { date: '2025-06-10', amount: 1175000, mode: 'NEFT', utr: 'NEFT-82937462', balance: 0 },
    ],
  },
  {
    id: 'INV-2025-002',
    client: 'Lakeview Apartments',
    clientAddress: 'Plot 42, Bannerghatta Road, Bangalore 560076',
    date: '2025-07-05',
    periodFrom: '2025-07-01',
    periodTo: '2025-07-31',
    raBills: 'RA-2025-022',
    items: [
      { description: 'Shuttering & masonry — 4th floor walls', boq: 'BOQ-03-A', category: 'Masonry', amount: 687500 },
    ],
    subtotal: 687500,
    gst: 123750,
    tds: 8750,
    total: 875000,
    terms: 'Within 15 days',
    remarks: 'GST extra on current milestone.',
    status: 'Sent',
    payments: [],
    daysPending: 12,
  },
  {
    id: 'INV-2025-003',
    client: 'Lakeview Apartments',
    clientAddress: 'Plot 42, Bannerghatta Road, Bangalore 560076',
    date: '2025-05-01',
    periodFrom: '2025-05-01',
    periodTo: '2025-05-31',
    raBills: 'RA-2025-012',
    items: [
      { description: 'Electrical rough-in — 3rd floor (conduit, boxes, DB)', boq: 'BOQ-15-A', category: 'Electrical', amount: 215000 },
      { description: 'Plumbing lines — 3rd floor (UPVC, CPVC)', boq: 'BOQ-16-A', category: 'Plumbing', amount: 168000 },
    ],
    subtotal: 383000,
    gst: 68940,
    tds: 4060,
    total: 455000,
    terms: 'Within 15 days',
    remarks: 'Originally ₹4,20,000, adjusted to ₹4,55,000 after variations.',
    status: 'Overdue',
    payments: [
      { date: '2025-05-05', amount: 150000, mode: 'Cheque', utr: 'CH-48721', balance: 305000 },
    ],
    daysPending: 35,
  },
]

const PAYMENT_HISTORY = [
  { date: '2025-06-10', invoice: 'INV-2025-001', client: 'Lakeview Apartments', amount: 1175000, mode: 'NEFT', utr: 'NEFT-82937462', balance: 0 },
  { date: '2025-05-05', invoice: 'INV-2025-003', client: 'Lakeview Apartments', amount: 150000, mode: 'Cheque', utr: 'CH-48721', balance: 305000 },
]

function fmt(n) {
  if (n == null || isNaN(n)) return '₹0'
  if (n >= 100000) return '₹' + (n / 100000).toFixed(2) + ' L'
  if (n >= 1000) return '₹' + (n / 1000).toFixed(1) + ' K'
  return '₹' + n.toLocaleString('en-IN')
}

function fmtFull(n) {
  if (n == null || isNaN(n)) return '₹0'
  return '₹' + n.toLocaleString('en-IN')
}

function formatINR(n) {
  return '₹' + n.toLocaleString('en-IN')
}

function nextInvoiceNum(invoices) {
  const max = invoices.reduce((mx, inv) => {
    const m = inv.id.match(/INV-(\d+)-(\d+)/)
    if (m) return Math.max(mx, parseInt(m[2], 10))
    return mx
  }, 0)
  return `INV-2025-${String(max + 1).padStart(3, '0')}`
}

function InvoiceDetailModal({ invoice, onBack, onRecordPayment, onShareWA }) {
  const [showPayment, setShowPayment] = useState(false)
  const [payForm, setPayForm] = useState({ amount: '', date: '', mode: 'UPI', utr: '' })
  const received = invoice.payments?.reduce((s, p) => s + p.amount, 0) || 0
  const balance = invoice.total - received
  const isPaid = balance <= 0
  const isOverdue = invoice.status === 'Overdue'

  const handleRecordPayment = () => {
    if (!payForm.amount || !payForm.date) return
    onRecordPayment(invoice.id, {
      amount: parseFloat(payForm.amount),
      date: payForm.date,
      mode: payForm.mode,
      utr: payForm.utr || '—',
    })
    setPayForm({ amount: '', date: '', mode: 'UPI', utr: '' })
    setShowPayment(false)
  }

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <div>
            <h2 className="text-lg font-bold text-ink">Invoice Detail</h2>
            <p className="text-xs text-muted">{invoice.id}</p>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5 pb-8 space-y-3">
        {/* Status badge */}
        <div className="flex items-center justify-between">
          <span className={`text-xs px-3 py-1 rounded-full font-semibold ${STATUS_COLORS[invoice.status] || 'bg-gray-100 text-gray-600'}`}>
            {invoice.status}
          </span>
          {invoice.daysPending > 0 && !isPaid && (
            <span className="text-xs text-muted">{invoice.daysPending} days pending</span>
          )}
        </div>

        {/* Invoice document card */}
        <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
          {/* Letterhead */}
          <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: TERRACOTTA }}>
              <span className="text-white font-bold text-sm">क</span>
            </div>
            <div>
              <p className="text-sm font-bold text-ink">SiteSathi</p>
              <p className="text-xs text-muted">Construction Management</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-xs font-bold text-ink">{invoice.id}</p>
              <p className="text-xs text-muted">{invoice.date}</p>
            </div>
          </div>

          {/* Client */}
          <div>
            <p className="text-xs font-medium text-muted mb-1">Bill To</p>
            <p className="text-sm font-semibold text-ink">{invoice.client}</p>
            <p className="text-xs text-muted">{invoice.clientAddress}</p>
          </div>

          {/* Period + RA Ref */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-cream rounded-xl p-3">
              <p className="text-xs text-muted">Invoice Period</p>
              <p className="text-sm font-medium text-ink">{invoice.periodFrom} → {invoice.periodTo}</p>
            </div>
            <div className="bg-cream rounded-xl p-3">
              <p className="text-xs text-muted">RA Bill Reference</p>
              <p className="text-sm font-medium text-ink">{invoice.raBills}</p>
            </div>
          </div>

          {/* Line items */}
          <div>
            <p className="text-xs font-medium text-muted mb-2">Line Items</p>
            <div className="space-y-2">
              {invoice.items.map((item, i) => (
                <div key={i} className="flex items-start justify-between bg-cream rounded-xl px-3 py-2.5">
                  <div className="flex-1">
                    <p className="text-sm text-ink font-medium">{item.description}</p>
                    <p className="text-xs text-muted">{item.boq} · {item.category}</p>
                  </div>
                  <span className="text-sm font-bold text-ink">{formatINR(item.amount)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Financial breakdown */}
          <div className="border-t border-gray-100 pt-3 space-y-1.5">
            <div className="flex justify-between text-sm">
              <span className="text-muted">Subtotal</span>
              <span className="text-ink">{formatINR(invoice.subtotal)}</span>
            </div>
            {invoice.gst > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted">GST @ 18%</span>
                <span className="text-ink">{formatINR(invoice.gst)}</span>
              </div>
            )}
            {invoice.tds > 0 && (
              <div className="flex justify-between text-sm">
                <span className="text-muted">TDS @ 1%</span>
                <span className="text-red-600">- {formatINR(invoice.tds)}</span>
              </div>
            )}
            <div className="flex justify-between text-base font-bold border-t border-gray-100 pt-2">
              <span className="text-ink">Grand Total</span>
              <span className="text-ink">{formatINR(invoice.total)}</span>
            </div>
          </div>

          {/* Terms */}
          <div className="bg-cream rounded-xl px-3 py-2.5 flex items-center justify-between">
            <span className="text-xs text-muted">Payment Terms</span>
            <span className="text-xs font-medium text-ink">{invoice.terms}</span>
          </div>

          {invoice.remarks && (
            <p className="text-xs text-muted leading-relaxed">{invoice.remarks}</p>
          )}

          {/* Payment status */}
          {!isPaid && (
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3">
              <p className="text-xs text-amber-700 font-medium">Outstanding balance: {formatINR(balance)}</p>
              <p className="text-xs text-amber-600 mt-0.5">Received: {formatINR(received)}</p>
            </div>
          )}
          {isPaid && (
            <div className="bg-green-50 border border-green-200 rounded-2xl p-3 text-center">
              <p className="text-sm font-medium text-green-700">✅ Fully Paid</p>
            </div>
          )}
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-2">
          <button onClick={() => onShareWA(invoice.id)} className="py-3 rounded-2xl text-white text-sm font-medium" style={{ backgroundColor: WHATSAPP_GREEN }}>
            📱 Share on WhatsApp
          </button>
          <button onClick={() => alert('PDF generated! (Demo)')} className="py-3 rounded-2xl bg-ink text-white text-sm font-medium">
            📄 Download PDF
          </button>
          {!isPaid && invoice.status !== 'Overdue' && (
            <button onClick={() => setShowPayment(!showPayment)} className="col-span-2 py-3 rounded-2xl text-white text-sm font-medium" style={{ backgroundColor: TERRACOTTA }}>
              💰 Mark as Paid
            </button>
          )}
          <button onClick={() => alert('Reminder sent via WhatsApp! (Demo)')} className="col-span-2 py-3 rounded-2xl border border-gray-200 bg-white text-sm text-ink font-medium">
            📲 Send Reminder (WhatsApp)
          </button>
        </div>

        {/* Record payment form */}
        {showPayment && (
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-3">
            <p className="text-sm font-bold text-ink">Record Payment</p>
            <input type="number" placeholder="Amount received"
              value={payForm.amount}
              onChange={e => setPayForm(f => ({ ...f, amount: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-4 py-3 text-sm text-ink placeholder:text-gray-400" />
            <input type="date"
              value={payForm.date}
              onChange={e => setPayForm(f => ({ ...f, date: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-4 py-3 text-sm text-ink" />
            <select value={payForm.mode}
              onChange={e => setPayForm(f => ({ ...f, mode: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-4 py-3 text-sm text-ink">
              {PAYMENT_MODES.map(m => <option key={m}>{m}</option>)}
            </select>
            <input type="text" placeholder="UTR / Reference number"
              value={payForm.utr}
              onChange={e => setPayForm(f => ({ ...f, utr: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-4 py-3 text-sm text-ink placeholder:text-gray-400" />
            <div className="flex gap-2">
              <button onClick={handleRecordPayment} className="flex-1 py-3 rounded-2xl text-white text-sm font-medium" style={{ backgroundColor: TERRACOTTA }}>Record Payment</button>
              <button onClick={() => setShowPayment(false)} className="flex-1 py-3 rounded-2xl border border-gray-200 bg-white text-sm text-ink">Cancel</button>
            </div>
          </div>
        )}

        {/* Payment history */}
        {invoice.payments && invoice.payments.length > 0 && (
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <p className="text-xs font-medium text-muted mb-3">Payment History</p>
            <div className="space-y-2">
              {invoice.payments.map((p, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-xs text-ink font-medium">{p.date}</p>
                    <p className="text-xs text-muted">{p.mode} · {p.utr}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-green-700">{formatINR(p.amount)}</p>
                    <p className="text-xs text-muted">Balance: {formatINR(p.balance)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default function ClientInvoices({ onBack }) {
  const [invoices, setInvoices] = useState(INITIAL_INVOICES)
  const [showNew, setShowNew] = useState(false)
  const [selectedInvoice, setSelectedInvoice] = useState(null)
  const [activeTab, setActiveTab] = useState('invoices')
  const [newForm, setNewForm] = useState({
    client: '', clientAddress: '', invoiceDate: '', periodFrom: '', periodTo: '',
    raBills: '', terms: 'Within 15 days', remarks: '', items: [{ description: '', boq: '', category: 'RCC', amount: '' }],
  })

  const totals = invoices.reduce(
    (acc, inv) => {
      acc.total += inv.total
      acc.received += inv.payments?.reduce((s, p) => s + p.amount, 0) || 0
      if (inv.status === 'Overdue') acc.overdue += inv.total - (inv.payments?.reduce((s, p) => s + p.amount, 0) || 0)
      return acc
    },
    { total: 0, received: 0, overdue: 0 }
  )
  totals.outstanding = totals.total - totals.received

  const handleAddItem = () => {
    setNewForm(f => ({
      ...f,
      items: [...f.items, { description: '', boq: '', category: 'RCC', amount: '' }],
    }))
  }

  const handleRemoveItem = (i) => {
    if (newForm.items.length <= 1) return
    setNewForm(f => ({ ...f, items: f.items.filter((_, idx) => idx !== i) }))
  }

  const calcNewInvoice = () => {
    const subtotal = newForm.items.reduce((s, item) => s + (parseFloat(item.amount) || 0), 0)
    const gst = subtotal > 0 ? Math.round(subtotal * 0.18) : 0
    const tds = subtotal > 0 ? Math.round(subtotal * 0.01) : 0
    const total = subtotal + gst - tds
    return { subtotal, gst, tds, total }
  }

  const handleCreateInvoice = () => {
    if (!newForm.client || !newForm.invoiceDate) return
    const { subtotal, gst, tds, total } = calcNewInvoice()
    const inv = {
      id: nextInvoiceNum(invoices),
      client: newForm.client,
      clientAddress: newForm.clientAddress,
      date: newForm.invoiceDate,
      periodFrom: newForm.periodFrom,
      periodTo: newForm.periodTo,
      raBills: newForm.raBills || '—',
      items: newForm.items.filter(i => i.description).map(i => ({ ...i, amount: parseFloat(i.amount) || 0 })),
      subtotal, gst, tds, total,
      terms: newForm.terms,
      remarks: newForm.remarks,
      status: 'Draft',
      payments: [],
    }
    setInvoices(prev => [inv, ...prev])
    setNewForm({
      client: '', clientAddress: '', invoiceDate: '', periodFrom: '', periodTo: '',
      raBills: '', terms: 'Within 15 days', remarks: '', items: [{ description: '', boq: '', category: 'RCC', amount: '' }],
    })
    setShowNew(false)
  }

  const handleRecordPayment = (invoiceId, payment) => {
    setInvoices(prev => prev.map(inv => {
      if (inv.id !== invoiceId) return inv
      const payments = [...(inv.payments || []), payment]
      const received = payments.reduce((s, p) => s + p.amount, 0)
      const balance = inv.total - received
      let status = inv.status
      if (balance <= 0) status = 'Paid'
      else if (received > 0) status = 'Partially Paid'
      const updatedPayments = payments.map(p => ({ ...p, balance }))
      return { ...inv, payments: updatedPayments, status }
    }))
    setSelectedInvoice(null)
  }

  const handleShareWA = (invoiceId) => {
    alert(`WhatsApp message sent for ${invoiceId}!\n\n"Dear Client, please find attached invoice ${invoiceId} for your reference. Let me know if you have any questions."\n\n(Demo — integrates with WhatsApp Business API)`)
  }

  const { subtotal: newSubtotal, gst: newGst, tds: newTds, total: newTotal } = calcNewInvoice()

  if (selectedInvoice) {
    const inv = invoices.find(i => i.id === selectedInvoice)
    if (inv) {
      return <InvoiceDetailModal invoice={inv} onBack={() => setSelectedInvoice(null)} onRecordPayment={handleRecordPayment} onShareWA={handleShareWA} />
    }
  }

  return (
    <div className="min-h-screen bg-cream pb-8">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <div>
            <h2 className="text-lg font-bold text-ink">Client Invoices</h2>
            <p className="text-xs text-muted">Lakeview Apartments</p>
          </div>
          <button onClick={() => setShowNew(true)} className="ml-auto text-xs px-3 py-1.5 rounded-full text-white font-medium" style={{ backgroundColor: TERRACOTTA }}>
            + New Invoice
          </button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="px-5 mt-5">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-xs text-muted mb-1">Total Invoiced</p>
            <p className="text-lg font-bold text-ink">{fmt(totals.total)}</p>
            <p className="text-xs text-muted">{invoices.length} invoices</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-xs text-muted mb-1">Total Received</p>
            <p className="text-lg font-bold text-green-700">{fmt(totals.received)}</p>
            <p className="text-xs text-muted">{totals.total > 0 ? Math.round((totals.received / totals.total) * 100) : 0}% collected</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-xs text-muted mb-1">Outstanding</p>
            <p className={`text-lg font-bold ${totals.outstanding > 0 ? 'text-amber-600' : 'text-green-700'}`}>{fmt(totals.outstanding)}</p>
            <p className="text-xs text-muted">{totals.outstanding > 0 ? 'Awaiting payment' : 'All clear'}</p>
          </div>
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-xs text-muted mb-1">Overdue</p>
            <p className={`text-lg font-bold ${totals.overdue > 0 ? 'text-red-600' : 'text-green-700'}`}>{fmt(totals.overdue)}</p>
            <p className="text-xs text-muted">{totals.overdue > 0 ? 'Needs follow-up' : 'No overdue'}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-5 mt-5">
        <div className="flex gap-2">
          {['invoices', 'payments'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              className={`text-xs px-4 py-1.5 rounded-full font-medium ${activeTab === tab ? 'bg-terracotta text-white' : 'bg-white text-muted'}`}>
              {tab === 'invoices' ? 'Invoices' : 'Payment History'}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="px-5 mt-4 space-y-3">
        {activeTab === 'invoices' && invoices.map(inv => {
          const received = inv.payments?.reduce((s, p) => s + p.amount, 0) || 0
          const isOverdue = inv.status === 'Overdue'
          return (
            <button key={inv.id} onClick={() => setSelectedInvoice(inv.id)}
              className="w-full bg-white rounded-2xl p-4 shadow-sm text-left hover:shadow-md transition-shadow active:scale-[0.98]">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="text-sm font-bold text-ink">{inv.id}</p>
                  <p className="text-xs text-muted">{inv.date} · {inv.periodFrom} → {inv.periodTo}</p>
                </div>
                <span className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${STATUS_COLORS[inv.status]}`}>
                  {inv.status}
                </span>
              </div>
              <p className="text-sm text-ink font-medium mb-1">{inv.client}</p>
              <p className="text-xs text-muted mb-2">{inv.items.length} item(s) · RA: {inv.raBills}</p>
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-base font-bold text-ink">{formatINR(inv.total)}</p>
                  {inv.gst > 0 && <p className="text-xs text-muted">incl. GST ₹{inv.gst.toLocaleString('en-IN')}</p>}
                  {received > 0 && <p className="text-xs text-green-600 font-medium">{formatINR(received)} received</p>}
                </div>
                {inv.daysPending > 0 && !isOverdue && (
                  <span className="text-xs text-amber-600 font-medium">{inv.daysPending}d pending</span>
                )}
                {isOverdue && (
                  <span className="text-xs text-red-600 font-medium">⚠️ {inv.daysPending}d overdue</span>
                )}
              </div>
              {inv.items.length > 0 && (
                <div className="mt-2 pt-2 border-t border-gray-50">
                  <p className="text-xs text-muted truncate">{inv.items[0].description}</p>
                </div>
              )}
            </button>
          )
        })}

        {activeTab === 'payments' && (
          <div className="bg-white rounded-2xl p-4 shadow-sm overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="text-xs font-medium text-muted pb-2">Date</th>
                  <th className="text-xs font-medium text-muted pb-2">Invoice</th>
                  <th className="text-xs font-medium text-muted pb-2">Client</th>
                  <th className="text-xs font-medium text-muted pb-2 text-right">Amount</th>
                  <th className="text-xs font-medium text-muted pb-2">Mode</th>
                  <th className="text-xs font-medium text-muted pb-2">UTR</th>
                  <th className="text-xs font-medium text-muted pb-2 text-right">Balance</th>
                </tr>
              </thead>
              <tbody>
                {PAYMENT_HISTORY.map((p, i) => (
                  <tr key={i} className="border-b border-gray-50 last:border-0">
                    <td className="text-xs text-ink py-2">{p.date}</td>
                    <td className="text-xs text-ink font-medium">{p.invoice}</td>
                    <td className="text-xs text-muted">{p.client}</td>
                    <td className="text-xs text-green-700 font-medium text-right">{formatINR(p.amount)}</td>
                    <td className="text-xs text-muted">{p.mode}</td>
                    <td className="text-xs text-muted">{p.utr}</td>
                    <td className="text-xs text-ink font-medium text-right">{formatINR(p.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* New Invoice Modal */}
      {showNew && (
        <div className="fixed inset-0 bg-black/40 flex items-end sm:items-center justify-center z-50">
          <div className="bg-paper rounded-t-[2rem] sm:rounded-3xl p-5 w-full max-w-lg space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-ink">New Invoice</h3>
              <button onClick={() => setShowNew(false)} className="text-muted text-lg">✕</button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-muted block mb-1">Invoice Number</label>
                <input type="text" value={nextInvoiceNum(invoices)} readOnly
                  className="w-full bg-gray-100 border-0 rounded-xl px-3 py-2.5 text-sm text-muted" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted block mb-1">Invoice Date</label>
                <input type="date" value={newForm.invoiceDate} onChange={e => setNewForm(f => ({ ...f, invoiceDate: e.target.value }))}
                  className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink" />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-muted block mb-1">Client Name</label>
              <input type="text" placeholder="e.g. Lakeview Apartments" value={newForm.client}
                onChange={e => setNewForm(f => ({ ...f, client: e.target.value }))}
                className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400" />
            </div>

            <div>
              <label className="text-xs font-medium text-muted block mb-1">Client Address</label>
              <textarea placeholder="Full billing address" value={newForm.clientAddress}
                onChange={e => setNewForm(f => ({ ...f, clientAddress: e.target.value }))}
                className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400" rows={2} />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-medium text-muted block mb-1">Period From</label>
                <input type="date" value={newForm.periodFrom} onChange={e => setNewForm(f => ({ ...f, periodFrom: e.target.value }))}
                  className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink" />
              </div>
              <div>
                <label className="text-xs font-medium text-muted block mb-1">Period To</label>
                <input type="date" value={newForm.periodTo} onChange={e => setNewForm(f => ({ ...f, periodTo: e.target.value }))}
                  className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink" />
              </div>
            </div>

            <div>
              <label className="text-xs font-medium text-muted block mb-1">RA Bill Numbers</label>
              <input type="text" placeholder="RA-2025-001, RA-2025-002" value={newForm.raBills}
                onChange={e => setNewForm(f => ({ ...f, raBills: e.target.value }))}
                className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400" />
            </div>

            {/* Line items */}
            <div>
              <label className="text-xs font-medium text-muted block mb-2">Line Items</label>
              <div className="space-y-2">
                {newForm.items.map((item, i) => (
                  <div key={i} className="bg-white rounded-xl p-3 space-y-2">
                    <input type="text" placeholder="Description" value={item.description}
                      onChange={e => {
                        const items = [...newForm.items]
                        items[i] = { ...items[i], description: e.target.value }
                        setNewForm(f => ({ ...f, items }))
                      }}
                      className="w-full bg-cream border-0 rounded-lg px-3 py-2 text-xs text-ink placeholder:text-gray-400" />
                    <div className="grid grid-cols-3 gap-2">
                      <input type="text" placeholder="BOQ Ref" value={item.boq}
                        onChange={e => {
                          const items = [...newForm.items]
                          items[i] = { ...items[i], boq: e.target.value }
                          setNewForm(f => ({ ...f, items }))
                        }}
                        className="bg-cream border-0 rounded-lg px-2 py-1.5 text-xs text-ink placeholder:text-gray-400" />
                      <select value={item.category}
                        onChange={e => {
                          const items = [...newForm.items]
                          items[i] = { ...items[i], category: e.target.value }
                          setNewForm(f => ({ ...f, items }))
                        }}
                        className="bg-cream border-0 rounded-lg px-2 py-1.5 text-xs text-ink">
                        {['RCC', 'Shuttering', 'Masonry', 'Electrical', 'Plumbing', 'Finishing', 'Steel', 'Other'].map(c => <option key={c}>{c}</option>)}
                      </select>
                      <input type="number" placeholder="Amount" value={item.amount}
                        onChange={e => {
                          const items = [...newForm.items]
                          items[i] = { ...items[i], amount: e.target.value }
                          setNewForm(f => ({ ...f, items }))
                        }}
                        className="bg-cream border-0 rounded-lg px-2 py-1.5 text-xs text-ink placeholder:text-gray-400" />
                    </div>
                    {newForm.items.length > 1 && (
                      <button onClick={() => handleRemoveItem(i)} className="text-xs text-red-500 mt-1">Remove</button>
                    )}
                  </div>
                ))}
              </div>
              <button onClick={handleAddItem} className="mt-2 text-xs text-terracotta font-medium">+ Add line item</button>
            </div>

            {/* Totals preview */}
            {newSubtotal > 0 && (
              <div className="bg-cream rounded-xl p-3 space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="text-muted">Subtotal</span>
                  <span className="text-ink">{formatINR(newSubtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">GST @ 18%</span>
                  <span className="text-ink">{formatINR(newGst)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted">TDS @ 1%</span>
                  <span className="text-red-600">- {formatINR(newTds)}</span>
                </div>
                <div className="flex justify-between text-base font-bold border-t border-gray-200 pt-1.5">
                  <span className="text-ink">Grand Total</span>
                  <span className="text-ink">{formatINR(newTotal)}</span>
                </div>
              </div>
            )}

            <div>
              <label className="text-xs font-medium text-muted block mb-1">Payment Terms</label>
              <select value={newForm.terms} onChange={e => setNewForm(f => ({ ...f, terms: e.target.value }))}
                className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink">
                <option>Within 15 days</option>
                <option>Within 30 days</option>
                <option>Milestone based</option>
              </select>
            </div>

            <div>
              <label className="text-xs font-medium text-muted block mb-1">Remarks</label>
              <textarea placeholder="Any additional notes..." value={newForm.remarks}
                onChange={e => setNewForm(f => ({ ...f, remarks: e.target.value }))}
                className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400" rows={2} />
            </div>

            <div className="flex gap-2">
              <button onClick={handleCreateInvoice} className="flex-1 py-3.5 rounded-2xl text-white text-sm font-medium" style={{ backgroundColor: TERRACOTTA }}>
                Create Invoice
              </button>
              <button onClick={() => setShowNew(false)} className="flex-1 py-3.5 rounded-2xl border border-gray-200 bg-white text-sm text-ink">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
