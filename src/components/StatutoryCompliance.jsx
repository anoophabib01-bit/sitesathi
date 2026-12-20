import { useState } from 'react'

const TERRACOTTA = '#C85A3E'
const GOV_BLUE = '#1E40AF'
const GOV_BLUE_LIGHT = '#DBEAFE'

const SITE_NAME = 'Prestige Ozone — Tower C'

const PF_DATA = {
  workers: 36,
  totalWages: 144000,
  epf: 17280,
  eps: 11955,
  admin: 720,
  total: 29955,
  dueDate: '15th Jan 2027',
}

const ESIC_DATA = {
  workers: 18,
  totalWages: 120000,
  employee: 900,
  employer: 3900,
  total: 4800,
  dueDate: '21st Jan 2027',
}

const BONUS_DATA = {
  minQualifyingSalary: 21000,
  bonusPct: 8.33,
  totalWorkers: 36,
  totalPayable: 142800,
  dueDate: '31st Mar 2027',
}

const PF_WORKERS = [
  { name: 'Ramesh K', uan: '100054321678', memberId: 'KL/12345/1000', monthly: 4800, status: 'Active' },
  { name: 'Suresh P', uan: '100054321679', memberId: 'KL/12345/1001', monthly: 4500, status: 'Active' },
  { name: 'Manoj V', uan: '100054321680', memberId: 'KL/12345/1002', monthly: 5200, status: 'Active' },
  { name: 'Rajesh N', uan: '100054321681', memberId: 'KL/12345/1003', monthly: 4000, status: 'Active' },
  { name: 'Vijay S', uan: '100054321682', memberId: 'KL/12345/1004', monthly: 4700, status: 'New joinee' },
]

const ESIC_WORKERS = [
  { name: 'Arun D', ipNumber: 'KL/11/123456/0', monthly: 480, status: 'Active' },
  { name: 'Kiran M', ipNumber: 'KL/11/123457/0', monthly: 450, status: 'Active' },
  { name: 'Prakash R', ipNumber: 'KL/11/123458/0', monthly: 520, status: 'Active' },
  { name: 'Sanjay T', ipNumber: 'KL/11/123459/0', monthly: 400, status: 'Active' },
]

const BONUS_WORKERS = [
  { name: 'Ramesh K', salary: 18000, bonus: 1499 },
  { name: 'Suresh P', salary: 16000, bonus: 1333 },
  { name: 'Manoj V', salary: 22000, bonus: 1833 },
  { name: 'Rajesh N', salary: 19500, bonus: 1624 },
  { name: 'Vijay S', salary: 21000, bonus: 1749 },
  { name: 'Arun D', salary: 17500, bonus: 1458 },
]

const CHALLAN_HISTORY = [
  { month: 'Nov 2026', type: 'PF', amount: 28900, dueDate: '15 Dec 2026', status: 'Paid' },
  { month: 'Nov 2026', type: 'ESIC', amount: 4600, dueDate: '21 Dec 2026', status: 'Paid' },
  { month: 'Nov 2026', type: 'Bonus', amount: 138000, dueDate: '31 Mar 2027', status: 'Pending' },
  { month: 'Oct 2026', type: 'PF', amount: 27500, dueDate: '15 Nov 2026', status: 'Paid' },
  { month: 'Oct 2026', type: 'ESIC', amount: 4400, dueDate: '21 Nov 2026', status: 'Paid' },
  { month: 'Oct 2026', type: 'Professional Tax', amount: 2000, dueDate: '30 Nov 2026', status: 'Pending' },
]

const PT_RATES = {
  'Karnataka': [
    { salary: 'Up to ₹10,000', rate: 'Nil' },
    { salary: '₹10,001 – ₹15,000', rate: '₹150/month' },
    { salary: 'Above ₹15,000', rate: '₹200/month' },
  ],
  'Maharashtra': [
    { salary: 'Up to ₹7,500', rate: 'Nil' },
    { salary: '₹7,501 – ₹10,000', rate: '₹175/month' },
    { salary: 'Above ₹10,000', rate: '₹200/month' },
  ],
  'Tamil Nadu': [
    { salary: 'Up to ₹3,500', rate: 'Nil' },
    { salary: '₹3,501 – ₹5,000', rate: '₹16.60/month' },
    { salary: '₹5,001 – ₹7,500', rate: '₹83/month' },
    { salary: 'Above ₹7,500', rate: '₹208/month' },
  ],
}

