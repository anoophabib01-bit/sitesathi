// ═══════════════════════════════════════════════════════════════════════
//  SITE DATA IMPORT ENGINE
//  Handles Excel/CSV, WhatsApp chat, receipt photos, and manual entry
// ═══════════════════════════════════════════════════════════════════════

// ── Indian date formats ──────────────────────────────────────────────
const INDIAN_DATE_RE = /(\d{1,2})[\/\-\.](\d{1,2})[\/\-\.](\d{2,4})/
const AMOUNT_RE = /[₹Rs\.INR\s]*([\d,]+\.?\d*)/i
const BILL_NO_RE = /(?:bill|challan|po|invoice|rcv)[\s:#\-]*([A-Z0-9\/\-]+)/i
const VEHICLE_RE = /(?:vehicle|truck|lorry|van)[\s:#\-]*([A-Z]{2,3}[\s\-]?\d{2}[\s\-]?[A-Z]{0,3}[\s\-]?\d{0,4}|[A-Z0-9\-]+)/i

// Known material patterns (expanded with Indian terms)
const MATERIAL_PATTERNS = [
  /cement\s*(?:opc|ppc|psc)?\s*(?:53|43|33)?/i,
  /tmt\s*(?:fe\s*\d+)?/i,
  /sariya|saria|saaria/i,
  /sand\s*(?:river|msand|m-sand|plastering|pit)?/i,
  /baluva|baaluva/i,
  /aggregate\s*\d*(?:mm)?/i,
  /gitti|kankara|gitti/i,
  /brick/i,
  /aac\s*block/i,
  /block\s*(?:solid|hollow|concrete)?/i,
  /tile\s*(?:vitrified|ceramic|granite|marble)?/i,
  /paint/i,
  /putty/i,
  /primer/i,
  /pipe\s*(?:upvc|cpvc|swr|gi|pvc)?/i,
  /wire\s*(?:copper|aluminum)?/i,
  /conduit/i,
  /mcb|mcbs/i,
  /waterproof/i,
  /shuttering|plywood|formwork/i,
  /steel\s*(?:bar|rod)?/i,
  /binding\s*wire/i,
  /nails?/i,
  /hammer/i,
  /cement\s*bag/i,
  /rod/i,
  / labour/i,
  /mason/i,
  /helper/i,
  /carpenter/i,
  /welder/i,
  /driver/i,
  /electrician/i,
  /plumber/i,
  /painter/i,
  /worker/i,
  /supervisor/i,
  /storekeeper/i,
  /foreman/i,
  /mistri/i,
  /beldar/i,
  /coolie/i,
  /helper/i,
]

// ── Detect format from Excel headers ──────────────────────────────────
export function detectFormat(headers) {
  const h = headers.map(x => x.toLowerCase().trim())
  const materialKeys = ['material', 'item', 'product', 'description', 'mat name', 'item name']
  const dateKeys = ['date', 'dt', 'day', 'sno']
  const qtyKeys = ['qty', 'quantity', 'qnty', 'nos', 'bags', 'cft', 'cum', 'tonne', 'mt', 'kg']
  const rateKeys = ['rate', 'price', 'unit price', 'per', 'unit rate']
  const amountKeys = ['amount', 'total', 'value', 'amt', 'rupees', 'rs']
  const vendorKeys = ['vendor', 'supplier', 'party', 'dealer', 'contractor']
  const billKeys = ['bill no', 'challan', 'invoice', 'bill number', 'po no', 'po']
  const floorKeys = ['floor', 'level', 'location', 'site', 'area']
  const workerKeys = ['worker', 'name', 'labour', 'employee', 'staff']
  const statusKeys = ['present', 'absent', 'status', 'attendance']

  const score = (keys) => h.filter(x => keys.some(k => x.includes(k))).length

  const matScore = score(materialKeys) + score(qtyKeys)
  const attScore = score(workerKeys) + score(statusKeys) + score(dateKeys)
  const billScore = score(vendorKeys) + score(amountKeys) + score(billKeys)

  if (matScore >= 4 && score(amountKeys) >= 1) return 'materials'
  if (attScore >= 4) return 'attendance'
  if (billScore >= 4) return 'bills'
  if (score(['vehicle', 'driver', 'challan']) >= 2) return 'delivery'
  if (matScore >= 3) return 'materials'
  return 'unknown'
}

// ── Parse CSV/TSV text ────────────────────────────────────────────────
function parseDelimiter(text) {
  const firstLine = text.split('\n')[0] || ''
  const commas = (firstLine.match(/,/g) || []).length
  const tabs = (firstLine.match(/\t/g) || []).length
  return tabs > commas ? '\t' : ','
}

function parseCSV(text) {
  const delimiter = parseDelimiter(text)
  const lines = text.split('\n').filter(l => l.trim())
  if (lines.length < 2) return { headers: [], rows: [] }

  const headers = lines[0].split(delimiter).map(h => h.trim().replace(/^["']|["']$/g, ''))
  const rows = []

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(delimiter).map(v => v.trim().replace(/^["']|["']$/g, ''))
    if (values.length < headers.length) continue
    const row = {}
    headers.forEach((h, idx) => { row[h] = values[idx] || '' })
    rows.push(row)
  }

  return { headers, rows }
}

// ── Extract value from row by possible column names ───────────────────
function getValue(row, ...keys) {
  for (const key of keys) {
    const match = Object.keys(row).find(k => k.toLowerCase().includes(key.toLowerCase()))
    if (match && row[match]) return row[match]
  }
  return ''
}

function parseNumber(val) {
  if (!val) return 0
  const n = parseFloat(String(val).replace(/,/g, '').replace(/[^\d.]/g, ''))
  return isNaN(n) ? 0 : n
}

function parseIndianDate(val) {
  if (!val) return null
  const m = INDIAN_DATE_RE.exec(val)
  if (!m) {
    const d = new Date(val)
    return isNaN(d.getTime()) ? null : d.toISOString().split('T')[0]
  }
  let [, d, mo, y] = m.map(Number)
  if (y < 100) y += 2000
  return `${String(y).padStart(4, '20')}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`
}

// ── Parse material entries ────────────────────────────────────────────
export function parseMaterialsImport(text) {
  const { headers, rows } = parseCSV(text)
  const format = detectFormat(headers)
  if (format === 'unknown') return { type: 'unknown', data: [], headers }

  const data = rows.map((row, idx) => {
    const date = parseIndianDate(getValue(row, 'date', 'dt'))
    const name = getValue(row, 'material', 'item', 'product', 'description', 'mat name')
    const qty = parseNumber(getValue(row, 'qty', 'quantity', 'qnty', 'bags', 'nos', 'cft', 'cum'))
    const unit = getValue(row, 'unit', 'uom').replace(/[0-9.,]/g, '').trim() || 'pcs'
    const rate = parseNumber(getValue(row, 'rate', 'price', 'unit price'))
    const amount = parseNumber(getValue(row, 'amount', 'total', 'value', 'amt'))
    const vendor = getValue(row, 'vendor', 'supplier', 'party', 'dealer')
    const floor = getValue(row, 'floor', 'level', 'location', 'area')
    const billNo = getValue(row, 'bill no', 'challan', 'invoice', 'bill number', 'po')
    const vehicle = getValue(row, 'vehicle', 'truck', 'lorry', 'van no')

    return {
      id: `mat-${idx}`,
      type: 'material',
      date: date || new Date().toISOString().split('T')[0],
      materialName: name,
      qty: qty || 0,
      unit,
      rate: rate || 0,
      amount: amount || (qty * rate) || 0,
      vendor,
      floor,
      billNo,
      vehicleNo: vehicle,
      confidence: (date ? 30 : 0) + (name ? 30 : 0) + (qty > 0 ? 20 : 0) + (vendor ? 20 : 0),
      issues: (!date ? ['Missing date'] : []).concat(!name ? ['Missing material name'] : []).concat(qty === 0 ? ['Zero quantity'] : []),
    }
  })

  return { type: format, data, headers, totalRows: data.length }
}

// ── Parse attendance import ───────────────────────────────────────────
export function parseAttendanceImport(text) {
  const { headers, rows } = parseCSV(text)
  const format = detectFormat(headers)
  if (format !== 'attendance') return { type: 'unknown', data: [], headers }

  const data = rows.map((row, idx) => {
    const date = parseIndianDate(getValue(row, 'date', 'dt', 'day'))
    const name = getValue(row, 'name', 'worker', 'labour', 'employee', 'staff', 'mistri')
    const status = getValue(row, 'status', 'present', 'attendance').toLowerCase()
    const otHours = parseNumber(getValue(row, 'ot', 'overtime', 'ot hours'))
    const wage = parseNumber(getValue(row, 'wage', 'salary', 'amount', 'rate'))
    const skill = getValue(row, 'skill', 'type', 'category', 'role')

    const isPresent = /p|yes|1|present|✓|✅|हाँ|हा|ಹಾ|ஆம்/.test(status)

    return {
      id: `att-${idx}`,
      type: 'attendance',
      date: date || new Date().toISOString().split('T')[0],
      workerName: name,
      present: isPresent,
      otHours: otHours || 0,
      dailyWage: wage || 0,
      skill: skill || 'general',
      confidence: (date ? 40 : 0) + (name ? 40 : 0) + (status ? 20 : 0),
      issues: (!date ? ['Missing date'] : []).concat(!name ? ['Missing name'] : []),
    }
  })

  return { type: 'attendance', data, headers, totalRows: data.length }
}

// ── Parse WhatsApp chat export ────────────────────────────────────────
export function parseWhatsAppExport(text) {
  const lines = text.split('\n')
  const records = []
  const dateLineRe = /^\[?(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4})[,\s]+([\d:,\s]+[AP]?M?)\]?\s*[-–—]\s*(.+)$/i
  const dateLineRe2 = /^(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4}),\s*([\d:,\s]+(?:AM|PM)?)\s*[-–—]\s*(.+)$/i

  let currentMsg = []
  let currentDate = null
  let currentTime = null
  let currentSender = null

  for (const line of lines) {
    const dm1 = dateLineRe.exec(line)
    const dm2 = dateLineRe2.exec(line)
    const dateMatch = dm1 || dm2

    if (dateMatch) {
      if (currentMsg.length > 0 && currentDate) {
        const msgText = currentMsg.join(' ').trim()
        if (msgText) {
          const entry = extractFromWhatsAppMessage(currentDate, currentTime, currentSender, msgText)
          if (entry) records.push(entry)
        }
      }
      currentDate = parseIndianDate(dateMatch[1])
      currentTime = dateMatch[2]?.trim() || ''
      currentSender = dateMatch[3]?.split(':')[0]?.trim() || ''
      currentMsg = [dateMatch[3]?.split(':').slice(1).join(':').trim() || '']
    } else {
      currentMsg.push(line.trim())
    }
  }

  // Process last message
  if (currentMsg.length > 0 && currentDate) {
    const msgText = currentMsg.join(' ').trim()
    if (msgText) {
      const entry = extractFromWhatsAppMessage(currentDate, currentTime, currentSender, msgText)
      if (entry) records.push(entry)
    }
  }

  // Deduplicate
  const seen = new Set()
  const unique = records.filter(r => {
    const key = `${r.type}-${r.date}-${r.materialName || r.workerName || ''}-${r.qty || 0}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })

  return { type: 'whatsapp', data: unique, totalRows: unique.length }
}

function extractFromWhatsAppMessage(date, time, sender, msg) {
  const lower = msg.toLowerCase()
  const entry = { date, time, sender, rawMessage: msg }

  // ── Material order / delivery ─────────────────────────────────────
  for (const pat of MATERIAL_PATTERNS) {
    const m = lower.match(pat)
    if (m) {
      entry.type = 'material'
      entry.materialName = m[0].replace(/[0-9]/g, '').trim()
      entry.confidence = 40
      break
    }
  }

  // Quantity extraction
  const qtyMatch = msg.match(/(\d+[\.,]?\d*)\s*(bags?|bgs?|cft|cum|cu\.?\s*ft|tonnes?|tons?|mt|kg|pcs?|pieces?|brass?|nos?|rods?|bundles?|pieces?)/i)
  if (qtyMatch) {
    entry.qty = parseFloat(qtyMatch[1].replace(/,/g, ''))
    entry.unit = qtyMatch[2].toLowerCase()
    if (entry.confidence) entry.confidence += 20
  }

  // Amount extraction
  const amountMatch = msg.match(/[₹Rs\.INR\s]*([\d,]+\.?\d*)/i)
  if (amountMatch) {
    entry.amount = parseFloat(amountMatch[1].replace(/,/g, ''))
    if (entry.confidence) entry.confidence += 15
  }

  // Bill number
  const billMatch = BILL_NO_RE.exec(msg)
  if (billMatch) {
    entry.billNo = billMatch[1]
    if (entry.confidence) entry.confidence += 10
  }

  // Vehicle
  const vehMatch = VEHICLE_RE.exec(msg)
  if (vehMatch) {
    entry.vehicleNo = vehMatch[1]
  }

  // Vendor
  const vendorCandidates = msg.match(/(?:se|from|by)\s+([A-Z][a-zA-Z\s]+?)(?:\s+[\d,]|\s+aaya|\s+ka|\s+ki|\s+ne|$)/i)
  if (vendorCandidates && vendorCandidates[1].length > 2 && vendorCandidates[1].length < 30) {
    entry.vendor = vendorCandidates[1].trim()
    if (entry.confidence) entry.confidence += 5
  }

  // ── Worker mentions ──────────────────────────────────────────────
  const workerNames = msg.match(/(?:Rajesh|Ravi|Manjunath|Suresh|Prakash|Kumar|Ramesh|Sathish|Ganesh|Mahesh|Rahul|Amit|Vijay|Arun|Karthik|Mohan|Babu|Reddy|Naik|Patil|Singh|Yadav|Sharma|Gupta|Prasad|Murthy|Shetty|Bhat|Iyer|Nair)\s+(?:absent|present|aaya|gaya|paid|payment|done)/i)
  if (workerNames && !entry.type) {
    entry.type = 'attendance'
    entry.workerName = workerNames[0].split(' ')[0]
    entry.present = /present|aaya|paid|payment|done/i.test(msg)
    entry.confidence = 50
  }

  // ── Bill / payment mentions ───────────────────────────────────────
  if (/bill|payment|paid|amount|rupees|rs\s*\d|settlement|clear/i.test(lower) && !entry.type) {
    entry.type = 'bill'
    entry.amount = entry.amount || 0
    entry.confidence = 30
  }

  if (!entry.type) return null

  entry.issues = []
  if (!entry.materialName && entry.type === 'material') entry.issues.push('Material name unclear')
  if (!entry.qty) entry.issues.push('Quantity unclear')
  if (!entry.amount && entry.type === 'material') entry.issues.push('Amount unclear')
  if (entry.confidence < 50) entry.issues.push('Low confidence match')

  return entry
}

// ── Parse receipt/challan text (manual entry / OCR simulation) ───────
export function parseChallanText(text) {
  const lines = text.split('\n').filter(l => l.trim())
  const records = []

  const vendorMatch = lines.find(l => /[A-Z][a-zA-Z\s]{3,25}(?:\s+(?:Traders|Stores|Suppliers|Cements|Steels|Traders|Enterprises|Co|Pvt|Ltd))/i.test(l))
  const dateMatch = lines.find(l => INDIAN_DATE_RE.test(l))
  const billMatch = lines.find(l => BILL_NO_RE.test(l))
  const vehicleMatch = lines.find(l => VEHICLE_RE.test(l))

  const vendor = vendorMatch ? vendorMatch.trim() : ''
  const date = dateMatch ? parseIndianDate(dateMatch) : new Date().toISOString().split('T')[0]
  const billNo = billMatch ? BILL_NO_RE.exec(billMatch)?.[1] : ''
  const vehicleNo = vehicleMatch ? VEHICLE_RE.exec(vehicleMatch)?.[1] : ''

  for (const line of lines) {
    for (const pat of MATERIAL_PATTERNS) {
      const m = line.toLowerCase().match(pat)
      if (m) {
        const qtyM = line.match(/(\d+[\.,]?\d*)\s*(bags?|bgs?|cft|cum|mt|kg|pcs?|tonnes?|nos?|brass?)/i)
        const rateM = line.match(/@\s*([\d,]+\.?\d*)/i)
        const amtM = line.match(/[\d,]+\.\d{2}/)

        records.push({
          id: `rec-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          type: 'material',
          date,
          materialName: m[0].replace(/[0-9]/g, '').trim(),
          qty: qtyM ? parseFloat(qtyM[1].replace(/,/g, '')) : 0,
          unit: qtyM?.[2]?.toLowerCase() || 'pcs',
          rate: rateM ? parseFloat(rateM[1].replace(/,/g, '')) : 0,
          amount: amtM ? parseFloat(amtM[0].replace(/,/g, '')) : 0,
          vendor,
          billNo,
          vehicleNo,
          confidence: 60,
          issues: !qtyM ? ['Quantity unclear'] : [],
        })
        break
      }
    }
  }

  return { type: 'receipt', data: records, headers: [], meta: { vendor, date, billNo, vehicleNo } }
}

// ── Simulated OCR for photo uploads ───────────────────────────────────
export function simulateOCR(imageFile) {
  // Simulate processing delay and return structured OCR result
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        confidence: 0.82 + Math.random() * 0.15,
        rawText: 'Simulated OCR extraction — connect to Tesseract.js or cloud OCR for real extraction',
        suggestedEntries: [
          {
            type: 'material',
            date: new Date().toISOString().split('T')[0],
            materialName: '[OCR: check image]',
            qty: 0,
            unit: 'bags',
            rate: 0,
            amount: 0,
            vendor: '[OCR: check image]',
            confidence: 50,
            issues: ['Manual verification required — OCR simulation'],
          }
        ]
      })
    }, 800)
  })
}

