import { useState, useRef, useCallback } from 'react'
import {
  parseMaterialsImport,
  parseAttendanceImport,
  parseWhatsAppExport,
  parseChallanText,
  validateImport,
  mergeWithExisting,
  buildSiteProfile,
  generateSampleData,
  generateSampleWhatsApp,
} from '../lib/siteDataImport'

const TERRACOTTA = '#C85A3E'
const WHATSAPP_GREEN = '#25D366'
const SUCCESS = '#10B981'
const WARNING = '#F59E0B'
const ERROR = '#EF4444'

const STEPS = ['Source', 'Upload', 'Preview', 'Finish']
const SOURCES = [
  { id: 'excel', icon: '📊', title: 'Excel / CSV', desc: 'Material ledger, attendance register, bills, delivery records', color: '#3B82F6' },
  { id: 'whatsapp', icon: '💬', title: 'WhatsApp Chat', desc: 'Export your site group chat — we parse orders, bills, deliveries', color: '#25D366' },
  { id: 'receipt', icon: '📷', title: 'Receipt / Challan', desc: 'Snap photos of bills or type challan text — OCR extracts data', color: '#F59E0B' },
  { id: 'manual', icon: '✏️', title: 'Manual Entry', desc: 'Type or paste data directly into a spreadsheet-style grid', color: '#8B5CF6' },
]

const FORMAT_TYPES = [
  { id: 'materials', label: 'Material Ledger', cols: 'Date | Material | Qty | Unit | Rate | Amount | Vendor | Floor' },
  { id: 'attendance', label: 'Attendance Register', cols: 'Date | Worker Name | Present/Absent | OT Hours | Wage' },
  { id: 'bills', label: 'Bill Register', cols: 'Date | Vendor | Material | Qty | Amount | Bill No | Status' },
  { id: 'delivery', label: 'Delivery Challan', cols: 'Date | Vehicle No | Material | Qty | Driver | Supplier' },
  { id: 'custom', label: 'Custom / Other', cols: 'Custom columns — we auto-detect format' },
]

