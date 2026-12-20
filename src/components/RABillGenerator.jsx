import { useState, useMemo } from 'react'
import { jsPDF } from 'jspdf'

const TERRACOTTA = '#C85A3E'
const WHATSAPP_GREEN = '#25D366'
const GREEN = '#10B981'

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

const CAT_MAP = Object.fromEntries(CATEGORIES.map(c => [c.id, c]))

const PERIODS = [
  { key: 'this_week', label: 'This week' },
  { key: 'last_week', label: 'Last week' },
  { key: 'this_month', label: 'This month' },
  { key: 'custom', label: 'Custom' },
]

const CONTRACTORS = ['Ramesh (Civil)', 'Rajesh Steel', 'Sri Lakshmi Concrete', 'Kumar Masonry', 'Arjun Electricals', 'Sri Lakshmi Plumbing', 'Waterproof Pro']

const SAMPLE_ENTRIES = [
  { id: 1, date: '2025-12-15', contractor: 'Ramesh (Civil)', description: '5th floor slab shuttering', category: 'shuttering', item: 'Slab shuttering', location: 'Tower B, 5th Floor', qty: 1200, unit: 'sq.ft', rate: 45 },
  { id: 2, date: '2025-12-15', contractor: 'Ramesh (Civil)', description: '5th floor beam shuttering', category: 'shuttering', item: 'Beam shuttering', location: 'Tower B, 5th Floor', qty: 450, unit: 'sq.ft', rate: 48 },
  { id: 3, date: '2025-12-15', contractor: 'Ramesh (Civil)', description: '5th floor column shuttering', category: 'shuttering', item: 'Column shuttering', location: 'Tower B, 5th Floor', qty: 85, unit: 'each', rate: 2200 },
  { id: 4, date: '2025-12-14', contractor: 'Rajesh Steel', description: '5th floor main bars', category: 'reinforcement', item: 'Main bars', location: 'Tower B, 5th Floor', qty: 3.2, unit: 'tonnes', rate: 5500 },
  { id: 5, date: '2025-12-14', contractor: 'Rajesh Steel', description: '5th floor distribution bars', category: 'reinforcement', item: 'Distribution bars', location: 'Tower B, 5th Floor', qty: 1.5, unit: 'tonnes', rate: 5400 },
  { id: 6, date: '2025-12-14', contractor: 'Rajesh Steel', description: '5th floor stirrups', category: 'reinforcement', item: 'Stirrups', location: 'Tower B, 5th Floor', qty: 820, unit: 'kg', rate: 72 },
  { id: 7, date: '2025-12-14', contractor: 'Sri Lakshmi Concrete', description: 'RCC concreting 5th floor slab', category: 'concreting', item: 'RCC slab', location: 'Tower B, 5th Floor', qty: 12, unit: 'cum', rate: 8500 },
  { id: 8, date: '2025-12-13', contractor: 'Kumar Masonry', description: 'Ground floor brickwork', category: 'masonry', item: 'Brickwork', location: 'Tower A, Ground Floor', qty: 450, unit: 'sq.ft', rate: 18 },
  { id: 9, date: '2025-12-13', contractor: 'Kumar Masonry', description: '3rd floor internal plaster', category: 'plastering', item: 'Internal plaster', location: 'Tower A, 3rd Floor', qty: 800, unit: 'sq.ft', rate: 22 },
  { id: 10, date: '2025-12-12', contractor: 'Arjun Electricals', description: '4th floor conduit laying', category: 'electrical', item: 'Conduit laying', location: 'Tower B, 4th Floor', qty: 450, unit: 'running ft', rate: 35 },
  { id: 11, date: '2025-12-12', contractor: 'Sri Lakshmi Plumbing', description: '3rd floor water supply pipes', category: 'plumbing', item: 'Pipe laying', location: 'Tower B, 3rd Floor', qty: 120, unit: 'running ft', rate: 150 },
  { id: 12, date: '2025-12-11', contractor: 'Kumar Masonry', description: '3rd floor vitrified tile flooring', category: 'flooring', item: 'Vitrified tile', location: 'Tower A, 3rd Floor', qty: 600, unit: 'sq.ft', rate: 85 },
  { id: 13, date: '2025-12-11', contractor: 'Kumar Masonry', description: 'Ground floor primer coat', category: 'painting', item: 'Primer coat', location: 'Tower A, Ground Floor', qty: 900, unit: 'sq.ft', rate: 8 },
  { id: 14, date: '2025-12-10', contractor: 'Arjun Electricals', description: '4th floor electrical wiring', category: 'electrical', item: 'Wiring', location: 'Tower B, 4th Floor', qty: 320, unit: 'running ft', rate: 28 },
  { id: 15, date: '2025-12-10', contractor: 'Waterproof Pro', description: '5th floor terrace waterproofing', category: 'waterproofing', item: 'Terrace waterproofing', location: 'Tower B, Terrace', qty: 800, unit: 'sq.ft', rate: 35 },
  { id: 16, date: '2025-12-09', contractor: 'Ramesh (Civil)', description: '5th floor column shuttering', category: 'shuttering', item: 'Column shuttering', location: 'Tower B, 5th Floor', qty: 85, unit: 'each', rate: 2200 },
  { id: 17, date: '2025-12-09', contractor: 'Sri Lakshmi Concrete', description: 'RCC concreting 5th floor columns', category: 'concreting', item: 'RCC column', location: 'Tower B, 5th Floor', qty: 4.5, unit: 'cum', rate: 9200 },
  { id: 18, date: '2025-12-08', contractor: 'Rajesh Steel', description: '5th floor stirrups', category: 'reinforcement', item: 'Stirrups', location: 'Tower B, 5th Floor', qty: 820, unit: 'kg', rate: 72 },
]