// ── Validate imported data ───────────────────────────────────────────
export function validateImport(data) {
  const valid = []
  const invalid = []
  const warnings = []

  for (const row of data) {
    const issues = [...(row.issues || [])]

    if (!row.date) issues.push('Missing date')
    if (!row.materialName && !row.workerName && row.type !== 'bill') issues.push('Missing name/description')
    if (row.qty <= 0 && row.type === 'material') issues.push('Quantity must be > 0')
    if (row.amount < 0) issues.push('Invalid amount')
    if (row.rate < 0) issues.push('Invalid rate')
    if (row.confidence < 40) warnings.push(`Low confidence: ${row.materialName || row.workerName || 'unknown'}`)

    if (issues.length > 0) {
      invalid.push({ ...row, issues })
    } else {
      valid.push(row)
    }
  }

  return { valid, invalid, warnings, stats: { total: data.length, valid: valid.length, invalid: invalid.length, warnings: warnings.length } }
}

// ── Smart merge with existing data ───────────────────────────────────
export function mergeWithExisting(newData, existingData = []) {
  const merged = []
  const skipped = []
  const conflicts = []

  const existingKeys = new Set(
    existingData.map(e => `${e.type}-${e.date}-${e.materialName || e.workerName || ''}-${e.qty || 0}-${e.billNo || ''}`.toLowerCase())
  )

  for (const row of newData) {
    const key = `${row.type}-${row.date}-${row.materialName || row.workerName || ''}-${row.qty || 0}-${row.billNo || ''}`.toLowerCase()

    if (existingKeys.has(key)) {
      skipped.push({ ...row, reason: 'Duplicate — already exists' })
      continue
    }

    // Check for partial conflicts (same date + name, different qty)
    const partialKey = `${row.type}-${row.date}-${row.materialName || row.workerName || ''}`.toLowerCase()
    const existingPartial = existingData.find(e =>
      `${e.type}-${e.date}-${e.materialName || e.workerName || ''}`.toLowerCase() === partialKey
    )

    if (existingPartial) {
      conflicts.push({
        existing: existingPartial,
        incoming: row,
        suggestion: 'Keep both or update existing with new data'
      })
    }

    merged.push(row)
  }

  return { merged, skipped, conflicts }
}