export default function SiteDataImport({ onComplete, onBack }) {
  const [step, setStep] = useState(0)
  const [source, setSource] = useState(null)
  const [format, setFormat] = useState('materials')
  const [rawText, setRawText] = useState('')
  const [file, setFile] = useState(null)
  const [fileContent, setFileContent] = useState('')
  const [parsed, setParsed] = useState(null)
  const [validated, setValidated] = useState(null)
  const [merged, setMerged] = useState(null)
  const [profile, setProfile] = useState(null)
  const [importing, setImporting] = useState(false)
  const [progress, setProgress] = useState(0)
  const [errors, setErrors] = useState([])
  const [manualRows, setManualRows] = useState([{ date: '', materialName: '', qty: '', unit: 'bags', rate: '', amount: '', vendor: '', floor: '', billNo: '', vehicleNo: '' }])
  const [ocrLoading, setOcrLoading] = useState(false)
  const [ocrResult, setOcrResult] = useState(null)
  const fileRef = useRef(null)
  const cameraRef = useRef(null)

  const handleSourceSelect = (s) => {
    setSource(s)
    setStep(1)
  }

  const handleFileUpload = (e) => {
    const f = e.target.files[0]
    if (!f) return
    setFile(f)
    const reader = new FileReader()
    reader.onload = (ev) => {
      setFileContent(ev.target.result)
    }
    reader.readAsText(f)
  }

  const handleLoadSample = () => {
    if (source === 'excel') {
      const sample = generateSampleCSV()
      setFileContent(sample)
      setFile({ name: 'sample_material_ledger.csv' })
    } else if (source === 'whatsapp') {
      const sample = generateSampleWhatsApp()
      setRawText(sample)
    }
  }

  const handleParse = () => {
    let result
    setErrors([])

    try {
      if (source === 'excel') {
        if (!fileContent.trim()) { setErrors(['Please upload a file or load sample data']); return }
        result = parseMaterialsImport(fileContent)
        if (result.type === 'unknown') { setErrors(['Could not detect format. Try selecting a format type below.']); return }
      } else if (source === 'whatsapp') {
        if (!rawText.trim()) { setErrors(['Please paste WhatsApp chat text or load sample']); return }
        result = parseWhatsAppExport(rawText)
      } else if (source === 'receipt') {
        if (!rawText.trim() && !ocrResult) { setErrors(['Please type challan text or take a photo']); return }
        const textToParse = rawText || ocrResult?.rawText || ''
        result = parseChallanText(textToParse)
      } else if (source === 'manual') {
        const rows = manualRows.filter(r => r.materialName || r.workerName)
        if (rows.length === 0) { setErrors(['Add at least one row with data']); return }
        result = { type: 'materials', data: rows.map((r, i) => ({
          id: `manual-${i}`,
          type: 'material',
          date: r.date || new Date().toISOString().split('T')[0],
          materialName: r.materialName,
          qty: parseFloat(r.qty) || 0,
          unit: r.unit || 'pcs',
          rate: parseFloat(r.rate) || 0,
          amount: parseFloat(r.amount) || 0,
          vendor: r.vendor,
          floor: r.floor,
          billNo: r.billNo,
          vehicleNo: r.vehicleNo,
          confidence: 95,
          issues: [],
        })), headers: [], totalRows: rows.length }
      }

      setParsed(result)
      const v = validateImport(result.data)
      setValidated(v)
      setStep(2)
    } catch (err) {
      setErrors([`Parse error: ${err.message}`])
    }
  }

  const handleImport = async () => {
    if (!validated || validated.valid.length === 0) return
    setImporting(true)
    setProgress(0)

    const total = validated.valid.length
    for (let i = 0; i <= total; i += Math.max(1, Math.floor(total / 10))) {
      await new Promise(r => setTimeout(r, 150))
      setProgress(Math.min(95, Math.round((i / total) * 100)))
    }

    const existingData = []
    const m = mergeWithExisting(validated.valid, existingData)
    setMerged(m)

    const p = buildSiteProfile([...validated.valid, ...(validated.invalid || [])])
    setProfile(p)

    setProgress(100)
    await new Promise(r => setTimeout(r, 500))
    setImporting(false)
    setStep(3)
  }

  const handleFinish = () => {
    if (onComplete && profile) onComplete({ profile, imported: merged, validated })
  }

  const handleCameraCapture = () => {
    if (cameraRef.current) cameraRef.current.click()
  }

  const handlePhotoUpload = async (e) => {
    const files = Array.from(e.target.files || [])
    if (files.length === 0) return
    setOcrLoading(true)
    const results = []
    for (const f of files) {
      const result = await simulateOCR(f)
      results.push(result)
    }
    setOcrResult(results[0])
    if (results[0]?.suggestedEntries?.length > 0) {
      const first = results[0].suggestedEntries[0]
      setRawText(prev => prev + (prev ? '\n' : '') + `${first.materialName}: ${first.qty} ${first.unit}${first.amount ? ` = ₹${first.amount}` : ''}`)
    }
    setOcrLoading(false)
  }

  // ── Step 0: Choose Source ──────────────────────────────────────────
  if (step === 0) {
    return (
      <div className="min-h-screen bg-cream">
        <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
          <div className="flex items-center gap-3 mb-1">
            <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
            <h2 className="text-lg font-bold text-ink">Import Site Data</h2>
          </div>
          <p className="text-xs text-muted ml-11">Bring your existing site records into SiteSathi</p>
        </div>

        <div className="px-5 pt-6">
          <p className="text-sm font-medium text-ink mb-1">Where is your data?</p>
          <p className="text-xs text-muted mb-4">Choose the source that matches your records</p>

          <div className="grid grid-cols-2 gap-3">
            {SOURCES.map(s => (
              <button key={s.id} onClick={() => handleSourceSelect(s.id)}
                className="bg-white rounded-2xl p-5 shadow-sm text-left hover:shadow-md transition-shadow active:scale-[0.98]">
                <span className="text-3xl block mb-2">{s.icon}</span>
                <p className="text-sm font-semibold text-ink mb-1">{s.title}</p>
                <p className="text-xs text-muted leading-relaxed">{s.desc}</p>
                <span className="inline-block mt-3 text-xs font-medium px-2.5 py-1 rounded-full" style={{ backgroundColor: s.color + '15', color: s.color }}>
                  Import
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    )
  }

  // ── Step 1: Upload / Input ─────────────────────────────────────────
  if (step === 1) {
    return (
      <div className="min-h-screen bg-cream">
        <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
          <div className="flex items-center gap-3 mb-1">
            <button onClick={() => setStep(0)} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
            <h2 className="text-lg font-bold text-ink">{SOURCES.find(s => s.id === source)?.title}</h2>
          </div>
          <p className="text-xs text-muted ml-11">Step 2 of 4 — Upload your data</p>
        </div>

        <div className="px-5 pt-5 space-y-4">
          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-6">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${i <= 1 ? 'text-white' : 'bg-gray-200 text-gray-500'}`} style={i <= 1 ? { backgroundColor: TERRACOTTA } : {}}>
                  {i + 1}
                </div>
                {i < STEPS.length - 1 && <div className="flex-1 h-0.5 bg-gray-200 rounded"><div className="h-full rounded" style={{ width: i < 1 ? '100%' : '0%', backgroundColor: TERRACOTTA }} /></div>}
              </div>
            ))}
          </div>

          {errors.length > 0 && (
            <div className="bg-red-50 border border-red-200 rounded-2xl p-4 space-y-1">
              {errors.map((e, i) => <p key={i} className="text-xs text-red-700">⚠️ {e}</p>)}
            </div>
          )}

          {/* Excel / CSV Upload */}
          {source === 'excel' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <p className="text-sm font-semibold text-ink mb-3">Upload your Excel or CSV file</p>
                <div className="border-2 border-dashed border-gray-200 rounded-2xl p-8 text-center">
                  <input ref={fileRef} type="file" accept=".csv,.xlsx,.xls,.txt" onChange={handleFileUpload} className="hidden" />
                  <button onClick={() => fileRef.current?.click()} className="text-4xl block mb-3">📊</button>
                  <p className="text-sm text-ink font-medium mb-1">{file ? file.name : 'Tap to select file'}</p>
                  <p className="text-xs text-muted">.CSV, .XLSX, .XLS, or .TXT (max 10MB)</p>
                </div>
                <div className="flex gap-2 mt-3">
                  <button onClick={handleLoadSample} className="flex-1 py-2.5 rounded-xl text-xs font-medium border-2 border-gray-200 bg-white text-ink">
                    Load Sample Data
                  </button>
                  <button onClick={() => { setFileContent(''); setFile(null) }} className="flex-1 py-2.5 rounded-xl text-xs font-medium border border-gray-200 text-muted">
                    Clear
                  </button>
                </div>
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <p className="text-sm font-semibold text-ink mb-3">Select format type</p>
                <div className="space-y-2">
                  {FORMAT_TYPES.map(f => (
                    <button key={f.id} onClick={() => setFormat(f.id)}
                      className={`w-full text-left px-4 py-3 rounded-xl text-xs ${format === f.id ? 'bg-terracotta/10 border-2 border-terracotta' : 'bg-cream border-2 border-transparent'}`}>
                      <p className={`font-medium ${format === f.id ? 'text-terracotta' : 'text-ink'}`}>{f.label}</p>
                      <p className="text-muted mt-0.5">{f.cols}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* WhatsApp Import */}
          {source === 'whatsapp' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <p className="text-sm font-semibold text-ink mb-1">Paste WhatsApp chat export</p>
                <p className="text-xs text-muted mb-3">Export your site group chat from WhatsApp → More → Export chat → paste here</p>
                <textarea value={rawText} onChange={e => setRawText(e.target.value)} placeholder={`[15-01-2025, 09:30 AM] Ravi Kumar: Cement 50 bags needed for 3rd floor
[15-01-2025, 10:15 AM] Manjunath: Steel 10mm 2 tonne delivery arrived
[16-01-2025, 08:45 AM] Storekeeper: Bill no 2341 amount 18500 from Durga Steel`}
                  className="w-full bg-cream border-0 rounded-xl px-4 py-3 text-xs text-ink placeholder:text-gray-400 h-48 resize-none" />
                <div className="flex gap-2 mt-3">
                  <button onClick={handleLoadSample} className="flex-1 py-2.5 rounded-xl text-xs font-medium border-2 border-gray-200 bg-white text-ink">
                    Load Sample Chat
                  </button>
                  <button onClick={() => setRawText('')} className="flex-1 py-2.5 rounded-xl text-xs font-medium border border-gray-200 text-muted">
                    Clear
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Receipt / Photo Import */}
          {source === 'receipt' && (
            <div className="space-y-4">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <p className="text-sm font-semibold text-ink mb-3">Take a photo or type challan details</p>
                <div className="flex gap-2 mb-3">
                  <input ref={cameraRef} type="file" accept="image/*" capture="environment" onChange={handlePhotoUpload} className="hidden" />
                  <button onClick={handleCameraCapture} className="flex-1 py-4 rounded-xl text-sm font-medium bg-gray-900 text-white flex items-center justify-center gap-2 active:scale-[0.98]">
                    <span>📷</span> Take Photo
                  </button>
                  <button onClick={() => document.getElementById('gallery-upload')?.click()} className="flex-1 py-4 rounded-xl text-sm font-medium border-2 border-gray-200 bg-white text-ink flex items-center justify-center gap-2">
                    <span>🖼️</span> Gallery
                  </button>
                  <input id="gallery-upload" type="file" accept="image/*" multiple onChange={handlePhotoUpload} className="hidden" />
                </div>
                {ocrLoading && <p className="text-xs text-muted text-center">🔍 Reading receipt...</p>}
                {ocrResult && <p className="text-xs text-green-600 text-center">✓ Detected {ocrResult.suggestedEntries?.length || 0} items</p>}
              </div>

              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <p className="text-sm font-semibold text-ink mb-3">Or type challan / bill text</p>
                <textarea value={rawText} onChange={e => setRawText(e.target.value)} placeholder={`Shree Buildmart
Bill No: SB/2611 Date: 14-11-2026
OPC Cement 53 Grade  200 BAG  @365
TMT Bar 12mm Fe500   2.450 MT @54800
Binding Wire 18G     50 KG   @78
Total: ₹2,49,169`}
                  className="w-full bg-cream border-0 rounded-xl px-4 py-3 text-xs text-ink placeholder:text-gray-400 h-40 resize-none" />
              </div>
            </div>
          )}

          {/* Manual Entry */}
          {source === 'manual' && (
            <div className="space-y-3">
              <div className="bg-white rounded-2xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-semibold text-ink">Add entries manually</p>
                  <button onClick={() => setManualRows(r => [...r, { date: '', materialName: '', qty: '', unit: 'bags', rate: '', amount: '', vendor: '', floor: '', billNo: '', vehicleNo: '' }])}
                    className="text-xs px-3 py-1.5 rounded-full text-white font-medium" style={{ backgroundColor: TERRACOTTA }}>
                    + Add Row
                  </button>
                </div>
                <div className="space-y-2 max-h-[400px] overflow-y-auto">
                  {manualRows.map((row, idx) => (
                    <div key={idx} className="bg-cream rounded-xl p-3 space-y-2">
                      <div className="grid grid-cols-3 gap-2">
                        <input type="date" value={row.date} onChange={e => setManualRows(r => r.map((x, i) => i === idx ? { ...x, date: e.target.value } : x))}
                          className="bg-white border-0 rounded-lg px-2 py-2 text-xs text-ink col-span-1" />
                        <input type="text" placeholder="Material name" value={row.materialName} onChange={e => setManualRows(r => r.map((x, i) => i === idx ? { ...x, materialName: e.target.value } : x))}
                          className="bg-white border-0 rounded-lg px-2 py-2 text-xs text-ink col-span-2" />
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        <input type="number" placeholder="Qty" value={row.qty} onChange={e => setManualRows(r => r.map((x, i) => i === idx ? { ...x, qty: e.target.value } : x))}
                          className="bg-white border-0 rounded-lg px-2 py-2 text-xs text-ink" />
                        <select value={row.unit} onChange={e => setManualRows(r => r.map((x, i) => i === idx ? { ...x, unit: e.target.value } : x))}
                          className="bg-white border-0 rounded-lg px-2 py-2 text-xs text-ink">
                          {['bags', 'kg', 'cft', 'cum', 'pcs', 'mt', 'brass', 'tonnes'].map(u => <option key={u} value={u}>{u}</option>)}
                        </select>
                        <input type="number" placeholder="Rate" value={row.rate} onChange={e => setManualRows(r => r.map((x, i) => i === idx ? { ...x, rate: e.target.value } : x))}
                          className="bg-white border-0 rounded-lg px-2 py-2 text-xs text-ink" />
                        <input type="text" placeholder="Vendor" value={row.vendor} onChange={e => setManualRows(r => r.map((x, i) => i === idx ? { ...x, vendor: e.target.value } : x))}
                          className="bg-white border-0 rounded-lg px-2 py-2 text-xs text-ink" />
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <input type="text" placeholder="Floor / Area" value={row.floor} onChange={e => setManualRows(r => r.map((x, i) => i === idx ? { ...x, floor: e.target.value } : x))}
                          className="bg-white border-0 rounded-lg px-2 py-2 text-xs text-ink" />
                        <input type="text" placeholder="Bill No" value={row.billNo} onChange={e => setManualRows(r => r.map((x, i) => i === idx ? { ...x, billNo: e.target.value } : x))}
                          className="bg-white border-0 rounded-lg px-2 py-2 text-xs text-ink" />
                        <input type="text" placeholder="Vehicle" value={row.vehicleNo} onChange={e => setManualRows(r => r.map((x, i) => i === idx ? { ...x, vehicleNo: e.target.value } : x))}
                          className="bg-white border-0 rounded-lg px-2 py-2 text-xs text-ink" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          <button onClick={handleParse} disabled={importing}
            className="w-full py-4 rounded-2xl text-white text-sm font-semibold active:scale-[0.98] transition-transform disabled:opacity-50"
            style={{ backgroundColor: TERRACOTTA }}>
            Parse & Preview →
          </button>
        </div>
      </div>
    )
  }

  // ── Step 2: Preview & Validate ─────────────────────────────────────
  if (step === 2 && parsed) {
    return (
      <div className="min-h-screen bg-cream">
        <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
          <div className="flex items-center gap-3 mb-1">
            <button onClick={() => setStep(1)} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
            <h2 className="text-lg font-bold text-ink">Review & Confirm</h2>
          </div>
          <p className="text-xs text-muted ml-11">Step 3 of 4 — Verify parsed data</p>
        </div>

        <div className="px-5 pt-4 space-y-4">
          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-4">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${i <= 2 ? 'text-white' : 'bg-gray-200 text-gray-500'}`} style={i <= 2 ? { backgroundColor: TERRACOTTA } : {}}>
                  {i + 1}
                </div>
                {i < STEPS.length - 1 && <div className="flex-1 h-0.5 bg-gray-200 rounded"><div className="h-full rounded" style={{ width: i < 2 ? '100%' : '0%', backgroundColor: TERRACOTTA }} /></div>}
              </div>
            ))}
          </div>

          {/* Validation summary */}
          {validated && (
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-white rounded-2xl p-3 shadow-sm text-center">
                <p className="text-2xl font-bold" style={{ color: SUCCESS }}>{validated.stats.valid}</p>
                <p className="text-xs text-muted">Valid</p>
              </div>
              <div className="bg-white rounded-2xl p-3 shadow-sm text-center">
                <p className="text-2xl font-bold" style={{ color: WARNING }}>{validated.stats.invalid}</p>
                <p className="text-xs text-muted">Errors</p>
              </div>
              <div className="bg-white rounded-2xl p-3 shadow-sm text-center">
                <p className="text-2xl font-bold" style={{ color: '#6366F1' }}>{validated.stats.warnings}</p>
                <p className="text-xs text-muted">Warnings</p>
              </div>
            </div>
          )}

          {/* Data table */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
              <p className="text-sm font-semibold text-ink">{parsed.data.length} records found</p>
              <span className="text-xs text-muted">Type: {parsed.type}</span>
            </div>
            <div className="max-h-[350px] overflow-y-auto">
              {parsed.data.slice(0, 50).map((row, idx) => {
                const v = validated?.valid.find(x => x.id === row.id)
                const inv = validated?.invalid.find(x => x.id === row.id)
                const status = inv ? 'error' : v ? 'valid' : 'unknown'
                const statusColor = status === 'valid' ? SUCCESS : status === 'error' ? ERROR : WARNING
                return (
                  <div key={row.id} className="px-4 py-3 border-b border-gray-50 last:border-0">
                    <div className="flex items-start gap-3">
                      <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0`} style={{ backgroundColor: statusColor }} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <p className="text-xs font-medium text-ink truncate">{row.materialName || row.workerName || 'Unknown'}</p>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded-full font-medium ${status === 'valid' ? 'bg-green-50 text-green-700' : status === 'error' ? 'bg-red-50 text-red-700' : 'bg-yellow-50 text-yellow-700'}`}>
                            {status === 'valid' ? '✓' : status === 'error' ? '✗' : '?'}
                          </span>
                        </div>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-xs text-muted">{row.date}</span>
                          {row.qty > 0 && <span className="text-xs text-ink">{row.qty} {row.unit}</span>}
                          {row.amount > 0 && <span className="text-xs font-medium text-ink">₹{row.amount.toLocaleString()}</span>}
                          {row.vendor && <span className="text-xs text-muted truncate">{row.vendor}</span>}
                        </div>
                        {inv?.issues?.length > 0 && (
                          <p className="text-[10px] text-red-600 mt-1">{inv.issues.join(', ')}</p>
                        )}
                      </div>
                      <span className="text-[10px] text-muted flex-shrink-0">{row.confidence}%</span>
                    </div>
                  </div>
                )
              })}
              {parsed.data.length > 50 && (
                <div className="px-4 py-3 text-center">
                  <p className="text-xs text-muted">...and {parsed.data.length - 50} more records</p>
                </div>
              )}
            </div>
          </div>

          <button onClick={handleImport} disabled={!validated || validated.valid.length === 0 || importing}
            className="w-full py-4 rounded-2xl text-white text-sm font-semibold active:scale-[0.98] transition-transform disabled:opacity-50"
            style={{ backgroundColor: TERRACOTTA }}>
            {importing ? `Importing... ${progress}%` : `Import ${validated?.valid.length || 0} Records →`}
          </button>
        </div>
      </div>
    )
  }

  // ── Import progress overlay ────────────────────────────────────────
  if (importing) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-3xl p-8 w-full max-w-sm mx-4 text-center">
          <div className="text-4xl mb-4">📥</div>
          <p className="text-base font-bold text-ink mb-1">Importing data...</p>
          <p className="text-xs text-muted mb-4">Please keep the app open</p>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-2">
            <div className="h-full rounded-full transition-all duration-300" style={{ width: `${progress}%`, backgroundColor: TERRACOTTA }} />
          </div>
          <p className="text-xs text-muted">{progress}% complete</p>
        </div>
      </div>
    )
  }

  // ── Step 3: Summary ────────────────────────────────────────────────
  if (step === 3) {
    return (
      <div className="min-h-screen bg-cream">
        <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-8 h-8 flex items-center justify-center rounded-full bg-green-100"><span style={{ color: SUCCESS }}>✓</span></div>
            <h2 className="text-lg font-bold text-ink">Import Complete!</h2>
          </div>
          <p className="text-xs text-muted ml-11">Step 4 of 4 — Your site is ready</p>
        </div>

        <div className="px-5 pt-5 space-y-4">
          {/* Step indicator */}
          <div className="flex items-center gap-2 mb-4">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center gap-2 flex-1">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white`} style={{ backgroundColor: SUCCESS }}>
                  ✓
                </div>
                {i < STEPS.length - 1 && <div className="flex-1 h-0.5 rounded" style={{ backgroundColor: SUCCESS }} />}
              </div>
            ))}
          </div>

          {/* Success animation */}
          <div className="bg-white rounded-3xl p-6 shadow-sm text-center">
            <span className="text-5xl block mb-3">🎉</span>
            <p className="text-base font-bold text-ink mb-1">All set!</p>
            <p className="text-xs text-muted">Your site data has been imported successfully</p>
          </div>

          {/* Summary cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <p className="text-2xl font-bold" style={{ color: SUCCESS }}>{merged?.merged?.length || validated?.valid?.length || 0}</p>
              <p className="text-xs text-muted">Records imported</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <p className="text-2xl font-bold" style={{ color: WARNING }}>{merged?.skipped?.length || 0}</p>
              <p className="text-xs text-muted">Duplicates skipped</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <p className="text-2xl font-bold" style={{ color: '#6366F1' }}>{profile?.vendors?.length || 0}</p>
              <p className="text-xs text-muted">Vendors found</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <p className="text-2xl font-bold" style={{ color: TERRACOTTA }}>{profile?.workers?.length || 0}</p>
              <p className="text-xs text-muted">Workers found</p>
            </div>
          </div>

          {/* Site profile */}
          {profile && (
            <div className="bg-white rounded-2xl p-5 shadow-sm">
              <p className="text-sm font-semibold text-ink mb-3">🏗️ Your Site Profile</p>
              <div className="space-y-2">
                <div className="flex justify-between text-xs">
                  <span className="text-muted">Project type</span>
                  <span className="text-ink font-medium capitalize">{profile.projectType}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted">Start date</span>
                  <span className="text-ink font-medium">{profile.projectStartDate || 'Detected from data'}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted">Materials tracked</span>
                  <span className="text-ink font-medium">{profile.materials?.length || 0} types</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-muted">Active floors</span>
                  <span className="text-ink font-medium">{(profile.floors || []).join(', ') || 'Detected from data'}</span>
                </div>
                {(profile.vendors || []).length > 0 && (
                  <div>
                    <p className="text-xs text-muted mb-1">Vendors</p>
                    <div className="flex flex-wrap gap-1">
                      {(profile.vendors || []).map((v, i) => (
                        <span key={i} className="text-[10px] px-2 py-1 rounded-full bg-blue-50 text-blue-700">{v}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Duplicates info */}
          {merged?.skipped?.length > 0 && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
              <p className="text-xs font-medium text-yellow-800 mb-1">⚠️ {merged.skipped.length} duplicates skipped</p>
              <p className="text-xs text-yellow-700">These entries already existed in your data. No data was lost.</p>
            </div>
          )}

          {merged?.conflicts?.length > 0 && (
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
              <p className="text-xs font-medium text-blue-800 mb-1">ℹ️ {merged.conflicts.length} potential conflicts</p>
              <p className="text-xs text-blue-700">Same date + material with different quantities. Both records kept for your review.</p>
            </div>
          )}

          {/* Actions */}
          <div className="space-y-2 pt-2">
            <button onClick={handleFinish}
              className="w-full py-4 rounded-2xl text-white text-sm font-semibold active:scale-[0.98] transition-shadow"
              style={{ backgroundColor: SUCCESS }}>
              Start Using SiteSathi →
            </button>
            <button onClick={() => { setStep(0); setParsed(null); setValidated(null); setMerged(null); setProfile(null) }}
              className="w-full py-3 rounded-2xl border-2 border-gray-200 bg-white text-sm font-medium text-ink">
              Import More Data
            </button>
          </div>
        </div>
      </div>
    )
  }

  return null
}

// ── Helpers ──────────────────────────────────────────────────────────
function generateSampleCSV() {
  const vendors = ['Lakshmi Cement Traders', 'Durga Steel Services', 'RK Suppliers', 'Sri Venkateshwara Sand', 'Ganesh Bricks']
  const materials = [
    { name: 'OPC 53 Cement', unit: 'bags', rate: 420 },
    { name: 'TMT 12mm Steel', unit: 'kg', rate: 52 },
    { name: 'River Sand', unit: 'cft', rate: 55 },
    { name: '20mm Aggregate', unit: 'cft', rate: 48 },
    { name: 'Red Clay Bricks', unit: 'pcs', rate: 6 },
  ]
  const floors = ['Foundation', '1st Floor', '2nd Floor', '3rd Floor']
  let csv = 'Date,Material,Qty,Unit,Rate,Amount,Vendor,Floor,Bill No,Vehicle No\n'

  for (let d = 0; d < 30; d++) {
    const date = new Date()
    date.setDate(date.getDate() - d)
    if (date.getDay() === 0) continue
    if (Math.random() > 0.4) {
      const mat = materials[Math.floor(Math.random() * materials.length)]
      const vendor = vendors[Math.floor(Math.random() * vendors.length)]
      const floor = floors[Math.floor(Math.random() * floors.length)]
      const qty = mat.unit === 'kg' ? Math.floor(Math.random() * 200) + 50 : mat.unit === 'bags' ? Math.floor(Math.random() * 15) + 5 : Math.floor(Math.random() * 30) + 5
      const amount = Math.round(qty * mat.rate)
      const dd = String(date.getDate()).padStart(2, '0')
      const mm = String(date.getMonth() + 1).padStart(2, '0')
      csv += `${dd}/${mm}/${date.getFullYear()},${mat.name},${qty},${mat.unit},${mat.rate},${amount},${vendor},${floor},BL-${20250000 + d},KA01AB${1000 + d}\n`
    }
  }
  return csv
}

function simulateOCR(imageFile) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        confidence: 0.78 + Math.random() * 0.18,
        rawText: 'Simulated OCR — connect Tesseract.js or cloud OCR API for real extraction',
        suggestedEntries: [
          {
            type: 'material', date: new Date().toISOString().split('T')[0],
            materialName: '[Verify from photo]', qty: 0, unit: 'bags', rate: 0, amount: 0,
            vendor: '[Verify from photo]', confidence: 40,
            issues: ['Manual verification required — OCR simulation mode'],
          }
        ]
      })
    }, 1200)
  })
}