function formatINR(n) {
  if (n == null || isNaN(n)) return '₹0'
  return '₹' + Number(n).toLocaleString('en-IN')
}

function getBillNumber() {
  const num = Math.floor(Math.random() * 9000) + 1000
  const year = new Date().getFullYear()
  return `RA-${year}-${num}`
}

function downloadPDF(doc, filename) {
  doc.save(filename)
}

function generateRABillPDF({ contractor, billNumber, billDate, period, entries, subtotal, previousBalance, cumulative, tdsPercent, tdsAmount, retentionPercent, retentionAmount, netPayable, orgName, projectName }) {
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.getWidth()
  const margin = 15
  const usableWidth = pageWidth - margin * 2

  // ── Header bar ──────────────────────────────────────────
  doc.setFillColor(200, 90, 62)
  doc.rect(0, 0, pageWidth, 42, 'F')

  doc.setTextColor(255, 255, 255)
  doc.setFontSize(20)
  doc.setFont('helvetica', 'bold')
  doc.text('RUNNING ACCOUNT BILL', pageWidth / 2, 16, { align: 'center' })

  doc.setFontSize(10)
  doc.setFont('helvetica', 'normal')
  doc.text(`${orgName || 'Kavya Builders'}  ·  ${projectName || 'Lakeview Heights · Tower B'}`, pageWidth / 2, 24, { align: 'center' })

  // Bill meta
  doc.setTextColor(0, 0, 0)
  doc.setFontSize(9)
  doc.setFont('helvetica', 'bold')
  doc.text(`Bill No:`, margin, 52)
  doc.setFont('helvetica', 'normal')
  doc.text(billNumber, margin + 25, 52)
  doc.text(`Date: ${billDate}`, pageWidth - margin - 40, 52)
  doc.setFont('helvetica', 'bold')
  doc.text(`Period:`, margin, 59)
  doc.setFont('helvetica', 'normal')
  doc.text(period, margin + 25, 59)

  doc.setFont('helvetica', 'bold')
  doc.text(`Contractor:`, pageWidth - margin - 80, 59)
  doc.setFont('helvetica', 'normal')
  doc.text(contractor, pageWidth - margin, 59)

  // ── Line items table ───────────────────────────────────
  let y = 72

  doc.setFillColor(245, 245, 245)
  doc.rect(margin, y - 3, usableWidth, 10, 'F')
  doc.setFontSize(9)
  doc.setFont('helvetica', 'bold')
  doc.setTextColor(80, 80, 80)
  doc.text('S.No', margin + 2, y + 3)
  doc.text('Description', margin + 18, y + 3)
  doc.text('Location', margin + 75, y + 3)
  doc.text('Qty', margin + 105, y + 3)
  doc.text('Unit', margin + 118, y + 3)
  doc.text('Rate (₹)', margin + 133, y + 3)
  doc.text('Amount (₹)', margin + 152, y + 3)
  y += 9

  doc.setFont('helvetica', 'normal')
  doc.setTextColor(0, 0, 0)
  doc.setFontSize(8.5)

  // Group entries by category
  const grouped = {}
  entries.forEach(entry => {
    if (!grouped[entry.category]) grouped[entry.category] = []
    grouped[entry.category].push(entry)
  })

  let sno = 1
  Object.entries(grouped).forEach(([catId, catEntries]) => {
    const catInfo = CAT_MAP[catId]
    // Category header
    doc.setFillColor(catInfo?.color ? catInfo.color + '18' : '#f3f4f6')
    doc.rect(margin, y - 3, usableWidth, 7, 'F')
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(9)
    doc.setTextColor(60, 60, 60)
    doc.text(`${catInfo?.icon || ''} ${catInfo?.name || catId}`, margin + 2, y + 2)
    y += 7

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8.5)
    catEntries.forEach(entry => {
      if (y > 265) {
        doc.addPage()
        y = 20
      }
      const amount = entry.qty * entry.rate
      doc.text(String(sno), margin + 2, y)
      doc.text(entry.description, margin + 18, y, { maxWidth: 55 })
      doc.text(entry.location || '—', margin + 75, y, { maxWidth: 28 })
      doc.text(String(entry.qty), margin + 105, y)
      doc.text(entry.unit, margin + 118, y)
      doc.text(`₹${entry.rate.toLocaleString()}`, margin + 133, y)
      doc.text(formatINR(amount), margin + 152, y)
      y += 6
      sno++
    })
    // Category subtotal
    const catTotal = catEntries.reduce((s, e) => s + e.qty * e.rate, 0)
    doc.setLineWidth(0.2)
    doc.setDrawColor(200, 200, 200)
    doc.line(margin + 18, y, pageWidth - margin, y)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(8.5)
    doc.text(`Subtotal (${catInfo?.name || catId})`, margin + 18, y + 4)
    doc.text(formatINR(catTotal), margin + 152, y + 4)
    y += 8
  })

  // ── Totals section ─────────────────────────────────────
  y += 5
  doc.setDrawColor(150, 150, 150)
  doc.setLineWidth(0.5)
  doc.line(margin, y, pageWidth - margin, y)
  y += 8

  doc.setFontSize(10)
  const rightX = pageWidth - margin
  const labelX = margin + 100
  const valueX = rightX - 10

  const rows = [
    ['Subtotal:', formatINR(subtotal)],
    [`Previous RA balance:`, previousBalance ? formatINR(previousBalance) : '₹0'],
    ['Total this bill:', formatINR(subtotal + (previousBalance || 0))],
    ['Cumulative to date:', formatINR(cumulative)],
    [`TDS @ ${tdsPercent}%:`, formatINR(tdsAmount)],
    [`Retention @ ${retentionPercent}%:`, formatINR(retentionAmount)],
  ]

  rows.forEach(([label, value]) => {
    doc.setFont('helvetica', 'normal')
    doc.setTextColor(80, 80, 80)
    doc.text(label, labelX, y)
    doc.setTextColor(0, 0, 0)
    doc.text(value, valueX, y, { align: 'right' })
    y += 7
  })

  // Net payable — bold, highlighted
  y += 3
  doc.setFillColor(245, 245, 245)
  doc.rect(margin, y - 6, usableWidth, 10, 'F')
  doc.setFont('helvetica', 'bold')
  doc.setFontSize(12)
  doc.setTextColor(200, 90, 62)
  doc.text('NET PAYABLE:', labelX, y)
  doc.text(formatINR(netPayable), valueX, y, { align: 'right' })
  y += 16

  // ── Signature lines ────────────────────────────────────
  doc.setFontSize(9)
  doc.setFont('helvetica', 'normal')
  doc.setTextColor(120, 120, 120)
  doc.setLineWidth(0.3)
  const sigY = y + 5
  const sigWidth = (usableWidth - 20) / 3
  for (let i = 0; i < 3; i++) {
    const x = margin + i * (sigWidth + 10)
    doc.line(x, sigY, x + sigWidth, sigY)
    doc.text(['Contractor', 'Site Engineer', 'Owner'][i], x + sigWidth / 2, sigY + 5, { align: 'center' })
  }

  // ── Footer ─────────────────────────────────────────────
  doc.setFontSize(8)
  const footerY = 280
  doc.setTextColor(150, 150, 150)
  doc.text('This bill is submitted for measurement and payment.', pageWidth / 2, footerY, { align: 'center' })
  doc.text(`Generated by SiteSathi · ${new Date().toLocaleDateString('en-IN')}`, pageWidth / 2, footerY + 5, { align: 'center' })

  return doc
}

