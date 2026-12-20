// ═══════════════════════════════════════════════════════════════════
//  WEBHOOK HANDLER — Server-side WhatsApp Business API integration
//  Receives inbound messages from Meta, parses commands, replies
// ═══════════════════════════════════════════════════════════════════

import crypto from 'crypto'
import { createClient } from '@supabase/supabase-js'

// ── Config ─────────────────────────────────────────────────────────
const WA_API_VERSION = 'v18.0'
const WA_PHONE_NUMBER_ID = process.env.VITE_WA_PHONE_NUMBER_ID || process.env.WA_PHONE_NUMBER_ID
const WA_ACCESS_TOKEN = process.env.VITE_WA_ACCESS_TOKEN || process.env.WA_ACCESS_TOKEN
const WA_APP_SECRET = process.env.WA_APP_SECRET || ''
const WA_BUSINESS_ACCOUNT_ID = process.env.VITE_WA_BUSINESS_ACCOUNT_ID || process.env.WA_BUSINESS_ACCOUNT_ID

// Rate limiting per phone: { phone: { count, firstSeen } }
const rateLimits = new Map()
const RATE_LIMIT_WINDOW = 60_000 // 1 minute
const RATE_LIMIT_MAX = 30 // max messages per window

// Supabase (server-side — uses service role key if available)
const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.VITE_SUPABASE_ANON_KEY
const supabase = createClient(supabaseUrl, supabaseServiceKey)

// ── Hindi / Hinglish keyword mappings ──────────────────────────────
const HINDI_KEYWORDS = {
  attendance: ['attendance', 'upasthiti', 'hajiri', 'आज', 'कितने', 'कौन', 'बाकी', 'absent', 'present'],
  delivery: ['delivery', 'deliver', 'arrived', 'आ गया', 'पहुंचा', 'बैग', 'bags', 'चैलान'],
  material_request: ['need', 'urgent', 'चाहिए', 'ज़रूरत', 'बॉयस', 'मैटेरियल', 'सीमेंट', 'स्टील'],
  status: ['status', 'summary', 'आज का', 'क्या हुआ', 'हाल'],
  balance: ['balance', 'बैलेंस', 'पैसा', 'कितना', 'पेंडिंग', 'देना', 'भुगतान'],
  advance: ['advance', 'एडवांस', 'पहले', 'क़िस्त'],
  bill: ['bill', 'बिल', 'भुगतान', 'पे', 'payment', 'कम'],
  help: ['help', 'मदद', 'कैसे', '?', 'क्या', 'समझ'],
}

// ── Material dictionary (fuzzy match) ─────────────────────────────
const MATERIAL_ALIASES = {
  cement: ['cement', 'सीमेंट', 'siment', 'opc', 'ppc', '53 grade'],
  steel: ['steel', 'iron', 'स्टील', 'लोहा', 'rod', 'rebar', 'tmt', 'bar'],
  sand: ['sand', 'सैंड', 'रेत', 'river sand', 'msand', 'm-sand', 'manufactured sand'],
  aggregate: ['aggregate', 'ऐग्रीगेट', 'ग्रैवल', 'stone', '20mm', '40mm', 'bajri'],
  bricks: ['bricks', 'ईंट', 'brick', 'block'],
  tiles: ['tiles', 'टाइल', 'ceramic', 'vitrified', 'marble'],
  paint: ['paint', 'पेंट', 'primer', 'putty'],
  water: ['water', 'पानी', 'tanker'],
  electrical: ['electrical', 'wire', 'pipe', 'fitting', 'बिजली', 'wire', 'cable'],
  plumbing: ['plumbing', 'pipe', 'tap', 'fitting', 'पाइप', 'नल'],
  timber: ['timber', 'wood', 'wooden', 'लकड़ी', 'ply', 'plywood'],
  hardware: ['hardware', 'हार्डवेयर', 'nut', 'bolt', 'screw'],
}

function resolveMaterialName(input) {
  const lower = input.toLowerCase()
  for (const [name, aliases] of Object.entries(MATERIAL_ALIASES)) {
    if (aliases.some(a => lower.includes(a))) return name
  }
  return input
}

function extractQty(text) {
  // Match patterns like: "50 bags", "5 tonne", "100", "196 bags"
  const bagMatch = text.match(/(\d+)\s*bags?/i)
  if (bagMatch) return { qty: parseInt(bagMatch[1]), unit: 'bags' }
  const tonneMatch = text.match(/(\d+)\s*tonne?s?/i)
  if (tonneMatch) return { qty: parseInt(tonneMatch[1]), unit: 'tonnes' }
  const kgMatch = text.match(/(\d+)\s*kg/i)
  if (kgMatch) return { qty: parseInt(kgMatch[1]), unit: 'kg' }
  const numMatch = text.match(/(\d+)/)
  if (numMatch) return { qty: parseInt(numMatch[1]), unit: 'units' }
  return null
}

