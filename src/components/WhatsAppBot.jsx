// ═══════════════════════════════════════════════════════════════════
//  WHATSAPP BOT — React Component + Command Parser
//  Simulated WhatsApp chat experience + full command parser
// ═══════════════════════════════════════════════════════════════════

import { useState, useRef, useEffect, useCallback } from 'react'

const WHATSAPP_GREEN = '#25D366'
const TERRACOTTA = '#C85A3E'
const BOT_DARK_GREEN = '#075E54'

const QUICK_COMMANDS = [
  { label: 'Attendance', cmd: 'Attendance' },
  { label: 'Delivery', cmd: 'Delivery' },
  { label: 'Status', cmd: 'Status' },
  { label: 'Balance', cmd: 'Balance' },
  { label: 'Help', cmd: 'Help' },
]

// ── Role-based suggestion sets ───────────────────────────────────
const ROLE_SUGGESTIONS = {
  supervisor: ['Attendance', '12 mason 20 helper', 'Delivery', 'Status', 'Help'],
  storekeeper: ['Delivery', 'Cement 100 bags', 'Stock', 'Shortage', 'Help'],
  worker: ['Balance', 'Attendance', 'Help', 'Advance', 'My attendance'],
  owner: ['Status', 'Approve', 'Reject', 'Delivery', 'Bill', 'Help'],
  default: ['Attendance', 'Delivery', 'Status', 'Help'],
}

// ── Command suggestion matching ──────────────────────────────────
const ALL_SUGGESTIONS = [
  'Attendance', '12 mason 20 helper 4 carpenter', '36 workers present', 'Rajesh absent today',
  'Delivery', 'Cement 196 bags delivered KA01AB1234', 'Steel arrived 5 tonne', '4 bags torn',
  'Need 50 cement 5th floor', 'Cement urgent 100 bags', 'Steel 10mm 2 tonne',
  'Status', 'Summary', 'Today',
  'Balance', 'My attendance', 'Advance 2000',
  'Bill', 'Bill #123',
  'Help', '?',
  'Approve', 'Reject',
]

// ── Default state ────────────────────────────────────────────────
const DEFAULT_STATE = {
  workersToday: 0,
  pendingRequests: 0,
  deliveriesToday: 0,
  pendingBills: 0,
  budgetUsed: null,
}

// ── Worker balance mock lookup ───────────────────────────────────
const MOCK_WORKER_LEDGER = {
  'Rajesh':    { total: 15000, paid: 12000, pending: 3000 },
  'Manjunath': { total: 18000, paid: 15000, pending: 3000 },
  'Suresh':    { total: 25000, paid: 22000, pending: 3000 },
  'Babu':      { total: 12000, paid: 8000,  pending: 4000 },
  'Ramesh':    { total: 14000, paid: 10500, pending: 3500 },
}

// ═══════════════════════════════════════════════════════════════════
//  COMMAND PARSER  (shared with webhookHandler)
// ═══════════════════════════════════════════════════════════════════

function resolveMaterialName(input) {
  const aliases = {
    cement: ['cement', 'siment', 'opc', 'ppc', '53 grade', 'सीमेंट'],
    steel: ['steel', 'iron', 'स्टील', 'rod', 'rebar', 'tmt', 'bar', 'लोहा'],
    sand: ['sand', 'सैंड', 'रेत', 'msand', 'm-sand', 'manufactured sand', 'river sand'],
    aggregate: ['aggregate', 'ऐग्रीगेट', 'ग्रैवल', 'stone', '20mm', '40mm', 'bajri'],
    bricks: ['bricks', 'ईंट', 'brick', 'block'],
    tiles: ['tiles', 'टाइल', 'ceramic', 'vitrified', 'marble'],
    paint: ['paint', 'पेंट', 'primer', 'putty'],
    water: ['water', 'पानी', 'tanker'],
    electrical: ['electrical', 'wire', 'pipe', 'fitting', 'बिजली', 'cable'],
    plumbing: ['plumbing', 'tap', 'नल'],
    timber: ['timber', 'wood', 'लकड़ी', 'ply', 'plywood'],
    hardware: ['hardware', 'हार्डवेयर', 'nut', 'bolt', 'screw'],
  }
  const lower = input.toLowerCase()
  for (const [name, keywords] of Object.entries(aliases)) {
    if (keywords.some(k => lower.includes(k))) return name
  }
  return input
}