export default function RABillGenerator({ onBack }) {
  const [step, setStep] = useState(1)
  const [contractor, setContractor] = useState('')
  const [period, setPeriod] = useState('this_week')
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [billNumber] = useState(getBillNumber())
  const [billDate] = useState(new Date().toLocaleDateString('en-IN'))
  const [tdsEnabled, setTdsEnabled] = useState(true)
  const [retentionEnabled, setRetentionEnabled] = useState(true)
  const [tdsPercent, setTdsPercent] = useState(1)
  const [retentionPercent, setRetentionPercent] = useState(5)
  const [previousBalance, setPreviousBalance] = useState(0)
  const [markedInvoiced, setMarkedInvoiced] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  // Use sample data for preview
  const billEntries = useMemo(() => {
    const filtered = SAMPLE_ENTRIES.filter(e => {
      if (contractor && e.contractor !== contractor) return false
      return true
    })
    return filtered
  }, [contractor])

  const bill = useMemo(() => {
    const subtotal = billEntries.reduce((s, e) => s + e.qty * e.rate, 0)
    const tdsAmt = tdsEnabled ? Math.round(subtotal * tdsPercent / 100) : 0
    const retAmt = retentionEnabled ? Math.round(subtotal * retentionPercent / 100) : 0
    const netPayable = subtotal + (previousBalance || 0) - tdsAmt - retAmt
    const cumulative = subtotal + (previousBalance || 0)
    return { subtotal, tdsAmt, retAmt, netPayable, cumulative }
  }, [billEntries, tdsEnabled, retentionEnabled, tdsPercent, retentionPercent, previousBalance])

  const periodLabel = useMemo(() => {
    if (period === 'custom') return `${startDate} to ${endDate}`
    const labels = { this_week: 'This week', last_week: 'Last week', this_month: 'This month' }
    return labels[period] || period
  }, [period, startDate, endDate])

  const handlePreview = () => {
    if (!contractor) return
    setStep(2)
  }

  const handleDownload = () => {
    const doc = generateRABillPDF({
      contractor,
      billNumber,
      billDate,
      period: periodLabel,
      entries: billEntries,
      subtotal: bill.subtotal,
      previousBalance,
      cumulative: bill.cumulative,
      tdsPercent: tdsEnabled ? tdsPercent : 0,
      tdsAmount: bill.tdsAmt,
      retentionPercent: retentionEnabled ? retentionPercent : 0,
      retentionAmount: bill.retAmt,
      netPayable: bill.netPayable,
      orgName: 'Kavya Builders',
      projectName: 'Lakeview Heights · Tower B',
    })
    downloadPDF(doc, `RA-Bill-${billNumber}.pdf`)
  }

  const handleShareWA = () => {
    const msg = encodeURIComponent(
      `*RUNNING ACCOUNT BILL*\nBill No: ${billNumber}\nContractor: ${contractor}\nPeriod: ${periodLabel}\n\nSubtotal: ${formatINR(bill.subtotal)}\nTDS @ ${tdsPercent}%: ${formatINR(bill.tdsAmt)}\nRetention @ ${retentionPercent}%: ${formatINR(bill.retAmt)}\n*Net Payable: ${formatINR(bill.netPayable)}*`
    )
    window.open(`https://wa.me/?text=${msg}`, '_blank')
  }

  const handleMarkInvoiced = () => {
    setMarkedInvoiced(true)
    setShowConfirm(false)
  }

  // Group entries by category for display
  const grouped = useMemo(() => {
    const map = {}
    billEntries.forEach(entry => {
      if (!map[entry.category]) map[entry.category] = []
      map[entry.category].push(entry)
    })
    return map
  }, [billEntries])

  return (
    <div className="min-h-screen bg-cream">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream flex-shrink-0"><span>←</span></button>
          <div>
            <h2 className="text-lg font-bold text-ink">RA Bill Generator</h2>
            <p className="text-xs text-muted">Lakeview Heights · Tower B</p>
          </div>
        </div>
      </div>

      {step === 1 && (
        <div className="px-5 pt-5 space-y-4">
          {/* Step indicator */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded-full bg-terracotta text-white text-xs flex items-center justify-center font-bold">1</div>
              <span className="text-xs font-medium text-ink">Configure</span>
            </div>
            <div className="flex-1 h-0.5 bg-gray-200" />
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded-full bg-gray-200 text-gray-500 text-xs flex items-center justify-center font-bold">2</div>
              <span className="text-xs font-medium text-muted">Preview</span>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-4">
            <div>
              <label className="text-xs font-medium text-muted block mb-1.5">Contractor</label>
              <select value={contractor} onChange={e => setContractor(e.target.value)}
                className="w-full bg-cream border-0 rounded-xl px-4 py-3 text-sm text-ink">
                <option value="">Select contractor...</option>
                {CONTRACTORS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>

            <div>
              <label className="text-xs font-medium text-muted block mb-1.5">Period</label>
              <div className="grid grid-cols-2 gap-2">
                {PERIODS.map(p => (
                  <button key={p.key} onClick={() => setPeriod(p.key)}
                    className={`py-2.5 rounded-xl text-xs font-medium transition-all ${period === p.key ? 'bg-terracotta text-white' : 'bg-cream text-muted border border-gray-200'}`}>
                    {p.label}
                  </button>
                ))}
              </div>
            </div>

            {period === 'custom' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-medium text-muted block mb-1.5">From</label>
                  <input type="date" value={startDate} onChange={e => setStartDate(e.target.value)}
                    className="w-full bg-cream border-0 rounded-xl px-4 py-2.5 text-sm text-ink" />
                </div>
                <div>
                  <label className="text-xs font-medium text-muted block mb-1.5">To</label>
                  <input type="date" value={endDate} onChange={e => setEndDate(e.target.value)}
                    className="w-full bg-cream border-0 rounded-xl px-4 py-2.5 text-sm text-ink" />
                </div>
              </div>
            )}

            <button onClick={handlePreview} disabled={!contractor}
              className="w-full py-3.5 rounded-2xl text-white text-sm font-medium disabled:opacity-50"
              style={{ backgroundColor: TERRACOTTA }}>
              Preview Bill
            </button>
          </div>

          {/* Sample data hint */}
          <div className="bg-terracotta/5 border border-terracotta/15 rounded-2xl p-4">
            <p className="text-xs font-medium text-ink mb-1">📋 Sample data loaded</p>
            <p className="text-xs text-muted">
              {SAMPLE_ENTRIES.length} measurement entries across {new Set(SAMPLE_ENTRIES.map(e => e.category)).size} categories are pre-loaded for preview.
              {contractor ? ` Showing ${billEntries.length} entries for ${contractor}.` : ' Select a contractor to filter.'}
            </p>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="px-5 pt-4 pb-6 space-y-4">
          {/* Step indicator */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded-full bg-green-500 text-white text-xs flex items-center justify-center font-bold">✓</div>
              <span className="text-xs font-medium text-green-700">Configure</span>
            </div>
            <div className="flex-1 h-0.5 bg-terracotta" />
            <div className="flex items-center gap-1.5">
              <div className="w-6 h-6 rounded-full bg-terracotta text-white text-xs flex items-center justify-center font-bold">2</div>
              <span className="text-xs font-medium text-ink">Preview</span>
            </div>
          </div>

          {/* Bill header card */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs text-muted">Bill Number</p>
                <p className="text-sm font-bold text-ink">{billNumber}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted">Date</p>
                <p className="text-sm font-medium text-ink">{billDate}</p>
              </div>
            </div>
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-xs text-muted">Contractor</p>
                <p className="text-sm font-medium text-ink">{contractor}</p>
              </div>
              <div className="text-right">
                <p className="text-xs text-muted">Period</p>
                <p className="text-sm font-medium text-ink">{periodLabel}</p>
              </div>
            </div>
            <div>
              <p className="text-xs text-muted">Project</p>
              <p className="text-sm font-medium text-ink">Lakeview Heights · Tower B</p>
            </div>
          </div>

          {/* Line items — grouped by category */}
          <div className="space-y-3">
            {Object.entries(grouped).map(([catId, catEntries]) => {
              const catInfo = CAT_MAP[catId]
              const catTotal = catEntries.reduce((s, e) => s + e.qty * e.rate, 0)
              return (
                <div key={catId} className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <span>{catInfo?.icon || '📋'}</span>
                    <p className="text-sm font-semibold text-ink">{catInfo?.name || catId}</p>
                    <span className="text-xs text-muted ml-auto">{formatINR(catTotal)}</span>
                  </div>
                  <div className="space-y-2">
                    {catEntries.map(entry => (
                      <div key={entry.id} className="flex items-start justify-between py-2 border-b border-gray-50 last:border-0">
                        <div className="flex-1 min-w-0 pr-2">
                          <p className="text-xs font-medium text-ink truncate">{entry.description}</p>
                          <p className="text-[11px] text-muted">{entry.location}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-xs font-medium text-ink">
                            {entry.qty} {entry.unit} @ ₹{entry.rate}/{entry.unit}
                          </p>
                          <p className="text-xs font-bold text-ink">{formatINR(entry.qty * entry.rate)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="flex items-center justify-between pt-2 mt-1">
                    <span className="text-[10px] font-medium text-muted uppercase tracking-wide">Category subtotal</span>
                    <span className="text-xs font-bold text-ink">{formatINR(catTotal)}</span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Deductions */}
          <div className="bg-white rounded-2xl p-4 shadow-sm">
            <p className="text-xs font-medium text-muted mb-3">Deductions</p>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={tdsEnabled} onChange={e => setTdsEnabled(e.target.checked)}
                    className="w-4 h-4 rounded accent-orange-600" />
                  <span className="text-sm text-ink">TDS</span>
                </label>
                <div className="flex items-center gap-2">
                  <input type="number" value={tdsPercent} onChange={e => setTdsPercent(Number(e.target.value))}
                    disabled={!tdsEnabled} className="w-12 bg-cream border-0 rounded-lg px-2 py-1 text-xs text-ink text-right disabled:opacity-50" />
                  <span className="text-xs text-muted">%</span>
                  <span className="text-sm font-medium text-ink w-16 text-right">{formatINR(bill.tdsAmt)}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={retentionEnabled} onChange={e => setRetentionEnabled(e.target.checked)}
                    className="w-4 h-4 rounded accent-orange-600" />
                  <span className="text-sm text-ink">Retention</span>
                </label>
                <div className="flex items-center gap-2">
                  <input type="number" value={retentionPercent} onChange={e => setRetentionPercent(Number(e.target.value))}
                    disabled={!retentionEnabled} className="w-12 bg-cream border-0 rounded-lg px-2 py-1 text-xs text-ink text-right disabled:opacity-50" />
                  <span className="text-xs text-muted">%</span>
                  <span className="text-sm font-medium text-ink w-16 text-right">{formatINR(bill.retAmt)}</span>
                </div>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-gray-100">
                <span className="text-sm font-medium text-muted">Previous RA balance</span>
                <input type="number" value={previousBalance || ''} onChange={e => setPreviousBalance(Number(e.target.value) || 0)}
                  placeholder="0" className="w-24 bg-cream border-0 rounded-lg px-2 py-1 text-xs text-ink text-right" />
              </div>
            </div>
          </div>

          {/* Totals */}
          <div className="rounded-2xl overflow-hidden">
            <div className="bg-ink p-4 text-white">
              <div className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Subtotal</span>
                  <span className="font-medium">{formatINR(bill.subtotal)}</span>
                </div>
                {previousBalance > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">Previous balance</span>
                    <span className="font-medium">{formatINR(previousBalance)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm">
                  <span className="text-gray-300">Cumulative</span>
                  <span className="font-medium">{formatINR(bill.cumulative)}</span>
                </div>
                {bill.tdsAmt > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">TDS @ {tdsPercent}%</span>
                    <span className="font-medium text-red-300">-{formatINR(bill.tdsAmt)}</span>
                  </div>
                )}
                {bill.retAmt > 0 && (
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-300">Retention @ {retentionPercent}%</span>
                    <span className="font-medium text-red-300">-{formatINR(bill.retAmt)}</span>
                  </div>
                )}
                <div className="flex justify-between text-base pt-2 border-t border-white/20">
                  <span className="font-bold">NET PAYABLE</span>
                  <span className="font-bold text-lg">{formatINR(bill.netPayable)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Line count info */}
          <div className="bg-gray-50 rounded-2xl p-3 flex items-center gap-3">
            <span className="text-lg">📋</span>
            <div>
              <p className="text-xs font-medium text-ink">{billEntries.length} line items · {new Set(billEntries.map(e => e.category)).size} categories</p>
              <p className="text-[11px] text-muted">
                {billEntries.reduce((s, e) => s + e.qty, 0).toFixed(1)} total units measured
              </p>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-2.5">
            <button onClick={handleDownload}
              className="w-full py-3.5 rounded-2xl border-2 border-terracotta text-terracotta text-sm font-medium flex items-center justify-center gap-2">
              📄 Download PDF
            </button>

            <button onClick={handleShareWA}
              className="w-full py-3.5 rounded-2xl text-white text-sm font-medium flex items-center justify-center gap-2"
              style={{ backgroundColor: WHATSAPP_GREEN }}>
              📱 Share on WhatsApp
            </button>

            {!markedInvoiced ? (
              <button onClick={() => setShowConfirm(true)}
                className="w-full py-3.5 rounded-2xl bg-purple-600 text-white text-sm font-medium flex items-center justify-center gap-2">
                ✅ Mark as Invoiced
              </button>
            ) : (
              <div className="bg-purple-50 border border-purple-200 rounded-2xl p-3 text-center text-sm text-purple-700 font-medium">
                ✓ All entries marked as Invoiced
              </div>
            )}
          </div>

          <button onClick={() => setStep(1)}
            className="w-full py-3 rounded-2xl border border-gray-200 bg-white text-sm text-muted">
            ← Back to configuration
          </button>
        </div>
      )}

      {/* Confirmation modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-5">
          <div className="bg-paper rounded-3xl p-5 w-full max-w-sm space-y-3">
            <div className="text-center">
              <span className="text-4xl block mb-2">✅</span>
              <h3 className="text-base font-bold text-ink">Mark as Invoiced?</h3>
              <p className="text-xs text-muted mt-1">
                {billEntries.length} measurement entries will be marked as invoiced. This action updates the status in the Measurement Book.
              </p>
            </div>
            <div className="flex gap-2">
              <button onClick={handleMarkInvoiced}
                className="flex-1 py-3 rounded-2xl text-white text-sm font-medium"
                style={{ backgroundColor: TERRACOTTA }}>
                Yes, mark invoiced
              </button>
              <button onClick={() => setShowConfirm(false)}
                className="flex-1 py-3 rounded-2xl border border-gray-200 bg-white text-sm text-ink">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