function CalcCell({ label, value, highlight }) {
  return (
    <div className="flex justify-between items-center py-1.5 border-b border-gray-50 last:border-0">
      <span className="text-xs text-muted">{label}</span>
      <span className={`text-xs font-medium ${highlight ? 'font-bold text-ink' : 'text-ink'}`}>{value}</span>
    </div>
  )
}

function StatusBadge({ status }) {
  const isPaid = status === 'Paid'
  const isPending = status === 'Pending'
  const bg = isPaid ? '#D1FAE5' : isPending ? '#FEE2E2' : '#FEF3C7'
  const color = isPaid ? GREEN : isPending ? RED : AMBER
  return (
    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ backgroundColor: bg, color }}>
      {isPaid ? '✓ ' : isPending ? '⚠ ' : ''}{status}
    </span>
  )
}

export default function StatutoryCompliance() {
  const [tab, setTab] = useState('pf')
  const [showPF, setShowPF] = useState(true)
  const [showESIC, setShowESIC] = useState(true)
  const [showBonus, setShowBonus] = useState(true)
  const [showPT, setShowPT] = useState(false)

  const pendingCount = CHALLAN_HISTORY.filter(c => c.status === 'Pending').length

  return (
    <div className="min-h-screen bg-cream pb-8">
      {/* Header */}
      <div className="bg-paper px-5 pt-10 pb-5 rounded-b-[2.5rem]">
        <h1 className="text-2xl font-bold text-ink">Statutory Compliance</h1>
        <p className="text-xs text-muted mt-1">{SITE_NAME} · Kerala State</p>
      </div>

      <div className="px-5 pt-5 space-y-5">
        {/* Alert banner */}
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-start gap-3">
          <span className="text-xl">⚠️</span>
          <div>
            <p className="text-sm font-bold text-amber-800">{pendingCount} actions pending this month</p>
            <p className="text-xs text-amber-600 mt-0.5">PF due 15th Jan · ESIC due 21st Jan · Bonus by 31st Mar</p>
          </div>
        </div>

        {/* ── PF Section ─────────────────────────────── */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button onClick={() => setShowPF(!showPF)}
            className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-blue-100/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ backgroundColor: GOV_BLUE }}>PF</div>
              <div className="text-left">
                <p className="text-sm font-bold text-ink">Provident Fund</p>
                <p className="text-xs text-muted">EPF + EPS + Admin charges</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-ink">₹{PF_DATA.total.toLocaleString()}</span>
              <span className="text-xs text-muted">{showPF ? '▲' : '▼'}</span>
            </div>
          </button>

          {showPF && (
            <div className="p-5 space-y-5">
              {/* PF Calculation */}
              <div>
                <p className="text-sm font-bold text-ink mb-2">December 2026 — PF Calculation</p>
                <div className="rounded-xl p-4" style={{ backgroundColor: GOV_BLUE_LIGHT }}>
                  <CalcCell label="No. of Workers" value={PF_DATA.workers} />
                  <CalcCell label="Total Wages" value={`₹${PF_DATA.totalWages.toLocaleString()}`} />
                  <CalcCell label="EPF @ 12%" value={`₹${PF_DATA.epf.toLocaleString()}`} />
                  <CalcCell label="EPS @ 8.33%" value={`₹${PF_DATA.eps.toLocaleString()}`} />
                  <CalcCell label="Admin Charges @ 0.50%" value={`₹${PF_DATA.admin.toLocaleString()}`} />
                  <div className="flex justify-between items-center pt-2 mt-2 border-t border-blue-200">
                    <span className="text-sm font-bold text-ink">Total Deposit</span>
                    <span className="text-sm font-bold" style={{ color: GOV_BLUE }}>₹{PF_DATA.total.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3 bg-amber-50 rounded-xl px-3 py-2">
                  <span>📅</span>
                  <p className="text-xs text-amber-700">Due date: <strong>{PF_DATA.dueDate}</strong></p>
                </div>
                <button
                  className="w-full mt-3 py-3 rounded-2xl text-white text-sm font-semibold active:scale-[0.98] transition-transform"
                  style={{ backgroundColor: GOV_BLUE }}
                >
                  Generate PF Challan
                </button>
              </div>

              {/* PF UAN Table */}
              <div>
                <p className="text-sm font-bold text-ink mb-2">PF UAN Register</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b-2 border-gray-100">
                        <th className="text-left py-2 text-muted font-medium">Name</th>
                        <th className="text-left py-2 text-muted font-medium">UAN</th>
                        <th className="text-left py-2 text-muted font-medium">Member ID</th>
                        <th className="text-right py-2 text-muted font-medium">Monthly</th>
                        <th className="text-right py-2 text-muted font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {PF_WORKERS.map((w, i) => (
                        <tr key={i} className="border-b border-gray-50 last:border-0">
                          <td className="py-2.5 text-ink font-medium">{w.name}</td>
                          <td className="py-2.5 text-muted">{w.uan}</td>
                          <td className="py-2.5 text-muted">{w.memberId}</td>
                          <td className="py-2.5 text-ink text-right">₹{w.monthly.toLocaleString()}</td>
                          <td className="py-2.5 text-right">
                            <StatusBadge status={w.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── ESIC Section ────────────────────────────── */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button onClick={() => setShowESIC(!showESIC)}
            className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-teal-50 to-teal-100/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ backgroundColor: '#0D9488' }}>ESI</div>
              <div className="text-left">
                <p className="text-sm font-bold text-ink">Employee State Insurance</p>
                <p className="text-xs text-muted">Employee @ 0.75% · Employer @ 3.25%</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-ink">₹{ESIC_DATA.total.toLocaleString()}</span>
              <span className="text-xs text-muted">{showESIC ? '▲' : '▼'}</span>
            </div>
          </button>

          {showESIC && (
            <div className="p-5 space-y-5">
              <div>
                <p className="text-sm font-bold text-ink mb-2">December 2026 — ESIC Calculation</p>
                <div className="rounded-xl p-4 bg-teal-50">
                  <CalcCell label="No. of Insured Workers" value={ESIC_DATA.workers} />
                  <CalcCell label="Total Wages" value={`₹${ESIC_DATA.totalWages.toLocaleString()}`} />
                  <CalcCell label="Employee Share @ 0.75%" value={`₹${ESIC_DATA.employee.toLocaleString()}`} />
                  <CalcCell label="Employer Share @ 3.25%" value={`₹${ESIC_DATA.employer.toLocaleString()}`} />
                  <div className="flex justify-between items-center pt-2 mt-2 border-t border-teal-200">
                    <span className="text-sm font-bold text-ink">Total ESIC</span>
                    <span className="text-sm font-bold text-teal-700">₹{ESIC_DATA.total.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3 bg-amber-50 rounded-xl px-3 py-2">
                  <span>📅</span>
                  <p className="text-xs text-amber-700">Due date: <strong>{ESIC_DATA.dueDate}</strong></p>
                </div>
                <button
                  className="w-full mt-3 py-3 rounded-2xl text-white text-sm font-semibold active:scale-[0.98] transition-transform"
                  style={{ backgroundColor: '#0D9488' }}
                >
                  Generate ESIC Challan
                </button>
              </div>

              <div>
                <p className="text-sm font-bold text-ink mb-2">IP Number Register</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b-2 border-gray-100">
                        <th className="text-left py-2 text-muted font-medium">Name</th>
                        <th className="text-left py-2 text-muted font-medium">IP Number</th>
                        <th className="text-right py-2 text-muted font-medium">Monthly</th>
                        <th className="text-right py-2 text-muted font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ESIC_WORKERS.map((w, i) => (
                        <tr key={i} className="border-b border-gray-50 last:border-0">
                          <td className="py-2.5 text-ink font-medium">{w.name}</td>
                          <td className="py-2.5 text-muted">{w.ipNumber}</td>
                          <td className="py-2.5 text-ink text-right">₹{w.monthly}</td>
                          <td className="py-2.5 text-right">
                            <StatusBadge status={w.status} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Bonus Section ──────────────────────────── */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button onClick={() => setShowBonus(!showBonus)}
            className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-purple-50 to-purple-100/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ backgroundColor: '#7C3AED' }}>🎁</div>
              <div className="text-left">
                <p className="text-sm font-bold text-ink">Payment of Bonus</p>
                <p className="text-xs text-muted">Annual bonus — Payment of Bonus Act</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-ink">₹{(BONUS_DATA.totalPayable / 1e5).toFixed(2)}L</span>
              <span className="text-xs text-muted">{showBonus ? '▲' : '▼'}</span>
            </div>
          </button>

          {showBonus && (
            <div className="p-5 space-y-5">
              <div>
                <p className="text-sm font-bold text-ink mb-2">FY 2026-27 — Bonus Calculator</p>
                <div className="rounded-xl p-4 bg-purple-50">
                  <CalcCell label="Min Qualifying Salary" value={`₹${BONUS_DATA.minQualifyingSalary.toLocaleString()}`} />
                  <CalcCell label="Bonus Rate" value={`${BONUS_DATA.bonusPct}% (min 8.33%)`} />
                  <CalcCell label="Total Workers" value={BONUS_DATA.totalWorkers} />
                  <div className="flex justify-between items-center pt-2 mt-2 border-t border-purple-200">
                    <span className="text-sm font-bold text-ink">Total Bonus Payable</span>
                    <span className="text-sm font-bold text-purple-700">₹{BONUS_DATA.totalPayable.toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 mt-3 bg-amber-50 rounded-xl px-3 py-2">
                  <span>📅</span>
                  <p className="text-xs text-amber-700">Due by: <strong>{BONUS_DATA.dueDate}</strong></p>
                </div>
              </div>

              <div>
                <p className="text-sm font-bold text-ink mb-2">Per-Worker Bonus</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="border-b-2 border-gray-100">
                        <th className="text-left py-2 text-muted font-medium">Name</th>
                        <th className="text-right py-2 text-muted font-medium">Salary</th>
                        <th className="text-right py-2 text-muted font-medium">Bonus</th>
                      </tr>
                    </thead>
                    <tbody>
                      {BONUS_WORKERS.map((w, i) => (
                        <tr key={i} className="border-b border-gray-50 last:border-0">
                          <td className="py-2 text-ink font-medium">{w.name}</td>
                          <td className="py-2 text-muted text-right">₹{w.salary.toLocaleString()}</td>
                          <td className="py-2 text-right font-medium" style={{ color: '#7C3AED' }}>
                            ₹{w.bonus.toLocaleString()}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* ── Professional Tax ───────────────────────── */}
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <button onClick={() => setShowPT(!showPT)}
            className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-gray-100/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ backgroundColor: '#4B5563' }}>PT</div>
              <div className="text-left">
                <p className="text-sm font-bold text-ink">Professional Tax</p>
                <p className="text-xs text-muted">State-wise monthly deduction</p>
              </div>
            </div>
            <span className="text-xs text-muted">{showPT ? '▲' : '▼'}</span>
          </button>

          {showPT && (
            <div className="p-5 space-y-4">
              {Object.entries(PT_RATES).map(([state, rates]) => (
                <div key={state}>
                  <p className="text-sm font-bold text-ink mb-2">{state}</p>
                  <div className="rounded-xl overflow-hidden border border-gray-100">
                    <table className="w-full text-xs">
                      <thead>
                        <tr className="bg-gray-50">
                          <th className="text-left py-2 px-3 text-muted font-medium">Salary Range</th>
                          <th className="text-right py-2 px-3 text-muted font-medium">PT Rate</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rates.map((r, i) => (
                          <tr key={i} className="border-t border-gray-50">
                            <td className="py-2 px-3 text-ink">{r.salary}</td>
                            <td className="py-2 px-3 text-ink text-right font-medium">{r.rate}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Statutory Register ────────────────────── */}
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-bold text-ink">📋 Statutory Register</h2>
            <button className="text-xs font-medium px-3 py-1.5 rounded-full border border-gray-200 text-ink hover:bg-cream transition-colors">
              📄 Export PDF
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b-2 border-gray-100">
                  <th className="text-left py-2 text-muted font-medium">Month</th>
                  <th className="text-left py-2 text-muted font-medium">Type</th>
                  <th className="text-right py-2 text-muted font-medium">Amount</th>
                  <th className="text-left py-2 text-muted font-medium">Due Date</th>
                  <th className="text-center py-2 text-muted font-medium">Status</th>
                </tr>
              </thead>
              <tbody>
                {CHALLAN_HISTORY.map((c, i) => (
                  <tr key={i} className="border-b border-gray-50 last:border-0">
                    <td className="py-2.5 text-ink">{c.month}</td>
                    <td className="py-2.5">
                      <span className="inline-flex items-center gap-1">
                        <span className={`w-2 h-2 rounded-full ${
                          c.type === 'PF' ? 'bg-blue-500' :
                          c.type === 'ESIC' ? 'bg-teal-500' :
                          c.type === 'Bonus' ? 'bg-purple-500' : 'bg-gray-400'
                        }`} />
                        {c.type}
                      </span>
                    </td>
                    <td className="py-2.5 text-ink text-right font-medium">₹{c.amount.toLocaleString()}</td>
                    <td className="py-2.5 text-muted">{c.dueDate}</td>
                    <td className="py-2.5 text-center">
                      <StatusBadge status={c.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
