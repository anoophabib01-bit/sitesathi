// ═══════════════════════════════════════════════════════════════════
//  SITESATHI — SHARED WHATSAPP COMMAND PARSER
//  Pure module: no env, no DB, no DOM. Safe to import from:
//   • Supabase Edge Function (supabase/functions/whatsapp-webhook)
//   • In-app Field Simulator (src/components/WhatsAppBot.jsx)
//  Single source of truth — never fork this logic.
// ═══════════════════════════════════════════════════════════════════

// ── Material dictionary (fuzzy match, English + Hinglish) ──────────
export const MATERIAL_ALIASES = {
  cement: ['cement', 'siment', 'opc', 'ppc', '53 grade', 'सीमेंट'],
  steel: ['steel', 'iron', 'स्टील', 'rod', 'rebar', 'tmt', 'bar', 'लोहा'],
  sand: ['sand', 'सैंड', 'रेत', 'msand', 'm-sand', 'manufactured sand', 'river sand'],
  aggregate: ['aggregate', 'ऐग्रीगेट', 'ग्रैवल', 'stone', '20mm', '40mm', 'bajri'],
  bricks: ['bricks', 'ईंट', 'brick', 'block'],
  tiles: ['tiles', 'टाइल', 'ceramic', 'vitrified', 'marble'],
  paint: ['paint', 'पेंट', 'primer', 'putty'],
  water: ['water', 'पानी', 'tanker'],
  electrical: ['electrical', 'wire', 'pipe', 'fitting', 'बिजली', 'cable'],
  plumbing: ['plumbing', 'tap', 'नल', 'पाइप'],
  timber: ['timber', 'wood', 'लकड़ी', 'ply', 'plywood'],
  hardware: ['hardware', 'हार्डवेयर', 'nut', 'bolt', 'screw'],
}

export function resolveMaterialName(input) {
  const lower = String(input || '').toLowerCase()
  for (const [name, aliases] of Object.entries(MATERIAL_ALIASES)) {
    if (aliases.some((a) => lower.includes(a))) return name
  }
  return input
}

// "50 bags" / "5 tonne" / "100 kg" / bare number
export function extractQty(text) {
  const bagMatch = text.match(/(\d+)\s*bags?/i)
  if (bagMatch) return { qty: parseInt(bagMatch[1], 10), unit: 'bags' }
  const tonneMatch = text.match(/(\d+)\s*tonnes?/i)
  if (tonneMatch) return { qty: parseInt(tonneMatch[1], 10), unit: 'tonnes' }
  const kgMatch = text.match(/(\d+)\s*kg/i)
  if (kgMatch) return { qty: parseInt(kgMatch[1], 10), unit: 'kg' }
  const numMatch = text.match(/\d+/)
  if (numMatch) return { qty: parseInt(numMatch[0], 10), unit: 'units' }
  return null
}

// Indian vehicle number pattern: KA-01-AB-1234 / KA01AB1234
export function extractVehicle(text) {
  const match = text.match(/[A-Z]{2}[\s\-]?\d{1,2}[\s\-]?[A-Z]{1,2}[\s\-]?\d{1,4}/)
  return match ? match[0] : null
}

// "5th floor" / "5 फ्लोर" / "2nd मंजिल"
export function extractFloor(text) {
  const floorMatch = text.match(/(\d)(?:st|nd|rd|th)?\s*(?:floor|फ्लोर|मंजिल)/i)
  if (floorMatch) {
    const n = parseInt(floorMatch[1], 10)
    return `${n}${['st', 'nd', 'rd', 'th'][Math.min(n - 1, 3)] || 'th'} Floor`
  }
  const numFloor = text.match(/(\d)\s*(?:floor|फ्लोर)/i)
  if (numFloor) return `${numFloor[1]}th Floor`
  return null
}

// First capitalized word that isn't a known command word → worker name
const NAME_STOP_WORDS = new Set([
  'Attendance', 'Delivery', 'Status', 'Summary', 'Help', 'Balance',
  'Bill', 'Need', 'Cement', 'Steel', 'Sand', 'Today', 'Present', 'Absent',
  'Approved', 'Urgent', 'Bags', 'Delivered', 'Arrived', 'From', 'The',
])

export function extractWorkerName(text) {
  const words = String(text || '').split(/\s+/).filter((w) => w.length > 2 && !NAME_STOP_WORDS.has(w))
  const name = words.find((w) => /^[A-Z]/.test(w) && isNaN(Number(w)))
  return name || null
}

// ── Hindi / Hinglish keyword maps ──────────────────────────────────
const KW = {
  help: ['help', '?', 'मदद', 'सहायता', 'कैसे', 'उपयोग'],
  attendanceCmd: ['attendance', 'upasthiti', 'hajiri', 'हाज़िरी', 'उपस्थिति'],
  attendanceKw: ['present', 'हाज़िर', 'आया', 'आए', 'आ गए', 'absent', 'नहीं आया'],
  deliveryKw: ['delivered', 'arrived', 'आ गया', 'पहुंचा', 'चैलान', 'चलान'],
  requestKw: ['need', 'needed', 'urgent', 'चाहिए', 'ज़रूरत', 'ज़रूर', 'मैटेरियल', 'सीमेंट', 'स्टील'],
  statusKw: ['status', 'summary', 'आज का', 'क्या हुआ', 'हाल', 'today'],
  billKw: ['bill', 'बिल', 'भुगतान', 'payment', 'पेमेंट'],
  balanceKw: ['balance', 'बैलेंस', 'पैसा', 'कितना', 'पेंडिंग', 'pending'],
  advanceKw: ['advance', 'एडवांस', 'क़िस्त', 'किस्त'],
}