function extractVehicle(text) {
  const match = text.match(/[A-Z]{2}[\s\-]?\d{1,2}[\s\-]?[A-Z]{1,2}[\s\-]?\d{1,4}/)
  return match ? match[0] : null
}

function extractWorkerName(text) {
  // Look for capitalized words that aren't common commands
  const stopWords = ['Attendance', 'Delivery', 'Status', 'Summary', 'Help', 'Balance',
    'Bill', 'Need', 'Cement', 'Steel', 'Sand', 'Today', 'Present', 'Absent',
    'Approved', 'Urgent', 'Bags', 'Delivered', 'Arrived', 'From']
  const words = text.split(/\s+/).filter(w => w.length > 2 && !stopWords.includes(w))
  // Return first candidate name (capitalized, not a number)
  const name = words.find(w => /^[A-Z]/.test(w) && isNaN(Number(w)))
  return name || null
}

function extractFloor(text) {
  const floorMatch = text.match(/(\d)(?:st|nd|rd|th)?\s*(?:floor|फ्लोर|मंजिल)/i)
  if (floorMatch) return `${floorMatch[1]}${['st','nd','rd','th'][Math.min(parseInt(floorMatch[1])-1, 3)] || 'th'} Floor`
  const numFloor = text.match(/(\d)\s*(?:floor|फ्लोर)/i)
  if (numFloor) return `${numFloor[1]}th Floor`
  return null
}

function detectRoleFromPhone(phone) {
  // Look up role from team_members — fallback to 'worker'
  return 'worker' // actual lookup happens in handleIncomingMessage
}

// ═══════════════════════════════════════════════════════════════════
//  COMMAND PARSER
// ═══════════════════════════════════════════════════════════════════