// ── Build site profile from imported data ─────────────────────────────
export function buildSiteProfile(data) {
  const profile = {
    siteName: '',
    floors: new Set(),
    vendors: new Set(),
    workers: new Set(),
    materials: new Set(),
    projectStartDate: null,
    projectEndEstimate: null,
    totalMaterialValue: 0,
    totalWorkerDays: 0,
    estimatedProgress: 0,
    projectType: 'residential',
    activePeriod: { start: null, end: null },
  }

  let minDate = null
  let maxDate = null
  let materialEntries = 0
  let attendanceEntries = 0

  for (const row of data) {
    if (row.date) {
      const d = new Date(row.date)
      if (!isNaN(d.getTime())) {
        if (!minDate || d < minDate) minDate = d
        if (!maxDate || d > maxDate) maxDate = d
      }
    }

    if (row.type === 'material') {
      materialEntries++
      profile.totalMaterialValue += row.amount || 0
      if (row.materialName) profile.materials.add(row.materialName)
      if (row.vendor) profile.vendors.add(row.vendor)
      if (row.floor) profile.floors.add(row.floor)
    }

    if (row.type === 'attendance') {
      attendanceEntries++
      if (row.workerName) profile.workers.add(row.workerName)
      if (row.present) profile.totalWorkerDays++
    }

    if (row.type === 'bill') {
      if (row.vendor) profile.vendors.add(row.vendor)
    }
  }

  profile.projectStartDate = minDate ? minDate.toISOString().split('T')[0] : null
  profile.projectEndEstimate = maxDate ? maxDate.toISOString().split('T')[0] : null
  profile.activePeriod = { start: profile.projectStartDate, end: profile.projectEndEstimate }
  profile.floors = Array.from(profile.floors)
  profile.vendors = Array.from(profile.vendors)
  profile.workers = Array.from(profile.workers)
  profile.materials = Array.from(profile.materials)
  profile.totalRecords = data.length

  // Estimate progress
  const days = maxDate && minDate ? Math.max(1, Math.ceil((maxDate - minDate) / (1000 * 60 * 60 * 24))) : 1
  profile.estimatedProgress = Math.min(95, Math.round((materialEntries / Math.max(1, days)) * 10))

  // Detect project type
  const matStr = data.map(r => (r.materialName || '').toLowerCase()).join(' ')
  if (/aac|block|brick|wall/i.test(matStr) && !/steel.*column|beam|slab/i.test(matStr)) {
    profile.projectType = 'residential'
  } else if (/bridge|flyover|road|highway|pcc|rcc|foundation/i.test(matStr)) {
    profile.projectType = 'commercial'
  } else if (/steel|column|beam|slab|high.?rise/i.test(matStr)) {
    profile.projectType = 'commercial'
  } else {
    profile.projectType = 'residential'
  }

  // Site name heuristic: use vendor name + location hints
  if (profile.vendors.length > 0) {
    profile.siteName = `${profile.vendors[0].split(' ')[0]} Site`
  }

  return profile
}