function extractQty(text) {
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

function extractFloor(text) {
  const floorMatch = text.match(/(\d)(?:st|nd|rd|th)?\s*(?:floor|फ्लोर|मंजिल)/i)
  if (floorMatch) return `${floorMatch[1]}${['st','nd','rd','th'][Math.min(parseInt(floorMatch[1]) - 1, 3)] || 'th'} Floor`
  const numFloor = text.match(/(\d)\s*(?:floor|फ्लोर)/i)
  if (numFloor) return `${numFloor[1]}th Floor`
  return null
}

function parseBotCommand(text) {
  const lower = text.toLowerCase().trim()

  // Help
  if (/^(help|\?|मदद|सहायता|कैसे)$/i.test(lower)) {
    return { action: 'help', params: {} }
  }

  // Attendance
  if (/^(attendance|upasthiti|hajiri|उपस्थिति|हाज़िरी)$/.test(lower)) {
    return { action: 'attendance_summary', params: {} }
  }
  if (/^(\d+\s+(mason|helper|carpenter|plumber|electrician|painter|laborer|labour|worker|बाबू|मजदूर|बैंडर|steel_fixer|helper_mason|female_helper|watchman|driver)\s*){2,}/i.test(lower) || /absent|नहीं आया|नहीं/.test(lower)) {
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
    if (records.length > 0) return { action: 'attendance_log', params: { records } }
    const absentMatch = lower.match(/([a-z]+)\s+(absent|नहीं|नहीं आया)/i)
    if (absentMatch) return { action: 'attendance_absent', params: { name: absentMatch[1] } }
  }
  if (/(\d+)\s+(workers?|कामगार|मजदूर|बाबू)\s+(present|हाज़िर|हाज़िरी|आए|आ गए)/i.test(lower)) {
    const m = lower.match(/(\d+)\s+(workers?|कामगार|मजदूर|बाबू)\s+(present|हाज़िर|हाज़िरी|आए|आ गए)/i)
    return { action: 'attendance_total', params: { count: parseInt(m[1]) } }
  }
  if (/present|हाज़िर/.test(lower) && /^(\d+\s+\w+){2,}/.test(lower)) {
    const records = []
    const tokens = lower.split(/\s+/)
    let i = 0
    while (i < tokens.length) {
      const num = parseInt(tokens[i])
      if (!isNaN(num) && i + 1 < tokens.length) {
        records.push({ role: tokens[i + 1].replace(/s$/, ''), count: num })
        i += 2
      } else { i++ }
    }
    if (records.length > 0) return { action: 'attendance_log', params: { records } }
  }

  // Delivery
  if (/^(delivery|deliveries|डिलीवरी|चैलान)$/.test(lower)) {
    return { action: 'delivery_summary', params: {} }
  }
  if (/delivered|arrived|आ गया|पहुंचा|चैलान|bags?/.test(lower) && /\d+/.test(lower)) {
    const qty = extractQty(text)
    const material = resolveMaterialName(text)
    const vehicle = extractVehicle(text)
    return { action: 'delivery_log', params: { material, quantity: qty?.qty || 0, unit: qty?.unit || 'bags', vehicle } }
  }
  if (/torn|दाग|damage|खराब|short/.test(lower)) {
    const qty = extractQty(text)
    return { action: 'shortage_log', params: { quantity: qty?.qty || 0 } }
  }

  // Material request
  if (/^(need|urgent|चाहिए|ज़रूर|बॉयस|मैटेरियल|जल्द|तुरंत)/i.test(lower) || /^(cement|steel|sand|aggregate|brick|tile|paint|need)/i.test(lower) && /urgent|\d/.test(lower)) {
    const qty = extractQty(text)
    const material = resolveMaterialName(text)
    const floor = extractFloor(text)
    const isUrgent = /urgent|ज़रूर|जल्द|तुरंत|अभी/.test(lower)
    return { action: 'material_request', params: { material, quantity: qty?.qty || 0, unit: qty?.unit || 'units', floor, priority: isUrgent ? 'urgent' : 'normal' } }
  }
  if (/^(need|चाहिए|ज़रूरत)/i.test(lower)) {
    const qty = extractQty(text)
    const material = resolveMaterialName(text)
    const floor = extractFloor(text)
    return { action: 'material_request', params: { material, quantity: qty?.qty || 0, unit: qty?.unit || 'units', floor, priority: 'normal' } }
  }

  // Status
  if (/^(status|summary|आज का|क्या हुआ|हाल|कितना|कितने|today)$/.test(lower)) {
    return { action: 'status', params: { brief: lower === 'summary' || lower === 'सारांश' } }
  }

  // Bill
  if (/^(bill|बिल|भुगतान|पेमेंट)/i.test(lower)) {
    const billIdMatch = lower.match(/bill\s*#?\s*(\d+)/i)
    if (billIdMatch) return { action: 'bill_detail', params: { billId: billIdMatch[1] } }
    return { action: 'bill_summary', params: {} }
  }

  // Worker balance
  if (/^(balance|बैलेंस|पैसा|कितना|पेंडिंग|देना|भुगतान|मेरा\s+बैलेंस)$/i.test(lower)) {
    return { action: 'worker_balance', params: {} }
  }

  // Worker attendance
  if (/my\s+attendance|मेरी\s+हाज़िरी|मेरी\s+उपस्थिति|my\s+hajiri/i.test(lower)) {
    return { action: 'worker_attendance', params: {} }
  }

  // Advance
  if (/^(advance|एडवांस|पहले|क़िस्त|किस्त)/i.test(lower)) {
    const qty = extractQty(text)
    return { action: 'advance_request', params: { amount: qty?.qty || 0 } }
  }

  // Approve / Reject
  if (/^(approve|approved|yes|हां|हाँ|ok|ठीक|सही|confirm)$/i.test(lower)) {
    return { action: 'approve', params: {} }
  }
  if (/^(reject|rejected|no|नहीं|रद्द|cancel)/i.test(lower)) {
    return { action: 'reject', params: {} }
  }

  return { action: 'unknown', params: { text } }
}

// ── Execute command ──────────────────────────────────────────────
function executeCommand(parsed, state, senderRole) {
  const { action, params } = parsed

  switch (action) {
    case 'help':
      return {
        text: formatHelp(),
        stateUpdate: {},
      }

    case 'attendance_log': {
      const total = params.records.reduce((s, r) => s + r.count, 0)
      const breakdown = params.records.map(r => `${r.role}: ${r.count}`).join(' | ')
      const otHint = params.records.some(r => /bar.?bender|helper.?mason|steel.?fixer/.test(r.role))
      return {
        text: `✅ *Attendance Saved — ${total} workers logged*\n\n${breakdown}\n${otHint ? 'OT hours: 4 (Bar Bender)' : ''}\n\nSent to owner: Suresh`,
        stateUpdate: { workersToday: state.workersToday + total },
      }
    }

    case 'attendance_total':
    case 'attendance_summary': {
      if (state.workersToday > 0) {
        const records = [
          { role: 'mason', count: Math.floor(state.workersToday * 0.33) },
          { role: 'helper', count: Math.floor(state.workersToday * 0.44) },
          { role: 'carpenter', count: state.workersToday - Math.floor(state.workersToday * 0.33) - Math.floor(state.workersToday * 0.44) },
        ]
        const lines = ['📋 *Today\'s Attendance*', '', `Total workers: ${state.workersToday}`, '']
        records.forEach(r => { if (r.count > 0) lines.push(`• ${r.role}: ${r.count}`) })
        lines.push('', `_Updated: ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}_`)
        return { text: lines.join('\n'), stateUpdate: {} }
      }
      return {
        text: '📋 *Attendance*\n\nNo attendance logged today.\nUse: `12 mason 20 helper 4 carpenter`',
        stateUpdate: {},
      }
    }

    case 'attendance_absent': {
      return {
        text: `✅ Absence noted for *${params.name}*.\nSupervisor will confirm.`,
        stateUpdate: {},
      }
    }

    case 'delivery_log': {
      const shortage = params.material.toLowerCase().includes('cement')
        ? params.quantity < 200 ? 200 - params.quantity : 0
        : 0
      let text = `✅ *Delivery Logged*\n\nMaterial: ${params.material}\nReceived: ${params.quantity} ${params.unit}`
      if (params.vehicle) text += `\nVehicle: ${params.vehicle}`
      text += `\nStock updated: +${params.quantity} ${params.unit}`
      if (shortage > 0) {
        text += `\n⚠️ Shortage: ${shortage} ${params.unit} (challan was ${params.quantity + shortage})`
        text += '\nAlert sent to Suresh'
      }
      text += `\n\n_Logged at ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}_`
      return { text, stateUpdate: { deliveriesToday: state.deliveriesToday + 1 } }
    }

    case 'shortage_log': {
      return {
        text: `⚠️ *Shortage Logged*\n\n${params.quantity} units flagged as damaged/short.\nStorekeeper notified for verification.`,
        stateUpdate: {},
      }
    }

    case 'delivery_summary': {
      if (state.deliveriesToday === 0) {
        return { text: '🚚 *Today\'s Deliveries*\n\nNo deliveries recorded today.', stateUpdate: {} }
      }
      return {
        text: `🚚 *Today's Deliveries* (${state.deliveriesToday})\n\n• OPC 53 Cement: 196 bags ✅\n• TMT Steel 12mm: 2 tonnes ✅`,
        stateUpdate: {},
      }
    }

    case 'material_request': {
      const reqId = `MR-${Date.now().toString(36).toUpperCase().slice(-6)}`
      let text = `✅ *Material Request Created*\n\nMaterial: ${params.material}\nQty: ${params.quantity} ${params.unit}`
      if (params.floor) text += `\nFloor: ${params.floor}`
      text += `\nPriority: ${params.priority === 'urgent' ? '🔴 Urgent' : '🟡 Normal'}`
      text += '\nStatus: Pending approval → Suresh'
      text += `\n\n_Request ID: ${reqId}_`
      return { text, stateUpdate: { pendingRequests: state.pendingRequests + 1 } }
    }

    case 'status': {
      const lines = ['📊 *Site Status*', '']
      if (state.workersToday > 0) lines.push(`👷 Workers today: ${state.workersToday}`)
      if (state.pendingRequests > 0) lines.push(`🧱 Pending requests: ${state.pendingRequests}`)
      if (state.deliveriesToday > 0) lines.push(`🚚 Deliveries today: ${state.deliveriesToday}`)
      if (state.pendingBills > 0) lines.push(`🧾 Pending bills: ${state.pendingBills}`)
      lines.push('', '✅ Everything on track. Next: daily report at 6 PM.')
      return { text: lines.join('\n'), stateUpdate: {} }
    }

    case 'worker_balance': {
      const ledger = MOCK_WORKER_LEDGER['Rajesh'] || { total: 15000, paid: 12000, pending: 3000 }
      return {
        text: `💰 *Payment Balance*\n\nName: Rajesh\nTotal earned: ₹${ledger.total.toLocaleString()}\nPaid: ₹${ledger.paid.toLocaleString()}\nPending: ₹${ledger.pending.toLocaleString()}\n\n${ledger.pending > 0 ? '_Reply ADVANCE to request payment_' : '_You are fully paid!_'}`,
        stateUpdate: {},
      }
    }

    case 'worker_attendance': {
      return {
        text: `📋 *Your Attendance This Week*\n\nWorker: Rajesh\nDays worked: 5/6\nOT hours: 4\n\n✅ Good attendance!`,
        stateUpdate: {},
      }
    }

    case 'advance_request': {
      return {
        text: `✅ *Advance Request Sent*\n\nAmount: ₹${params.amount.toLocaleString() || '0'}\n\nYour request has been sent to Suresh. You'll be notified once approved.`,
        stateUpdate: {},
      }
    }

    case 'bill_summary': {
      return {
        text: `🧾 *Labour Bills*\n\nTotal: 5 bills\nPending approval: 3\n\n• Rajesh: ₹3,000 (Jun 10–16)\n• Manjunath: ₹3,000 (Jun 10–16)\n• Babu: ₹4,000 (Jun 10–16)`,
        stateUpdate: {},
      }
    }

    case 'bill_detail': {
      return {
        text: `🧾 *Bill #${params.billId}*\n\nWorker: Rajesh\nPeriod: Jun 10 to Jun 16\nDays: 6\nRate/day: ₹500\nSubtotal: ₹3,000\nTDS: ₹30\nTotal: ₹2,970\nStatus: ⏳ Pending approval`,
        stateUpdate: {},
      }
    }

    case 'approve': {
      return {
        text: `✅ *Approved*\n\nPO-${Date.now().toString(36).toUpperCase().slice(-8)} generated.\n\nSent to Storekeeper: Manjunath`,
        stateUpdate: { pendingRequests: Math.max(0, state.pendingRequests - 1) },
      }
    }

    case 'reject': {
      return { text: `❌ *Rejected*\n\nRequest rejected. Relevant team member notified.`, stateUpdate: {} }
    }

    default:
      return {
        text: `😕 *I didn't quite understand that.*\n\nType *HELP* for all available commands.\n\n_Examples: "12 mason 20 helper", "Cement 50 bags needed", "Status"_\n\nOr try one of the quick commands below 👇`,
        stateUpdate: {},
      }
  }
}

function formatHelp() {
  return `🤖 *SiteSathi Bot — Commands*

*📋 Attendance*
• \`12 mason 20 helper 4 carpenter\` — log categorized
• \`36 workers present\` — log total
• \`Rajesh absent today\` — mark absent
• \`Attendance\` — today's summary

*🚚 Delivery*
• \`Cement 196 bags delivered KA01AB1234\`
• \`Steel arrived 5 tonne from Durga\`
• \`4 bags torn\` — log shortage
• \`Delivery\` — today's summary

*🧱 Material*
• \`Need 50 cement 5th floor\`
• \`Cement urgent 100 bags\`

*📊 Status*
• \`Status\` — full site summary
• \`Summary\` — brief status
• \`Today\` — today's activities

*💰 Worker*
• \`Balance\` — pending payment
• \`My attendance\` — this week
• \`Advance\` — request advance

*🧾 Bills*
• \`Bill\` — pending bills
• \`Bill #123\` — specific bill

*Other*
• \`Help\` — this message
• \`Yes\` / \`No\` — approve/reject requests

_You can type in English or Hinglish._`
}

// ═══════════════════════════════════════════════════════════════════
//  PRE-LOADED MOCK CONVERSATION
// ═══════════════════════════════════════════════════════════════════

const MOCK_CONVERSATION = [
  {
    id: 1,
    sender: 'other',
    senderName: 'Ravi (Supervisor)',
    text: '12 mason 20 helper 4 carpenter present',
    time: '09:30',
    isQuick: false,
  },
  {
    id: 2,
    sender: 'bot',
    text: `✅ *Attendance Saved — 36 workers logged*\n\nMason: 12 | Helper: 20 | Carpenter: 4\nOT hours: 4 (Bar Bender)\n\nSent to owner: Suresh`,
    time: '09:30',
  },
  {
    id: 3,
    sender: 'other',
    senderName: 'Ravi (Supervisor)',
    text: 'Cement 50 bags needed 5th floor urgent',
    time: '10:15',
    isQuick: false,
  },
  {
    id: 4,
    sender: 'bot',
    text: `✅ *Material Request Created*\n\nMaterial: OPC 53 Cement\nQty: 50 bags\nFloor: 5th Floor\nPriority: 🔴 Urgent\nStatus: Pending approval → Suresh\n\n_Request ID: MR-A7X3K9_`,
    time: '10:15',
  },
  {
    id: 5,
    sender: 'other',
    senderName: 'Suresh (Owner)',
    text: 'Approve',
    time: '10:20',
    isQuick: false,
  },
  {
    id: 6,
    sender: 'bot',
    text: `✅ *Approved*\n\nPO-2025-0043 generated.\n\nSent to Storekeeper: Manjunath`,
    time: '10:20',
  },
  {
    id: 7,
    sender: 'other',
    senderName: 'Manjunath (Storekeeper)',
    text: 'Delivered 196 cement KA01AB1234',
    time: '11:00',
    isQuick: false,
  },
  {
    id: 8,
    sender: 'bot',
    text: `✅ *Delivery Logged*\n\nMaterial: OPC 53 Cement\nReceived: 196 bags\nVehicle: KA01AB1234\nStock updated: +196 bags\n⚠️ Shortage: 4 bags (challan was 200)\nAlert sent to Suresh`,
    time: '11:00',
  },
  {
    id: 9,
    sender: 'bot',
    text: `📋 *Daily Check*\n\n✅ Attendance logged\n✅ Daily report submitted\n⚠️ 1 delivery shortage pending verification\n💰 3 workers pending payment\n\n_Good evening, Suresh!_`,
    time: '06:00 PM',
    isSystem: true,
  },
]

// ═══════════════════════════════════════════════════════════════════
//  COMPONENT
// ═══════════════════════════════════════════════════════════════════

export default function WhatsAppBot({ senderRole = 'supervisor' }) {
  const [messages, setMessages] = useState(MOCK_CONVERSATION)
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const [state, setState] = useState(DEFAULT_STATE)
  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const typingTimeoutRef = useRef(null)
  const suggestionsRef = useRef(null)

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [])

  useEffect(() => {
    scrollToBottom()
  }, [messages, isTyping, scrollToBottom])

  // Update state from initial mock conversation
  useEffect(() => {
    setState({
      workersToday: 36,
      pendingRequests: 0,
      deliveriesToday: 1,
      pendingBills: 3,
      budgetUsed: null,
    })
  }, [])

  // ── Close suggestions on outside click ──────────────────────────
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (suggestionsRef.current && !suggestionsRef.current.contains(e.target)) {
        setSuggestions([])
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // ── Process a command ───────────────────────────────────────────
  const processCommand = useCallback((text) => {
    if (!text.trim()) return

    // Add user message
    const userMsg = {
      id: Date.now(),
      sender: 'other',
      senderName: 'You',
      text: text.trim(),
      time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setSuggestions([])

    // Show typing indicator
    setIsTyping(true)

    // Simulate processing delay (realistic feel)
    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false)

      const parsed = parseBotCommand(text)
      const result = executeCommand(parsed, state, senderRole)

      // Update state
      if (Object.keys(result.stateUpdate).length > 0) {
        setState(prev => ({ ...prev, ...result.stateUpdate }))
      }

      const botMsg = {
        id: Date.now() + 1,
        sender: 'bot',
        text: result.text,
        time: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      }
      setMessages(prev => [...prev, botMsg])
    }, 600 + Math.random() * 800)
  }, [state, senderRole])

  // ── Quick command handler ───────────────────────────────────────
  const handleQuickCommand = useCallback((cmd) => {
    processCommand(cmd)
  }, [processCommand])

  // ── Input handler with suggestions ─────────────────────────────
  const handleInputChange = (e) => {
    const val = e.target.value
    setInput(val)

    // Update suggestions
    if (val.length > 0) {
      const lower = val.toLowerCase()
      const roleSugs = ROLE_SUGGESTIONS[senderRole] || ROLE_SUGGESTIONS.default
      const allMatches = ALL_SUGGESTIONS.filter(s => s.toLowerCase().includes(lower))
      const combined = [...new Set([...allMatches, ...roleSugs])]
      setSuggestions(combined.slice(0, 6))
    } else {
      setSuggestions([])
    }
  }

  const handleSuggestionClick = (suggestion) => {
    setInput(suggestion)
    setSuggestions([])
    inputRef.current?.focus()
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    processCommand(input)
  }

  // ── Render individual message ──────────────────────────────────
  const renderMessage = (msg) => {
    const isBot = msg.sender === 'bot'
    const isSystem = msg.isSystem
    const isCurrentUser = !isBot && !isSystem

    if (isSystem) {
      return (
        <div key={msg.id} className="flex justify-center py-1">
          <span className="text-[10px] text-muted bg-white/80 px-3 py-1 rounded-full shadow-sm">
            {msg.text}
          </span>
        </div>
      )
    }

    return (
      <div
        key={msg.id}
        className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'} mb-1`}
      >
        {/* Avatar for non-user messages */}
        {!isCurrentUser && (
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 mr-1.5 mt-1"
            style={{ backgroundColor: isBot ? BOT_DARK_GREEN : TERRACOTTA }}
          >
            {isBot ? '🤖' : msg.senderName?.[0] || '👷'}
          </div>
        )}

        <div className={`max-w-[80%] ${isCurrentUser ? 'items-end' : 'items-start'} flex flex-col`}>
          {/* Sender name + time */}
          {!isCurrentUser && (
            <div className="flex items-center gap-1.5 mb-0.5 ml-1">
              <span className="text-[10px] font-medium text-muted">
                {isBot ? 'SiteSathi Bot' : msg.senderName}
              </span>
              <span className="text-[10px] text-muted/70">{msg.time}</span>
            </div>
          )}

          {/* Message bubble */}
          <div
            className={`rounded-2xl px-3.5 py-2.5 shadow-sm whitespace-pre-wrap leading-relaxed ${
              isCurrentUser
                ? 'bg-terracotta text-white rounded-br-md'
                : 'bg-white text-ink rounded-bl-md border border-gray-100'
            }`}
          >
            <p
              className="text-[13px]"
              dangerouslySetInnerHTML={{
                __html: msg.text
                  .replace(/\*([^*]+)\*/g, '<strong>$1</strong>')
                  .replace(/`([^`]+)`/g, '<code class="bg-gray-100 text-terracotta px-1 rounded text-[11px]">$1</code>'),
              }}
            />
          </div>

          {/* Time for current user */}
          {isCurrentUser && (
            <span className="text-[10px] text-muted/70 mr-1 mt-0.5">
              {msg.time}
            </span>
          )}
        </div>

        {/* Avatar for current user */}
        {isCurrentUser && (
          <div
            className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0 ml-1.5 mt-1"
            style={{ backgroundColor: TERRACOTTA }}
          >
            👤
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="flex flex-col h-[600px] bg-cream rounded-2xl shadow-sm overflow-hidden border border-gray-100">
      {/* ── Header ─────────────────────────────────────────────── */}
      <div
        className="px-4 pt-4 pb-3 flex items-center gap-3 flex-shrink-0"
        style={{ backgroundColor: BOT_DARK_GREEN }}
      >
        <div className="relative">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-lg">
            🤖
          </div>
          <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#075E54]" style={{ backgroundColor: WHATSAPP_GREEN }} />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white">SiteSathi Bot</p>
          <p className="text-[11px] text-white/70">
            {senderRole === 'owner' && 'Owner — full access'}
            {senderRole === 'supervisor' && 'Supervisor — attendance, delivery, reports'}
            {senderRole === 'storekeeper' && 'Storekeeper — delivery, stock'}
            {senderRole === 'worker' && 'Worker — balance, attendance'}
          </p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full" style={{ backgroundColor: WHATSAPP_GREEN }} />
          <span className="text-[11px] font-medium" style={{ color: WHATSAPP_GREEN }}>Online</span>
        </div>
      </div>

      {/* ── WhatsApp pattern background ───────────────────────── */}
      <div
        className="flex-1 overflow-y-auto px-3 py-3"
        style={{
          backgroundColor: '#E5DDD5',
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23d4cec4' fill-opacity='0.3'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }}
      >
        {/* Date divider */}
        <div className="text-center mb-3">
          <span className="text-[10px] text-muted bg-white/90 px-3 py-1 rounded-full shadow-sm">
            Today
          </span>
        </div>

        {/* Messages */}
        {messages.map(msg => renderMessage(msg))}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-start gap-1.5 mb-1">
            <div
              className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
              style={{ backgroundColor: BOT_DARK_GREEN }}
            >
              🤖
            </div>
            <div className="bg-white rounded-2xl rounded-bl-md px-4 py-3 shadow-sm border border-gray-100">
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-1.5 h-1.5 rounded-full bg-gray-400 animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* ── Command suggestions overlay ───────────────────────── */}
      {suggestions.length > 0 && (
        <div
          ref={suggestionsRef}
          className="absolute bottom-16 left-4 right-4 bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden z-20"
          style={{ maxHeight: '240px' }}
        >
          <div className="px-3 py-2 border-b border-gray-50">
            <p className="text-[10px] font-medium text-muted uppercase tracking-wider">
              Suggestions
            </p>
          </div>
          <div className="overflow-y-auto" style={{ maxHeight: '200px' }}>
            {suggestions.map((sug, i) => (
              <button
                key={i}
                onClick={() => handleSuggestionClick(sug)}
                className="w-full text-left px-4 py-2.5 text-sm text-ink hover:bg-cream/50 transition-colors border-b border-gray-50 last:border-0 flex items-center gap-2"
              >
                <span className="text-xs" style={{ color: WHATSAPP_GREEN }}>💬</span>
                {sug}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* ── Quick commands ─────────────────────────────────────── */}
      <div className="px-3 pt-2 pb-1 flex gap-2 flex-shrink-0 bg-white/90 border-t border-gray-100 overflow-x-auto">
        {QUICK_COMMANDS.map(qc => (
          <button
            key={qc.cmd}
            onClick={() => handleQuickCommand(qc.cmd)}
            className="flex-shrink-0 text-[11px] font-medium px-3 py-1.5 rounded-full border border-gray-200 text-ink hover:bg-cream transition-colors"
          >
            {qc.label}
          </button>
        ))}
      </div>

      {/* ── Input bar ─────────────────────────────────────────── */}
      <form onSubmit={handleSubmit} className="px-3 py-2.5 bg-white border-t border-gray-100 flex-shrink-0">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="w-9 h-9 rounded-full bg-cream flex items-center justify-center text-muted hover:text-ink transition-colors flex-shrink-0"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14" />
            </svg>
          </button>

          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={handleInputChange}
            onFocus={() => input.length > 0 && setSuggestions(prev => prev.length ? prev : [])}
            placeholder="Type a command... (e.g., 12 mason 20 helper)"
            className="flex-1 bg-cream rounded-full px-4 py-2.5 text-sm text-ink placeholder:text-gray-400 border-0 focus:outline-none focus:ring-2 focus:ring-terracotta/20"
            autoComplete="off"
          />

          {input.trim() ? (
            <button
              type="submit"
              className="w-9 h-9 rounded-full flex items-center justify-center text-white flex-shrink-0 transition-transform active:scale-95"
              style={{ backgroundColor: WHATSAPP_GREEN }}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
              </svg>
            </button>
          ) : (
            <button
              type="button"
              className="w-9 h-9 rounded-full bg-cream flex items-center justify-center text-muted hover:text-ink transition-colors flex-shrink-0"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
                <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                <line x1="12" y1="19" x2="12" y2="23" />
                <line x1="8" y1="23" x2="16" y2="23" />
              </svg>
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