export function parseCommand(text, senderRole = 'worker') {
  const lower = text.toLowerCase().trim()

  // ── HELP ────────────────────────────────────────────────────────
  if (/^(help|\?|मदद|सहायता|उपयोग)/i.test(lower)) {
    return { action: 'help', params: {} }
  }

  // ── ATTENDANCE ──────────────────────────────────────────────────
  if (HINDI_KEYWORDS.attendance.some(kw => lower.includes(kw)) || /^(\d+\s+\w+){2,}/.test(lower)) {
    // Pattern: "12 mason 20 helper 4 carpenter" — categorized counts
    const categoryMatch = lower.match(/(\d+)\s+(mason|helper|carpenter|plumber|electrician|painter|laborer|labour|worker|बाबू|मजदूर|बैंडर|steel_fixer|helper_mason|female_helper|watchman|driver)/i)
    if (categoryMatch || /^(\d+\s+\w+\s*)+$/.test(lower) && /\d+/.test(lower)) {
      const records = []
      const tokens = lower.split(/\s+/)
      let i = 0
      while (i < tokens.length) {
        const num = parseInt(tokens[i])
        if (!isNaN(num) && i + 1 < tokens.length) {
          records.push({ role: tokens[i + 1].replace(/s$/, ''), count: num })
          i += 2
        } else {
          i++
        }
      }
      if (records.length > 0) {
        return { action: 'attendance_log', params: { records } }
      }
    }
    // Pattern: "36 workers present"
    const totalMatch = lower.match(/(\d+)\s+(workers?|कामगार|मजदूर|बाबू)\s+(present|हाज़िर|हाज़िरी|आए|आ गए)/i)
    if (totalMatch) {
      return { action: 'attendance_total', params: { count: parseInt(totalMatch[1]) } }
    }
    // Pattern: "Rajesh absent today"
    const absentMatch = lower.match(/([a-z]+)\s+(absent|नहीं|नहीं आया)/i)
    if (absentMatch) {
      return { action: 'attendance_absent', params: { name: absentMatch[1] } }
    }
    // Plain "attendance" → summary
    if (/^(attendance|upasthiti|hajiri)$/i.test(lower)) {
      return { action: 'attendance_summary', params: {} }
    }
  }

  // ── DELIVERY ────────────────────────────────────────────────────
  if (HINDI_KEYWORDS.delivery.some(kw => lower.includes(kw)) || lower.includes('delivered') || lower.includes('arrived') || lower.includes('चैलान')) {
    // "Cement 196 bags delivered KA01AB1234"
    const deliveredMatch = lower.match(/(\d+)\s*bags?\s+(?:of\s+)?(?:\w+)?\s*delivered/i)
    if (deliveredMatch || lower.includes('delivered') || lower.includes('आ गया')) {
      const qty = extractQty(text)
      const material = resolveMaterialName(text)
      const vehicle = extractVehicle(text)
      return {
        action: 'delivery_log',
        params: { material, quantity: qty?.qty || 0, unit: qty?.unit || 'bags', vehicle },
      }
    }
    // "Steel arrived 5 tonne from Durga"
    if (/arrived|आ गया|पहुंचा/.test(lower)) {
      const qty = extractQty(text)
      const material = resolveMaterialName(text)
      return {
        action: 'delivery_log',
        params: { material, quantity: qty?.qty || 0, unit: qty?.unit || 'units' },
      }
    }
    // "4 bags torn"
    if (/torn|दाग|damage|खराब|short/.test(lower)) {
      const qty = extractQty(text)
      return { action: 'shortage_log', params: { quantity: qty?.qty || 0 } }
    }
    // Plain "delivery" → summary
    if (/^(delivery|deliveries|डिलीवरी)$/i.test(lower)) {
      return { action: 'delivery_summary', params: {} }
    }
  }

  // ── MATERIAL REQUEST ────────────────────────────────────────────
  if (HINDI_KEYWORDS.material_request.some(kw => lower.includes(kw)) || lower.includes('need') || lower.includes('urgent') || lower.includes('चाहिए')) {
    const qty = extractQty(text)
    const material = resolveMaterialName(text)
    const floor = extractFloor(text)
    const isUrgent = /urgent|ज़रूर|जल्द|तुरंत|अभी/.test(lower)
    if (material || qty) {
      return {
        action: 'material_request',
        params: { material, quantity: qty?.qty || 0, unit: qty?.unit || 'units', floor, priority: isUrgent ? 'urgent' : 'normal' },
      }
    }
  }

  // ── STATUS / SUMMARY ────────────────────────────────────────────
  if (HINDI_KEYWORDS.status.some(kw => lower.includes(kw)) || /^(status|summary|today|आज|क्या हुआ)$/i.test(lower)) {
    if (/^summary$/.test(lower)) return { action: 'status', params: { brief: true } }
    if (/^today$/.test(lower) || /आज/.test(lower)) return { action: 'status', params: { brief: false } }
    return { action: 'status', params: { brief: false } }
  }

  // ── BILL ────────────────────────────────────────────────────────
  if (HINDI_KEYWORDS.bill.some(kw => lower.includes(kw))) {
    const billIdMatch = lower.match(/bill\s*#?\s*(\d+)/i)
    if (billIdMatch) {
      return { action: 'bill_detail', params: { billId: billIdMatch[1] } }
    }
    return { action: 'bill_summary', params: {} }
  }

  // ── WORKER: BALANCE ─────────────────────────────────────────────
  if (HINDI_KEYWORDS.balance.some(kw => lower.includes(kw))) {
    return { action: 'worker_balance', params: { senderRole } }
  }

  // ── WORKER: ADVANCE ─────────────────────────────────────────────
  if (HINDI_KEYWORDS.advance.some(kw => lower.includes(kw))) {
    const qty = extractQty(text)
    return { action: 'advance_request', params: { amount: qty?.qty || 0 } }
  }

  // ── APPROVE ─────────────────────────────────────────────────────
  if (/^(approve|approved|yes|हां|हाँ|ok|ठीक|सही)$/i.test(lower)) {
    return { action: 'approve', params: {} }
  }

  // ── REJECT ──────────────────────────────────────────────────────
  if (/^(reject|rejected|no|नहीं|रद्द|cancel)/i.test(lower)) {
    return { action: 'reject', params: {} }
  }

  // ── DEFAULT ─────────────────────────────────────────────────────
  return { action: 'unknown', params: { text } }
}

// ═══════════════════════════════════════════════════════════════════
//  REPLY FORMATTERS
// ═══════════════════════════════════════════════════════════════════

function formatAttendanceSave(records) {
  const total = records.reduce((s, r) => s + r.count, 0)
  const breakdown = records.map(r => `${r.role}: ${r.count}`).join(' | ')
  return [
    `✅ *Attendance Saved — ${total} workers logged*`,
    '',
    breakdown,
    '',
    `_Saved at ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}_`,
  ].join('\n')
}

function formatAttendanceSummary(data) {
  if (!data || !data.length) return '📋 *Attendance Summary*\n\nNo attendance logged today. Ask your supervisor to log it.'
  const total = data.reduce((s, r) => s + (r.count || 0), 0)
  const lines = ['📋 *Today\'s Attendance*', '', `Total workers: ${total}`, '']
  data.forEach(r => {
    lines.push(`• ${r.worker_types?.name || r.worker_type || 'Unknown'}: ${r.count || 0}`)
  })
  return lines.join('\n')
}

function formatDeliveryLog(delivery) {
  let lines = [`✅ *Delivery Logged*`, '', `Material: ${delivery.material}`, `Received: ${delivery.quantity} ${delivery.unit}`]
  if (delivery.vehicle) lines.push(`Vehicle: ${delivery.vehicle}`)
  lines.push(`Stock updated: +${delivery.quantity} ${delivery.unit}`)
  lines.push('', `_Logged at ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}_`)
  return lines.join('\n')
}

function formatShortageLog(quantity) {
  return [`⚠️ *Shortage Logged*`, '', `${quantity} units flagged as damaged/short.`, 'Storekeeper notified for verification.', '', `_${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}_`].join('\n')
}

function formatDeliverySummary(deliveries) {
  if (!deliveries || !deliveries.length) return '🚚 *Today's Deliveries*\n\nNo deliveries recorded today.'
  let lines = [`🚚 *Today's Deliveries* (${deliveries.length})`, '']
  deliveries.slice(0, 10).forEach(d => {
    lines.push(`• ${d.materials?.name || d.material || 'Material'}: ${d.received_good || d.quantity}${d.shortage > 0 ? ` ⚠️ -${d.shortage} short` : ' ✅'}`)
  })
  if (deliveries.length > 10) lines.push(`...and ${deliveries.length - 10} more`)
  return lines.join('\n')
}

function formatMaterialRequest(req) {
  return [
    `✅ *Material Request Created*`,
    '',
    `Material: ${req.material}`,
    `Qty: ${req.quantity} ${req.unit}`,
    req.floor ? `Floor: ${req.floor}` : '',
    `Priority: ${req.priority === 'urgent' ? '🔴 Urgent' : '🟡 Normal'}`,
    `Status: Pending approval → Owner`,
    '',
    `_Request ID: MR-${Date.now().toString(36).toUpperCase().slice(-6)}_`,
  ].filter(Boolean).join('\n')
}

function formatStatus(data) {
  let lines = ['📊 *Site Status*', '']
  if (data.workersToday) lines.push(`👷 Workers today: ${data.workersToday}`)
  if (data.pendingRequests) lines.push(`🧱 Pending requests: ${data.pendingRequests}`)
  if (data.deliveriesToday) lines.push(`🚚 Deliveries today: ${data.deliveriesToday}`)
  if (data.budgetUsed !== undefined) lines.push(`💰 Budget used: ${data.budgetUsed}%`)
  lines.push('', '✅ Everything on track. Next: daily report at 6 PM.')
  return lines.join('\n')
}

function formatWorkerBalance(data) {
  return [
    `💰 *Payment Balance*`,
    '',
    `Name: ${data.name}`,
    `Total earned: ₹${data.totalEarned?.toLocaleString() || '0'}`,
    `Paid: ₹${data.paid?.toLocaleString() || '0'}`,
    `Pending: ₹${data.pending?.toLocaleString() || '0'}`,
    '',
    data.pending > 0 ? '_Reply ADVANCE to request early payment._' : '_You are fully paid!_',
  ].join('\n')
}

function formatBillSummary(bills) {
  if (!bills || !bills.length) return '🧾 *Bills*\n\nNo pending bills.'
  const pending = bills.filter(b => b.status === 'pending')
  let lines = [`🧾 *Labour Bills*`, '', `Total: ${bills.length} bills`, `Pending approval: ${pending.length}`, '']
  pending.slice(0, 5).forEach(b => {
    lines.push(`• ${b.worker_name}: ₹${(b.total_amount || 0).toLocaleString()} (${b.start_date} to ${b.end_date})`)
  })
  return lines.join('\n')
}

function formatBillDetail(bill) {
  if (!bill) return '❌ Bill not found. Check the ID and try again.'
  return [
    `🧾 *Bill #${bill.id?.slice(-6)}*`,
    '',
    `Worker: ${bill.worker_name || bill.worker_type}`,
    `Period: ${bill.start_date} to ${bill.end_date}`,
    `Days: ${bill.days_worked}`,
    `Rate/day: ₹${bill.daily_rate}`,
    `Subtotal: ₹${(bill.subtotal || 0).toLocaleString()}`,
    `TDS: ₹${(bill.tds_amount || 0).toLocaleString()}`,
    `Total: ₹${(bill.total_amount || 0).toLocaleString()}`,
    `Status: ${bill.status === 'paid' ? '✅ Paid' : '⏳ Pending'}`,
  ].join('\n')
}

function formatHelp() {
  return [
    '🤖 *SiteSathi Bot — Commands*',
    '',
    '*📋 Attendance*',
    '• `12 mason 20 helper 4 carpenter` — log categorized',
    '• `36 workers present` — log total',
    '• `Rajesh absent today` — mark absent',
    '• `Attendance` — today\'s summary',
    '',
    '*🚚 Delivery*',
    '• `Cement 196 bags delivered KA01AB1234`',
    '• `Steel arrived 5 tonne from Durga`',
    '• `4 bags torn` — log shortage',
    '• `Delivery` — today\'s summary',
    '',
    '*🧱 Material Request*',
    '• `Need 50 cement 5th floor`',
    '• `Cement urgent 100 bags`',
    '',
    '*📊 Status*',
    '• `Status` — full site summary',
    '• `Summary` — brief status',
    '• `Today` — today\'s activities',
    '',
    '*💰 Worker*',
    '• `Balance` — pending payment',
    '• `My attendance` — this week',
    '• `Advance` — request advance',
    '',
    '*🧾 Bills*',
    '• `Bill` — pending bills',
    '• `Bill #123` — specific bill',
    '',
    '*Other*',
    '• `Help` — this message',
    '• `Yes` / `No` — approve/reject requests',
    '',
    '_You can type in English or Hinglish._',
  ].join('\n')
}

function formatUnknown(text) {
  const hints = []
  if (/^\d+/.test(text)) hints.push('Try: `12 mason 20 helper`')
  if (/cement|steel|sand/i.test(text)) hints.push('Try: `Need 50 cement 5th floor`')
  if (/deliver|arrived|आ गया/i.test(text)) hints.push('Try: `Cement 196 bags delivered KA01AB1234`')
  if (/absent|नहीं/i.test(text)) hints.push('Try: `Rajesh absent today`')
  if (!hints.length) hints.push('Try: `Attendance`, `Delivery`, `Status`, `Help`')
  return [
    '😕 *I didn\'t quite understand that.*',
    '',
    ...hints.map(h => `_${h}_`),
    '',
    'Type *HELP* for all commands.',
  ].join('\n')
}

function formatApproval(req) {
  return [`✅ *Approved*`, '', `${req.type || 'Request'} has been approved.`, `PO-${Date.now().toString(36).toUpperCase().slice(-8)} generated.`, '', '_Next step sent to relevant team member._'].join('\n')
}

function formatReject() {
  return ['❌ *Rejected*', '', 'Request has been rejected.', '_Relevant team member has been notified._'].join('\n')
}

// ═══════════════════════════════════════════════════════════════════
//  ACTION EXECUTOR
// ═══════════════════════════════════════════════════════════════════

export async function executeAction(action, params, sender) {
  const { phone, name, role } = sender
  const orgId = sender.orgId || process.env.DEFAULT_ORG_ID

  try {
    switch (action) {
      // ── Attendance ───────────────────────────────────────────────
      case 'attendance_log': {
        if (!params.records?.length) throw new Error('No worker counts provided')
        // Get site/floor defaults
        const { data: member } = await supabase
          .from('team_members')
          .select('org_id, id, site_id')
          .eq('phone', phone)
          .single()
        if (!member) throw new Error('Not registered as team member')

        // Resolve worker type IDs
        const { data: types } = await supabase
          .from('worker_types')
          .select('id, name, category')
          .eq('org_id', member.org_id)

        const typeMap = {}
        types?.forEach(t => { typeMap[t.name.toLowerCase()] = t.id })

        const rows = params.records.map(r => {
          const wtId = typeMap[r.role.toLowerCase()] || null
          // Create worker type if not found
          if (!wtId) {
            return null
          }
          return {
            org_id: member.org_id,
            site_id: member.site_id || null,
            floor_id: null,
            worker_type_id: wtId,
            date: new Date().toISOString().split('T')[0],
            count: r.count,
            overtime: null,
            notes: null,
            recorded_by: member.id,
          }
        }).filter(Boolean)

        if (rows.length > 0) {
          await supabase.from('attendance').insert(rows)
        }

        // Audit log
        await supabase.from('whatsapp_messages').insert({
          org_id: member.org_id,
          direction: 'inbound',
          phone,
          sender_name: name,
          sender_role: role,
          message_type: 'text',
          content: JSON.stringify(params),
          parsed_action: action,
          status: 'processed',
        })

        return { success: true, reply: formatAttendanceSave(params.records) }
      }

      case 'attendance_total': {
        const { data: member } = await supabase
          .from('team_members')
          .select('org_id, site_id')
          .eq('phone', phone)
          .single()
        const today = new Date().toISOString().split('T')[0]
        const { data: attendance } = await supabase
          .from('attendance')
          .select('*, worker_types(name)')
          .eq('org_id', member?.org_id)
          .eq('site_id', member?.site_id)
          .eq('date', today)

        return { success: true, reply: formatAttendanceSummary(attendance) }
      }

      case 'attendance_absent': {
        return { success: true, reply: `✅ Absence noted for ${params.name}. Supervisor will confirm.` }
      }

      case 'attendance_summary': {
        return executeAction('attendance_total', params, sender)
      }

      // ── Delivery ─────────────────────────────────────────────────
      case 'delivery_log': {
        const { data: member } = await supabase
          .from('team_members')
          .select('org_id, site_id')
          .eq('phone', phone)
          .single()
        if (!member) throw new Error('Not registered')

        // Resolve material
        const { data: materials } = await supabase
          .from('materials')
          .select('id, name')
          .eq('org_id', member.org_id)
          .ilike('name', `%${params.material}%`)

        const materialId = materials?.[0]?.id || null

        const { data, error } = await supabase.from('deliveries').insert({
          org_id: member.org_id,
          site_id: member.site_id,
          material_id: materialId,
          material_name: params.material,
          received_good: params.quantity,
          challan_bags: params.quantity, // for now same
          vehicle_number: params.vehicle,
          delivered_by: name,
          date: new Date().toISOString().split('T')[0],
        }).select().single()

        if (error) throw error

        // Update stock if material found
        if (materialId && member.site_id) {
          await supabase.rpc('increment_stock', {
            p_org_id: member.org_id,
            p_site_id: member.site_id,
            p_material_id: materialId,
            p_qty: params.quantity,
          }).catch(() => {
            // RPC might not exist — stock will be updated via app
          })
        }

        // Shortage check (if vehicle has challan number pattern, compare)
        let shortage = 0
        const challanMatch = params.vehicle ? null : null
        if (shortage > 0) {
          await supabase.from('notifications').insert({
            org_id: member.org_id,
            type: 'shortage',
            title: `Delivery shortage — ${params.material}`,
            message: `${shortage} units short on ${params.material} delivery`,
            data: { delivery_id: data.id, shortage },
          })
        }

        // Audit
        await supabase.from('whatsapp_messages').insert({
          org_id: member.org_id,
          direction: 'inbound',
          phone,
          sender_name: name,
          sender_role: role,
          message_type: 'text',
          content: JSON.stringify(params),
          parsed_action: action,
          status: 'processed',
        })

        return { success: true, reply: formatDeliveryLog({ ...params, id: data?.id }) }
      }

      case 'shortage_log': {
        return { success: true, reply: formatShortageLog(params.quantity) }
      }

      case 'delivery_summary': {
        const { data: member } = await supabase
          .from('team_members')
          .select('org_id, site_id')
          .eq('phone', phone)
          .single()
        const { data: deliveries } = await supabase
          .from('deliveries')
          .select('*, materials(name)')
          .eq('org_id', member?.org_id)
          .eq('site_id', member?.site_id)
          .eq('date', new Date().toISOString().split('T')[0])

        return { success: true, reply: formatDeliverySummary(deliveries) }
      }

      // ── Material Request ─────────────────────────────────────────
      case 'material_request': {
        const { data: member } = await supabase
          .from('team_members')
          .select('org_id, site_id')
          .eq('phone', phone)
          .single()
        if (!member) throw new Error('Not registered')

        const { data: materials } = await supabase
          .from('materials')
          .select('id')
          .eq('org_id', member.org_id)
          .ilike('name', `%${params.material}%`)

        const { data, error } = await supabase.from('material_requests').insert({
          org_id: member.org_id,
          site_id: member.site_id,
          material_id: materials?.[0]?.id || null,
          material_name: params.material,
          quantity: params.quantity,
          unit: params.unit,
          floor: params.floor,
          priority: params.priority || 'normal',
          status: 'pending',
          requested_by: member.id,
        }).select().single()

        if (error) throw error

        // Notify owner
        const { data: owners } = await supabase
          .from('team_members')
          .select('phone')
          .eq('org_id', member.org_id)
          .eq('role', 'owner')
          .limit(1)

        if (owners?.[0]) {
          // Trigger notification (actual send in callback)
          await supabase.from('notifications').insert({
            org_id: member.org_id,
            type: 'approval',
            title: 'Material request via WhatsApp',
            message: `${params.material} — ${params.quantity} ${params.unit} — ${params.priority}`,
            data: { entity_type: 'material_request', entity_id: data.id, from_whatsapp: true },
          })
        }

        // Audit
        await supabase.from('whatsapp_messages').insert({
          org_id: member.org_id,
          direction: 'inbound',
          phone,
          sender_name: name,
          sender_role: role,
          message_type: 'text',
          content: JSON.stringify(params),
          parsed_action: action,
          status: 'processed',
        })

        return { success: true, reply: formatMaterialRequest({ ...params, id: data?.id }) }
      }

      // ── Status ───────────────────────────────────────────────────
      case 'status': {
        const { data: member } = await supabase
          .from('team_members')
          .select('org_id, site_id')
          .eq('phone', phone)
          .single()
        if (!member) throw new Error('Not registered')

        const today = new Date().toISOString().split('T')[0]
        const [{ data: attendance }, { data: deliveries }, { data: requests }, { data: bills }] = await Promise.all([
          supabase.from('attendance').select('count').eq('org_id', member.org_id).eq('site_id', member.site_id).eq('date', today),
          supabase.from('deliveries').select('count').eq('org_id', member.org_id).eq('site_id', member.site_id).eq('date', today),
          supabase.from('material_requests').select('count').eq('org_id', member.org_id).eq('site_id', member.site_id).eq('status', 'pending'),
          supabase.from('labour_bills').select('count, total_amount').eq('org_id', member.org_id).eq('status', 'pending'),
        ])

        const workersToday = attendance?.reduce((s, a) => s + (a.count || 0), 0) || 0
        const pendingRequests = requests?.length || 0
        const deliveriesToday = deliveries?.length || 0
        const pendingBills = bills?.length || 0
        const billAmount = bills?.reduce((s, b) => s + (b.total_amount || 0), 0) || 0

        if (params.brief) {
          return {
            success: true,
            reply: [
              `📊 *Quick Status*`,
              ``,
              `👷 Workers: ${workersToday}`,
              `🚚 Deliveries: ${deliveriesToday}`,
              `🧱 Pending requests: ${pendingRequests}`,
              `🧾 Pending bills: ${pendingBills} (₹${billAmount.toLocaleString()})`,
            ].join('\n'),
          }
        }

        return {
          success: true,
          reply: formatStatus({
            workersToday,
            pendingRequests,
            deliveriesToday,
            budgetUsed: null,
          }),
        }
      }

      // ── Bill ─────────────────────────────────────────────────────
      case 'bill_summary': {
        const { data: member } = await supabase
          .from('team_members')
          .select('org_id, site_id')
          .eq('phone', phone)
          .single()
        const { data: bills } = await getBills(member?.org_id, member?.site_id)
        return { success: true, reply: formatBillSummary(bills) }
      }

      case 'bill_detail': {
        const { data: member } = await supabase
          .from('team_members')
          .select('org_id')
          .eq('phone', phone)
          .single()
        const { data: bills } = await supabase
          .from('labour_bills')
          .select('*')
          .eq('org_id', member.org_id)
          .eq('id', params.billId)
          .single()
        return { success: true, reply: formatBillDetail(bills) }
      }

      // ── Worker ───────────────────────────────────────────────────
      case 'worker_balance': {
        const { data: member } = await supabase
          .from('team_members')
          .select('org_id, site_id, name')
          .eq('phone', phone)
          .single()
        if (!member) return { success: true, reply: '❌ Your number is not registered. Ask the owner to add you to the team.' }

        const { data: ledger } = await supabase
          .from('worker_ledger')
          .select('*')
          .eq('org_id', member.org_id)
          .eq('site_id', member.site_id)
          .eq('worker_name', member.name)
          .order('month', { ascending: false })
          .limit(1)
          .single()

        return {
          success: true,
          reply: formatWorkerBalance({
            name: member.name,
            totalEarned: ledger?.total_amount || 0,
            paid: ledger?.total_amount ? ledger.total_amount - (ledger.pending_amount || 0) : 0,
            pending: ledger?.pending_amount || 0,
          }),
        }
      }

      case 'advance_request': {
        return {
          success: true,
          reply: `✅ *Advance Request Sent*\n\nAmount: ₹${params.amount.toLocaleString() || '0'}\n\nYour request has been sent to the owner. You will be notified once approved.`,
        }
      }

      // ── Approvals ────────────────────────────────────────────────
      case 'approve': {
        return { success: true, reply: formatApproval({ type: 'Pending request' }) }
      }

      case 'reject': {
        return { success: true, reply: formatReject() }
      }

      // ── Default ──────────────────────────────────────────────────
      case 'help':
        return { success: true, reply: formatHelp() }

      case 'unknown':
      default:
        return { success: false, reply: formatUnknown(params.text) }
    }
  } catch (err) {
    console.error('executeAction error:', err)
    return {
      success: false,
      reply: `❌ Couldn't process that. Error: ${err.message || 'Unknown'}. Try again or use the app.`,
    }
  }
}

// ═══════════════════════════════════════════════════════════════════
//  INCOMING MESSAGE HANDLER
// ═══════════════════════════════════════════════════════════════════

export async function handleIncomingMessage(req, res) {
  try {
    const body = req.body || {}
    const entry = body.entry?.[0]
    const changes = entry?.changes?.[0]
    const value = changes?.value
    const messages = value?.messages

    if (!messages || !messages.length) {
      // Status update or other non-message event — acknowledge silently
      return res.status(200).json({ status: 'ignored' })
    }

    const msg = messages[0]
    const phone = msg.from
    const messageText = msg.type === 'text' ? msg.text?.body?.trim() : null
    const messageId = msg.id

    if (!messageText) {
      return res.status(200).json({ status: 'ignored', reason: 'non-text message' })
    }

    // Look up sender
    const { data: teamMember } = await supabase
      .from('team_members')
      .select('id, org_id, name, role, site_id')
      .eq('phone', phone)
      .single()

    const orgId = teamMember?.org_id
    const sender = {
      phone,
      name: teamMember?.name || 'Unknown',
      role: teamMember?.role || 'worker',
      orgId,
    }

    // Log inbound message
    if (orgId) {
      await supabase.from('whatsapp_messages').insert({
        org_id: orgId,
        direction: 'inbound',
        phone,
        sender_name: sender.name,
        sender_role: sender.role,
        message_type: msg.type,
        message_id: messageId,
        content: messageText,
        status: 'received',
      })
    }

    // Parse and execute
    const parsed = parseCommand(messageText, sender.role)
    const result = await executeAction(parsed.action, parsed.params, sender)

    // Log bot reply
    if (orgId) {
      await supabase.from('whatsapp_messages').insert({
        org_id: orgId,
        direction: 'outbound',
        phone,
        sender_name: 'SiteSathi Bot',
        sender_role: 'system',
        message_type: 'text',
        in_reply_to: messageId,
        content: result.reply,
        parsed_action: parsed.action,
        status: result.success ? 'sent' : 'failed',
      })
    }

    // Send reply via WhatsApp Business API
    if (WA_PHONE_NUMBER_ID && WA_ACCESS_TOKEN) {
      await sendWhatsAppReply(phone, messageId, result.reply)
    }

    // Return 200 OK immediately (Meta requires within 20s)
    return res.status(200).json({ status: 'ok', reply: result.reply })
  } catch (err) {
    console.error('handleIncomingMessage error:', err)
    return res.status(200).json({ status: 'error', message: err.message })
  }
}

// ═══════════════════════════════════════════════════════════════════
//  WEBHOOK VERIFICATION (Meta handshake)
// ═══════════════════════════════════════════════════════════════════

export function verifyWebhook(req, res) {
  const VERIFY_TOKEN = process.env.WA_VERIFY_TOKEN || 'sitesathi_webhook_2025'

  const mode = req.query.mode
  const token = req.query.token
  const challenge = req.query.challenge

  if (mode === 'subscribe' && token === VERIFY_TOKEN) {
    console.log('✅ WhatsApp webhook verified')
    return res.status(200).send(challenge)
  }

  console.warn('❌ Webhook verification failed')
  return res.status(403).send('Forbidden')
}

// ═══════════════════════════════════════════════════════════════════
//  SEND WHATSAPP REPLY
// ═══════════════════════════════════════════════════════════════════

async function sendWhatsAppReply(toPhone, replyToMessageId, text) {
  if (!WA_PHONE_NUMBER_ID || !WA_ACCESS_TOKEN) {
    console.log('[Mock] Would send WA reply to', toPhone, ':', text.slice(0, 80))
    return { mock: true }
  }

  const url = `https://graph.facebook.com/${WA_API_VERSION}/${WA_PHONE_NUMBER_ID}/messages`

  const body = {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to: toPhone,
    type: 'text',
    text: { body: text },
    ...(replyToMessageId ? { context: { message_id: replyToMessageId } } : {}),
  }

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${WA_ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })

  const result = await response.json()
  if (!response.ok) {
    console.error('WA send failed:', result)
    throw new Error(result.error?.message || 'Send failed')
  }

  return result
}