// ── Generate sample data for demo ────────────────────────────────────
export function generateSampleData() {
  const vendors = ['Lakshmi Cement Traders', 'Durga Steel Services', 'RK Suppliers', 'Sri Venkateshwara Sand', 'Ganesh Bricks', 'A1 Plumbing Supplies', 'Modern Electrical Co']
  const workers = ['Rajesh Kumar', 'Ravi Shetty', 'Manjunath', 'Suresh Babu', 'Prakash', 'Kumarswamy', 'Ganesh', 'Mahesh']
  const materials = [
    { name: 'OPC 53 Cement', unit: 'bags' },
    { name: 'TMT 12mm Steel', unit: 'kg' },
    { name: 'River Sand', unit: 'cft' },
    { name: '20mm Aggregate', unit: 'cft' },
    { name: 'Red Clay Bricks', unit: 'pcs' },
    { name: 'AAC Blocks', unit: 'pcs' },
    { name: 'UPVC Pipe 110mm', unit: 'pcs' },
    { name: 'Emulsion Paint', unit: 'litre' },
  ]
  const floors = ['Foundation', '1st Floor', '2nd Floor', '3rd Floor', '4th Floor']

  const materialsData = []
  const attendanceData = []
  const startDate = new Date()
  startDate.setDate(startDate.getDate() - 60)

  for (let d = 0; d < 60; d++) {
    const date = new Date(startDate)
    date.setDate(date.getDate() + d)
    const dateStr = date.toISOString().split('T')[0]
    const dayOfWeek = date.getDay()
    if (dayOfWeek === 0) continue

    // 70% chance of material delivery
    if (Math.random() > 0.3) {
      const mat = materials[Math.floor(Math.random() * materials.length)]
      const vendor = vendors[Math.floor(Math.random() * vendors.length)]
      const floor = floors[Math.floor(Math.random() * floors.length)]
      const qty = mat.unit === 'kg' ? Math.floor(Math.random() * 500) + 50 : mat.unit === 'bags' ? Math.floor(Math.random() * 20) + 5 : Math.floor(Math.random() * 50) + 10
      const rate = mat.unit === 'kg' ? Math.floor(Math.random() * 20) + 40 : mat.unit === 'bags' ? Math.floor(Math.random() * 100) + 350 : Math.floor(Math.random() * 30) + 40

      materialsData.push({
        id: `mat-${d}`,
        type: 'material',
        date: dateStr,
        materialName: mat.name,
        qty,
        unit: mat.unit,
        rate,
        amount: Math.round(qty * rate),
        vendor,
        floor,
        billNo: `BL-${20250001 + d}`,
        vehicleNo: `KA${String(Math.floor(Math.random() * 99)).padStart(2, '0')}${String.fromCharCode(65 + Math.floor(Math.random() * 26))}${String(Math.floor(Math.random() * 9999)).padStart(4, '0')}`,
        confidence: 80 + Math.floor(Math.random() * 20),
        issues: [],
      })
    }

    // Attendance
    workers.forEach(w => {
      if (Math.random() > 0.15) {
        attendanceData.push({
          id: `att-${d}-${w}`,
          type: 'attendance',
          date: dateStr,
          workerName: w,
          present: true,
          otHours: Math.random() > 0.7 ? Math.floor(Math.random() * 2) : 0,
          dailyWage: Math.floor(Math.random() * 200) + 400,
          skill: 'general',
          confidence: 95,
          issues: [],
        })
      }
    })
  }

  return { materials: materialsData, attendance: attendanceData, vendors, workers, floors, materials: materials.map(m => m.name) }
}

