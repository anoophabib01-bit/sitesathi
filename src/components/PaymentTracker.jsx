import { useState, useMemo } from 'react'

const TERRACOTTA = '#C85A3E'
const WHATSAPP_GREEN = '#25D366'

const PROJECT_NAME = 'Krishna House — 30\u00d740'
const CONTRACT_VALUE = 1300000

const INITIAL_MILESTONES = [
  { id: 1, name: 'Foundation complete', pct: 10, amount: 130000, dueDate: '2027-01-15', status: 'pending', boqPct: 55, description: 'Foundation PCC, footing, and column complete' },
  { id: 2, name: 'Roof slab complete', pct: 30, amount: 390000, dueDate: '2027-03-01', status: 'pending', boqPct: 0, description: 'All floor slabs poured and cured' },
  { id: 3, name: 'Brickwork complete', pct: 20, amount: 260000, dueDate: '2027-04-15', status: 'pending', boqPct: 0, description: 'All brick walls completed and plastered' },
  { id: 4, name: 'Plaster complete', pct: 15, amount: 195000, dueDate: '2027-05-30', status: 'pending', boqPct: 0, description: 'Internal and external plaster complete' },
  { id: 5, name: 'Flooring complete', pct: 10, amount: 130000, dueDate: '2027-07-01', status: 'pending', boqPct: 0, description: 'All flooring tiles/vitrified fitted' },
  { id: 6, name: 'Painting complete', pct: 10, amount: 130000, dueDate: '2027-08-15', status: 'pending', boqPct: 0, description: 'Internal painting and final coat' },
  { id: 7, name: 'Handover', pct: 5, amount: 65000, dueDate: '2027-09-01', status: 'pending', boqPct: 0, description: 'Final handover to owner' },
]

const INITIAL_CONTRACTORS = [
  { id: 1, name: 'Ramesh Contractor', description: 'RCC & civil works', amount: 268863, tds: 2689, netPayable: 266174, status: 'pending' },
]

const PAYMENT_MODES = ['Cash', 'UPI', 'NEFT', 'Cheque']

const MILESTONE_BORDER = {
  pending: 'border-l-amber-400 bg-amber-50',
  approved: 'border-l-blue-400 bg-blue-50',
  paid: 'border-l-green-400 bg-green-50',
  overdue: 'border-l-red-400 bg-red-50',
}

const STATUS_BADGE = {
  pending: { bg: 'bg-amber-100 text-amber-700', label: 'Pending' },
  approved: { bg: 'bg-blue-100 text-blue-700', label: 'Approved' },
  paid: { bg: 'bg-green-100 text-green-700', label: 'Paid' },
  overdue: { bg: 'bg-red-100 text-red-700', label: 'Overdue' },
}

function ProgressRing({ pct, size = 56 }) {
  const stroke = 5
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (Math.min(100, pct) / 100) * circumference
  const color = pct >= 80 ? '#22C55E' : pct >= 40 ? '#F59E0B' : '#EF4444'
  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="transform -rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="#E5E7EB" strokeWidth={stroke} />
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={color} strokeWidth={stroke}
          strokeDasharray={circumference} strokeDashoffset={offset} strokeLinecap="round" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-[10px] font-bold text-ink">{pct}%</span>
      </div>
    </div>
  )
}

function fmt(n) {
  if (n == null || isNaN(n)) return '₹0'
  return '₹' + n.toLocaleString('en-IN')
}