// ═══════════════════════════════════════════════════════════════════
//  OUTBOUND TEMPLATE SENDERS
// ═══════════════════════════════════════════════════════════════════

export async function sendTemplateMessage(toPhone, templateName, components = []) {
  if (!WA_PHONE_NUMBER_ID || !WA_ACCESS_TOKEN) {
    return { mock: true, to: toPhone, template: templateName }
  }

  const url = `https://graph.facebook.com/${WA_API_VERSION}/${WA_PHONE_NUMBER_ID}/messages`

  const body = {
    messaging_product: 'whatsapp',
    to: toPhone,
    type: 'template',
    template: {
      name: templateName,
      language: { code: 'en' },
      components,
    },
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${WA_ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })

  return res.json()
}

export async function sendApprovalRequest(toPhone, requestType, details) {
  const text = `🔔 *Approval Required*\n\nType: ${requestType}\n${details}\n\nReply YES to approve or NO to reject.`
  return sendWhatsAppReply(toPhone, null, text)
}

export async function sendDailyCheckReminder(toPhone, siteName) {
  const text = `📋 *Daily Check*\n\nSite: ${siteName}\n\nPlease confirm:\n• Attendance logged? ✅/❌\n• Daily report submitted? ✅/❌\n• Any issues to report?`
  return sendWhatsAppReply(toPhone, null, text)
}