const WORKER_ROLE_RE = '(mason|helper|carpenter|plumber|electrician|painter|laborer|labour|worker|बाबू|मजदूर|बैंडर|steel_fixer|helper_mason|female_helper|watchman|driver)'

// ═══════════════════════════════════════════════════════════════════
//  MAIN PARSER
// ═══════════════════════════════════════════════════════════════════
/**
 * parseBotCommand(text) → { action, params }
 * Pure: no side effects, no I/O. Shared by the edge function and the
 * in-app Field Simulator.
 */
export function parseBotCommand(text) {
  const raw = String(text || '').trim()
  const lower = raw.toLowerCase()

  // ── Help ──
  if (/^(help|\?|मदद|सहायता|कैसे|उपयोग)$/i.test(lower)) {
    return { action: 'help', params: {} }
  }

  // ── Worker self-service: "my attendance" ──
  if (/my\s+attendance|मेरी\s+(हाज़िरी|उपस्थिति)/i.test(lower)) {
    return { action: 'worker_attendance', params: {} }
  }

  // ── Approve / Reject (exact) ──
  if (/^(approve|approved|yes|हां|हाँ|ok|ठीक|सही|confirm)$/i.test(lower)) {
    return { action: 'approve', params: {} }
  }
  if (/^(reject|rejected|no|नहीं|रद्द|cancel)$/i.test(lower)) {
    return { action: 'reject', params: {} }
  }

  // ── Attendance ──
  const isAttendance =
    KW.attendanceCmd.some((kw) => lower.includes(kw)) ||
    KW.attendanceKw.some((kw) => lower.includes(kw)) ||
    new RegExp(`^\\d+\\s+(?:${WORKER_ROLE_RE})\\b`, 'i').test(lower) ||
    new RegExp(`^${WORKER_ROLE_RE}\\s*\\d+`, 'i').test(lower)

  if (isAttendance) {
    // Pattern: "12 mason 20 helper 4 carpenter" — categorized counts
    const records = []
    const tokens = lower.split(/\s+/)
    for (let i = 0; i < tokens.length - 1; i++) {
      const num = parseInt(tokens[i], 10)
      if (!isNaN(num) && new RegExp(WORKER_ROLE_RE, 'i').test(tokens[i + 1])) {
        records.push({ role: tokens[i + 1].replace(/s$/, ''), count: num })
        i++
      }
    }
    if (records.length > 0) {
      return { action: 'attendance_log', params: { records } }
    }
    // Pattern: "36 workers present" / "36 मजदूर आए"
    const totalMatch = lower.match(/(\d+)\s*(?:workers?|कामगार|मजदूर|बाबू)\s*(?:present|हाज़िर|हाज़िरी|आए|आ गए)/i)
    if (totalMatch) {
      return { action: 'attendance_total', params: { count: parseInt(totalMatch[1], 10) } }
    }
    // Pattern: "Rajesh absent today" / "Rajesh नहीं आया"
    const absentMatch = raw.match(/([A-Za-z]+)\s+(?:absent|नहीं आया|नहीं)/i)
    if (absentMatch) {
      return { action: 'attendance_absent', params: { name: absentMatch[1] } }
    }
    // Plain "Attendance" → today's summary
    return { action: 'attendance_summary', params: {} }
  }

  // ── Material request (checked before delivery: "cement 50 bags needed") ──
  if (KW.requestKw.some((kw) => lower.includes(kw))) {
    const qty = extractQty(raw)
    const material = resolveMaterialName(raw)
    if (qty || material !== raw) {
      return {
        action: 'material_request',
        params: {
          material,
          quantity: qty?.qty || 0,
          unit: qty?.unit || 'units',
          floor: extractFloor(raw),
          priority: /urgent|ज़रूर|जल्द|तुरंत|अभी/i.test(raw) ? 'urgent' : 'normal',
        },
      }
    }
  }

  // ── Delivery ──
  if (KW.deliveryKw.some((kw) => lower.includes(kw)) || (/\bbags?\b/i.test(lower) && /\d/.test(lower))) {
    // "4 bags torn" / "2 damaged" / "खराब"
    if (/torn|दाग|damage|खराब|shortage/i.test(lower) && extractQty(raw)) {
      return { action: 'shortage_log', params: { quantity: extractQty(raw)?.qty || 0 } }
    }
    const qty = extractQty(raw)
    return {
      action: 'delivery_log',
      params: {
        material: resolveMaterialName(raw),
        quantity: qty?.qty || 0,
        unit: qty?.unit || 'bags',
        vehicle: extractVehicle(raw),
      },
    }
  }

  // ── Status / summary ──
  if (KW.statusKw.some((kw) => lower.includes(kw))) {
    return { action: 'status', params: { brief: /^(summary|सारांश)$/i.test(lower) } }
  }

  // ── Bills ──
  if (KW.billKw.some((kw) => lower.includes(kw))) {
    const billMatch = lower.match(/bill\s*#?\s*(\d+)/i)
    if (billMatch) return { action: 'bill_detail', params: { billId: billMatch[1] } }
    return { action: 'bill_summary', params: {} }
  }

  // ── Worker balance ──
  if (KW.balanceKw.some((kw) => lower.includes(kw))) {
    return { action: 'worker_balance', params: {} }
  }

  // ── Advance request ──
  if (KW.advanceKw.some((kw) => lower.includes(kw))) {
    return { action: 'advance_request', params: { amount: extractQty(raw)?.qty || 0 } }
  }

  // ── Delivery summary via plain word ──
  if (/^(delivery|deliveries|डिलीवरी)$/i.test(lower)) {
    return { action: 'delivery_summary', params: {} }
  }

  // ── Default ──
  return { action: 'unknown', params: { text: raw } }
}