export default function PaymentTracker({ siteName = PROJECT_NAME }) {
  const [milestones, setMilestones] = useState(INITIAL_MILESTONES)
  const [contractors, setContractors] = useState(INITIAL_CONTRACTORS)
  const [payments, setPayments] = useState([])
  const [showPayMilestone, setShowPayMilestone] = useState(null)
  const [payForm, setPayForm] = useState({ mode: 'UPI', utr: '', paidDate: '', photo: false })
  const [showContractorForm, setShowContractorForm] = useState(false)
  const [contractorForm, setContractorForm] = useState({ name: '', description: '', amount: '', tds: '2' })
  const [showApproveConfirm, setShowApproveConfirm] = useState(null)
  const [showWhatsAppReminder, setShowWhatsAppReminder] = useState(null)

  // ── Derived ─────────────────────────────────────────────
  const totalContractValue = CONTRACT_VALUE
  const totalPaid = payments.reduce((s, p) => s + p.amount, 0)
  const outstanding = totalContractValue - totalPaid
  const paidPct = totalContractValue > 0 ? Math.round((totalPaid / totalContractValue) * 100) : 0

  const nextDue = useMemo(() => {
    const pending = milestones
      .filter(m => m.status === 'pending' || m.status === 'approved')
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
    return pending[0] || null
  }, [milestones])

  const daysUntilDue = (dateStr) => {
    const diff = new Date(dateStr) - new Date()
    return Math.ceil(diff / (1000 * 60 * 60 * 24))
  }

  const getMilestoneStatus = (m) => {
    if (m.status === 'paid') return 'paid'
    if (m.status === 'approved') return 'approved'
    if (m.status === 'pending') {
      const days = daysUntilDue(m.dueDate)
      if (days < 0) return 'overdue'
    }
    return 'pending'
  }

  const formatDate = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })

  // ── Handlers (defined outside JSX to avoid parsing issues) ──
  const approvePayment = (milestoneId) => {
    setMilestones(prev => prev.map(m => m.id === milestoneId ? { ...m, status: 'approved' } : m))
    setShowApproveConfirm(null)
  }

  const markAsPaid = (milestoneId) => {
    const milestone = milestones.find(m => m.id === milestoneId)
    if (!milestone) return
    setPayments(prev => [...prev, {
      id: Date.now(),
      date: payForm.paidDate || new Date().toISOString().split('T')[0],
      milestone: milestone.name,
      amount: milestone.amount,
      mode: payForm.mode,
      utr: payForm.utr,
      status: 'Paid',
    }])
    setMilestones(prev => prev.map(m => m.id === milestoneId ? { ...m, status: 'paid' } : m))
    setShowPayMilestone(null)
    setPayForm({ mode: 'UPI', utr: '', paidDate: '', photo: false })
  }

  const addContractor = () => {
    if (!contractorForm.name || !contractorForm.amount) return
    const tdsPct = parseFloat(contractorForm.tds || 2)
    const tdsVal = Math.round((tdsPct / 100) * parseFloat(contractorForm.amount))
    const net = parseFloat(contractorForm.amount) - tdsVal
    setContractors(prev => [...prev, {
      id: Date.now(),
      name: contractorForm.name,
      description: contractorForm.description,
      amount: parseFloat(contractorForm.amount),
      tds: tdsVal,
      netPayable: net,
      status: 'pending',
    }])
    setContractorForm({ name: '', description: '', amount: '', tds: '2' })
    setShowContractorForm(false)
  }

  const sendWhatsAppReminder = (m) => {
    const days = daysUntilDue(m.dueDate)
    let msg = ''
    if (days < 0) {
      msg = `Payment overdue!\n\nMilestone: ${m.name}\nAmount: ${fmt(m.amount)}\nDue date: ${formatDate(m.dueDate)}\n\nPlease make the payment immediately.`
    } else {
      msg = `${m.name} payment of ${fmt(m.amount)} is due on ${formatDate(m.dueDate)} (${days} days).\n\nProgress: ${m.boqPct}% complete.\n\nPlease approve and process the payment.`
    }
    setShowWhatsAppReminder({ ...m, message: msg })
  }

  const handlePhotoUpload = (itemId) => {
    const input = document.createElement('input')
    input.type = 'file'
    input.accept = 'image/*'
    input.onchange = (e) => {
      if (e.target.files?.[0]) {
        alert('Photo attached.')
      }
    }
    input.click()
  }

  // ── Render ──────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-cream pb-8">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: TERRACOTTA }}>
            <span className="text-white text-lg">₹</span>
          </div>
          <div>
            <h2 className="text-lg font-bold text-ink">Payment Tracker</h2>
            <p className="text-xs text-muted">{siteName}</p>
          </div>
        </div>
      </div>

      <div className="px-5 pt-5 space-y-4">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <p className="text-xs text-muted mb-1">Total Contract</p>
            <p className="text-lg font-bold text-ink">{fmt(totalContractValue)}</p>
            <p className="text-[10px] text-muted mt-0.5">{paidPct}% paid</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <p className="text-xs text-muted mb-1">Total Paid</p>
            <p className="text-lg font-bold text-green-700">{fmt(totalPaid)}</p>
            <p className="text-[10px] text-muted mt-0.5">{payments.length} transactions</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <p className="text-xs text-muted mb-1">Outstanding</p>
            <p className="text-lg font-bold text-amber-700">{fmt(outstanding)}</p>
            <p className="text-[10px] text-muted mt-0.5">{milestones.filter(m => m.status !== 'paid').length} pending</p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <p className="text-xs text-muted mb-1">Next Due</p>
            {nextDue ? (
              <>
                <p className="text-lg font-bold text-ink">{fmt(nextDue.amount)}</p>
                <p className="text-[10px] text-muted mt-0.5">{formatDate(nextDue.dueDate)}</p>
                <p className="text-[10px] font-medium mt-0.5" style={{ color: daysUntilDue(nextDue.dueDate) < 0 ? '#EF4444' : '#D97706' }}>
                  {daysUntilDue(nextDue.dueDate) < 0 ? `${Math.abs(daysUntilDue(nextDue.dueDate))} days overdue` : `${daysUntilDue(nextDue.dueDate)} days left`}
                </p>
              </>
            ) : (
              <p className="text-sm text-muted mt-3">All payments done</p>
            )}
          </div>
        </div>

        {/* Payment Milestones Timeline */}
        <div>
          <div className="flex items-center justify-between mb-3 px-1">
            <p className="text-xs font-semibold text-ink">Payment Milestones</p>
            <p className="text-[10px] text-muted">{milestones.filter(m => m.status === 'paid').length}/{milestones.length} completed</p>
          </div>
          <div className="space-y-3">
            {milestones.map(m => {
              const status = getMilestoneStatus(m)
              const days = daysUntilDue(m.dueDate)
              const isPaid = m.status === 'paid'
              return (
                <div key={m.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                  <div className={`border-l-4 ${MILESTONE_BORDER[status] || MILESTONE_BORDER.pending} p-4`}>
                    <div className="flex items-start gap-3">
                      <div className="pt-0.5">
                        <ProgressRing pct={m.boqPct} size={52} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                          <h4 className="text-sm font-semibold text-ink">{m.name}</h4>
                          <span className={`text-[10px] px-2 py-0.5 rounded-full font-semibold ${STATUS_BADGE[status].bg}`}>
                            {STATUS_BADGE[status].label}
                          </span>
                        </div>
                        <p className="text-[10px] text-muted mb-1">{m.description}</p>
                        <div className="flex items-center gap-3 text-xs">
                          <span className="font-bold text-ink">{fmt(m.amount)}</span>
                          <span className="text-muted">({m.pct}% of contract)</span>
                        </div>
                        <div className="flex items-center gap-3 mt-1.5">
                          <span className="text-[10px] text-muted">
                            Due: {formatDate(m.dueDate)}
                            {status === 'overdue' && <span className="text-red-600 font-medium ml-1">({Math.abs(days)}d overdue)</span>}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Actions */}
                    {!isPaid && (
                      <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-gray-100">
                        {m.status === 'pending' && (
                          <>
                            <button
                              onClick={() => sendWhatsAppReminder(m)}
                              className="text-[10px] px-3 py-1.5 rounded-lg font-medium transition-colors"
                              style={{ backgroundColor: '#E8FDF1', color: WHATSAPP_GREEN }}
                            >
                              WhatsApp Reminder
                            </button>
                            <button
                              onClick={() => setShowApproveConfirm(m.id)}
                              className="text-[10px] px-3 py-1.5 rounded-lg bg-blue-100 text-blue-700 font-medium hover:bg-blue-200 transition-colors"
                            >
                              Approve Payment
                            </button>
                          </>
                        )}
                        {m.status === 'approved' && (
                          <button
                            onClick={() => setShowPayMilestone(m.id)}
                            className="text-[10px] px-3 py-1.5 rounded-lg bg-green-100 text-green-700 font-medium hover:bg-green-200 transition-colors"
                          >
                            Mark Paid
                          </button>
                        )}
                      </div>
                    )}
                    {isPaid && (
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <span className="text-[10px] text-green-600 font-medium">Payment completed</span>
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Payment History */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h3 className="text-sm font-bold text-ink mb-3">Payment History</h3>
          {payments.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-3xl mb-2">📋</p>
              <p className="text-xs text-muted">No payments recorded yet.</p>
            </div>
          ) : (
            <div className="space-y-2">
              {payments.map(p => (
                <div key={p.id} className="flex items-center justify-between py-2.5 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="text-sm font-medium text-ink">{p.milestone}</p>
                    <p className="text-[10px] text-muted">{formatDate(p.date)} · {p.mode} · {p.utr ? 'UTR: ' + p.utr : 'No UTR'}</p>
                  </div>
                  <p className="text-sm font-bold text-green-700">{fmt(p.amount)}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Contractor Payments */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-ink">Contractor Payments</h3>
            <button
              onClick={() => setShowContractorForm(true)}
              className="text-[10px] px-3 py-1.5 rounded-lg font-medium text-white hover:bg-opacity-90 transition-colors"
              style={{ backgroundColor: TERRACOTTA }}
            >
              + Add Contractor
            </button>
          </div>
          <div className="space-y-2.5">
            {contractors.map(c => (
              <div key={c.id} className="rounded-xl border border-gray-100 p-3.5 bg-paper">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-sm font-semibold text-ink">{c.name}</p>
                    <p className="text-[10px] text-muted">{c.description}</p>
                  </div>
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${c.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {c.status}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2 text-xs">
                  <div>
                    <p className="text-[10px] text-muted">Gross</p>
                    <p className="text-ink font-medium">{fmt(c.amount)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted">TDS ({Math.round((c.tds / c.amount) * 100)}%)</p>
                    <p className="text-red-600 font-medium">-{fmt(c.tds)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] text-muted">Net Payable</p>
                    <p className="text-green-700 font-bold">{fmt(c.netPayable)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Budget vs Actual */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h3 className="text-sm font-bold text-ink mb-3">Budget vs Actual</h3>
          <div className="space-y-3">
            {milestones.map(m => {
              const paidAmt = payments
                .filter(p => p.milestone === m.name)
                .reduce((s, p) => s + p.amount, 0)
              const isOver = paidAmt > m.amount
              return (
                <div key={m.id}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-ink font-medium">{m.name}</span>
                    <div className="flex items-center gap-2 text-[10px]">
                      <span className="text-muted">Budget: {fmt(m.amount)}</span>
                      <span className={isOver ? 'text-red-600 font-medium' : 'text-ink font-medium'}>Paid: {fmt(paidAmt)}</span>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${isOver ? 'bg-red-500' : 'bg-green-500'}`}
                      style={{ width: `${Math.min(100, (paidAmt / m.amount) * 100)}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
          <div className="mt-4 pt-3 border-t border-gray-100 grid grid-cols-2 gap-3">
            <div>
              <p className="text-[10px] text-muted">Total Budget</p>
              <p className="text-sm font-bold text-ink">{fmt(totalContractValue)}</p>
            </div>
            <div>
              <p className="text-[10px] text-muted">Total Paid</p>
              <p className="text-sm font-bold text-green-700">{fmt(totalPaid)}</p>
            </div>
          </div>
        </div>

        {/* Approval Workflow */}
        <div className="bg-white rounded-2xl shadow-sm p-5">
          <h3 className="text-sm font-bold text-ink mb-3">Approval Workflow</h3>
          <div className="space-y-3">
            {[
              { step: 1, label: 'Supervisor marks milestone complete', active: true },
              { step: 2, label: 'Owner reviews and approves', active: true },
              { step: 3, label: 'Invoice generated automatically', active: false },
              { step: 4, label: 'Payment recorded with UTR', active: false },
            ].map(s => (
              <div key={s.step} className="flex items-center gap-3">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${s.active ? 'text-white' : 'bg-gray-100 text-gray-400'}`}
                  style={s.active ? { backgroundColor: TERRACOTTA } : {}}>
                  {s.step}
                </div>
                <p className={`text-xs ${s.active ? 'text-ink font-medium' : 'text-muted'}`}>
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* WhatsApp Reminder Modal */}
      {showWhatsAppReminder && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={() => setShowWhatsAppReminder(null)}>
          <div className="bg-white rounded-2xl shadow-xl p-5 w-full max-w-sm" onClick={e => e.stopPropagation()}>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: WHATSAPP_GREEN }}>
                <span className="text-white text-sm">💬</span>
              </div>
              <h3 className="text-sm font-bold text-ink">WhatsApp Reminder</h3>
            </div>
            <div className="rounded-xl p-3 mb-4" style={{ backgroundColor: '#E5E5E5' }}>
              <p className="text-xs text-ink whitespace-pre-line font-mono">{showWhatsAppReminder.message}</p>
            </div>
            <p className="text-[10px] text-muted mb-3">This message will be sent to the owner via WhatsApp.</p>
            <div className="flex gap-2">
              <button onClick={() => setShowWhatsAppReminder(null)} className="flex-1 py-2.5 rounded-xl text-sm border border-gray-200 text-muted hover:text-ink transition-colors">Cancel</button>
              <a href={`https://wa.me/?text=${encodeURIComponent(showWhatsAppReminder.message)}`} target="_blank" rel="noopener noreferrer"
                className="flex-1 py-2.5 rounded-xl text-sm text-white font-medium text-center hover:opacity-90 transition-opacity"
                style={{ backgroundColor: WHATSAPP_GREEN }}>
                Send via WhatsApp
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Approve Confirmation Modal */}
      {showApproveConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={() => setShowApproveConfirm(null)}>
          <div className="bg-white rounded-2xl shadow-xl p-5 w-full max-w-sm" onClick={e => e.stopPropagation()}>
            <h3 className="text-sm font-bold text-ink mb-2">Approve Payment?</h3>
            <p className="text-xs text-muted mb-4">
              You are about to approve <strong>{milestones.find(m => m.id === showApproveConfirm)?.name}</strong> payment of <strong>{fmt(milestones.find(m => m.id === showApproveConfirm)?.amount)}</strong>.
              This will generate an invoice for the contractor.
            </p>
            <div className="flex gap-2">
              <button onClick={() => setShowApproveConfirm(null)} className="flex-1 py-2.5 rounded-xl text-sm border border-gray-200 text-muted hover:text-ink transition-colors">Cancel</button>
              <button
                onClick={() => approvePayment(showApproveConfirm)}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white hover:opacity-90 transition-opacity"
                style={{ backgroundColor: TERRACOTTA }}>
                Approve
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mark Paid Modal */}
      {showPayMilestone && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={() => setShowPayMilestone(null)}>
          <div className="bg-white rounded-2xl shadow-xl p-5 w-full max-w-sm" onClick={e => e.stopPropagation()}>
            <h3 className="text-sm font-bold text-ink mb-4">Record Payment</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] text-muted mb-1 font-medium">Payment Mode</label>
                <select value={payForm.mode} onChange={e => setPayForm({ ...payForm, mode: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/30">
                  {PAYMENT_MODES.map(m => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-[10px] text-muted mb-1 font-medium">UTR / Transaction No.</label>
                <input type="text" value={payForm.utr} onChange={e => setPayForm({ ...payForm, utr: e.target.value })} placeholder="Enter UTR number" className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30" />
              </div>
              <div>
                <label className="block text-[10px] text-muted mb-1 font-medium">Payment Date</label>
                <input type="date" value={payForm.paidDate} onChange={e => setPayForm({ ...payForm, paidDate: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink focus:outline-none focus:ring-2 focus:ring-terracotta/30" />
              </div>
              <button
                onClick={() => handlePhotoUpload(showPayMilestone)}
                className="w-full text-xs py-2.5 rounded-xl border border-dashed border-gray-300 text-muted hover:text-ink hover:border-terracotta transition-colors"
              >
                Attach Payment Proof (screenshot / receipt)
              </button>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => setShowPayMilestone(null)} className="flex-1 py-2.5 rounded-xl text-sm border border-gray-200 text-muted hover:text-ink transition-colors">Cancel</button>
              <button
                onClick={() => markAsPaid(showPayMilestone)}
                disabled={!payForm.utr.trim()}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white hover:opacity-90 transition-opacity disabled:opacity-50"
                style={{ backgroundColor: '#22C55E' }}>
                Confirm Payment
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Contractor Modal */}
      {showContractorForm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={() => setShowContractorForm(false)}>
          <div className="bg-white rounded-2xl shadow-xl p-5 w-full max-w-sm" onClick={e => e.stopPropagation()}>
            <h3 className="text-sm font-bold text-ink mb-4">Add Contractor Bill</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] text-muted mb-1 font-medium">Contractor Name</label>
                <input type="text" value={contractorForm.name} onChange={e => setContractorForm({ ...contractorForm, name: e.target.value })} placeholder="e.g. Ramesh Contractor" className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30" />
              </div>
              <div>
                <label className="block text-[10px] text-muted mb-1 font-medium">Work Description</label>
                <input type="text" value={contractorForm.description} onChange={e => setContractorForm({ ...contractorForm, description: e.target.value })} placeholder="e.g. RCC works" className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-muted mb-1 font-medium">Amount (₹)</label>
                  <input type="number" value={contractorForm.amount} onChange={e => setContractorForm({ ...contractorForm, amount: e.target.value })} placeholder="0" className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30" />
                </div>
                <div>
                  <label className="block text-[10px] text-muted mb-1 font-medium">TDS (%)</label>
                  <input type="number" value={contractorForm.tds} onChange={e => setContractorForm({ ...contractorForm, tds: e.target.value })} placeholder="2" className="w-full px-3 py-2 rounded-xl border border-gray-200 bg-paper text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta/30" />
                </div>
              </div>
            </div>
            <div className="flex gap-2 mt-4">
              <button onClick={() => setShowContractorForm(false)} className="flex-1 py-2.5 rounded-xl text-sm border border-gray-200 text-muted hover:text-ink transition-colors">Cancel</button>
              <button
                onClick={addContractor}
                disabled={!contractorForm.name || !contractorForm.amount}
                className="flex-1 py-2.5 rounded-xl text-sm font-medium text-white hover:opacity-90 transition-opacity disabled:opacity-50"
                style={{ backgroundColor: TERRACOTTA }}>
                Add
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