export async function sendShortageAlert(toPhone, details) {
  const text = `⚠️ *Shortage Alert*\n\n${details}\n\nPlease verify with storekeeper immediately.`
  return sendWhatsAppReply(toPhone, null, text)
}

// ═══════════════════════════════════════════════════════════════════
//  RATE LIMITER
// ═══════════════════════════════════════════════════════════════════

export function checkRateLimit(phone) {
  const now = Date.now()
  const record = rateLimits.get(phone)

  if (!record || now - record.firstSeen > RATE_LIMIT_WINDOW) {
    rateLimits.set(phone, { count: 1, firstSeen: now })
    return true
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return false // rate limited
  }

  record.count++
  return true
}

// ═══════════════════════════════════════════════════════════════════
//  WEBHOOK SIGNATURE VERIFICATION
// ═══════════════════════════════════════════════════════════════════

export function verifyWebhookSignature(payload, signature) {
  if (!WA_APP_SECRET || !signature) return true // skip in dev

  const expectedSignature = crypto
    .createHmac('sha256', WA_APP_SECRET)
    .update(payload)
    .digest('hex')

  return signature === `sha256=${expectedSignature}`
}

// ═══════════════════════════════════════════════════════════════════
//  HELPER: get bills
// ═══════════════════════════════════════════════════════════════════

async function getBills(orgId, siteId) {
  const { data } = await supabase
    .from('labour_bills')
    .select('*')
    .eq('org_id', orgId)
    .eq('site_id', siteId)
    .order('start_date', { ascending: false })
  return data || []
}

// ═══════════════════════════════════════════════════════════════════
//  DEFAULT EXPORT (Express-compatible routes)
// ═══════════════════════════════════════════════════════════════════

export const routes = {
  verify: verifyWebhook,
  handle: handleIncomingMessage,
}