// ── Generate sample WhatsApp messages ────────────────────────────────
export function generateSampleWhatsApp() {
  const msgs = [
    { date: '15-01-2025', time: '09:30 AM', sender: 'Ravi Kumar', text: 'Cement 50 bags needed urgently for 3rd floor slab' },
    { date: '15-01-2025', time: '10:15 AM', sender: 'Manjunath', text: 'Steel 10mm 2 tonne delivery arrived today' },
    { date: '16-01-2025', time: '08:45 AM', sender: 'Storekeeper', text: 'Bill no 2341 amount 18500 from Durga Steel Services' },
    { date: '16-01-2025', time: '11:20 AM', sender: 'Rajesh', text: 'River sand 15 cft required for plastering 2nd floor' },
    { date: '17-01-2025', time: '07:30 AM', sender: 'Suresh', text: 'Today 18 workers present, 2 absent' },
    { date: '17-01-2025', time: '09:00 AM', sender: 'Manjunath', text: 'Delivery arrived 20mm aggregate 10 cft from RK Suppliers' },
    { date: '18-01-2025', time: '08:00 AM', sender: 'Ravi Kumar', text: 'Payment done 25000 to Lakshmi Cement last week bill' },
    { date: '18-01-2025', time: '10:30 AM', sender: 'Storekeeper', text: 'Red bricks 1000 pcs ordered for boundary wall' },
    { date: '19-01-2025', time: '09:15 AM', sender: 'Rajesh', text: 'AAC Blocks 50 pcs needed for partition wall 4th floor' },
    { date: '20-01-2025', time: '08:30 AM', sender: 'Suresh', text: 'Rajesh absent today, please arrange replacement' },
  ]

  return msgs.map(m => `[${m.date}, ${m.time}] ${m.sender}: ${m.text}`).join('\n')
}
