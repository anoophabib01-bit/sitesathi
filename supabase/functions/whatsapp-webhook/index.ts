// ═══════════════════════════════════════════════════════════════════
//  SITESATHI — WhatsApp Webhook Edge Function (INBOUND)
//  The official Meta Business webhook endpoint.
//
//  Meta POSTs every inbound message here:
//    GET /?hub.mode=subscribe&hub.verify_token=<WA_VERIFY_TOKEN>&hub.challenge=<id>
//    POST /  (message event)
//
//  It looks the sender up in team_members, parses the command (shared
//  parser.js), writes to whatsapp_messages + notifications, replies
//  through the Meta API when configured — or logs a mock reply when not.
//
//  Deploy:  supabase functions deploy whatsapp-webhook --no-verify-jwt
//  Secrets: supabase secrets set WA_PHONE_NUMBER_ID=... WA_ACCESS_TOKEN=...
//           (optional until you have a real Meta number)
//
//  DEV REPLAY — simulate a Meta webhook without Meta:
//  curl -X POST https://<project>.supabase.co/functions/v1/whatsapp-webhook \
//    -H "Content-Type: application/json" \
//    -H "Authorization: Bearer <service_role_key>" \
//    -d '{"phone":"919812345678","text":"Need 50 cement 5th floor urgent"}'
// ═══════════════════════════════════════════════════════════════════

import { createClient } from 'npm:@supabase/supabase-js'
import { parseBotCommand } from './parser.js'

const supabaseUrl = Deno.env.get('SUPABASE_URL')!
const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
const db = createClient(supabaseUrl, serviceKey)

// Meta WhatsApp Business API
const WA_API_VERSION = Deno.env.get('WA_API_VERSION') || 'v22.0'
const WA_PHONE_NUMBER_ID = Deno.env.get('WA_PHONE_NUMBER_ID') || ''
const WA_ACCESS_TOKEN = Deno.env.get('WA_ACCESS_TOKEN') || ''
const WA_APP_SECRET = Deno.env.get('WA_APP_SECRET') || ''
const WA_VERIFY_TOKEN = Deno.env.get('WA_VERIFY_TOKEN') || 'sitesathi_webhook_2025'

// ── Helpers ──────────────────────────────────────────────────────

function json(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function today(): string {
  return new Date().toISOString().split('T')[0]
}

// Meta sends digits-only ("919876543210"); the owner may have registered
// "+91 98765…". Normalize to digits and compare, trying the bare 10-digit
// form too, so either stored style matches.
function normalizePhones(raw: string): string[] {
  const digits = String(raw || '').replace(/\D/g, '')
  const forms = new Set<string>()
  if (digits) forms.add(digits)
  if (digits.length === 12 && digits.startsWith('91')) forms.add(digits.slice(2))
  return [...forms]
}

async function lookupMember(phone: string) {
  const forms = normalizePhones(phone)
  for (const form of forms) {
    const { data } = await db
      .from('team_members')
      .select('id, org_id, name, role, site_id, phone')
      .eq('phone', form)
      .maybeSingle()
    if (data) {
      // canonicalize: return the row's own stored phone so outbound sends
      // use the format the owner registered (still digits → Meta accepts both)
      return { ...data, phone: form }
    }
  }
  // Fall back: member phone stored with formatting ("+91 98…") — fetch and compare locally
  const { data: orgMembers } = await db.from('team_members').select('id, org_id, name, role, site_id, phone')
  if (orgMembers) {
    for (const m of orgMembers) {
      if (normalizePhones(m.phone || '').some(f => forms.includes(f))) return { ...m, phone: forms[0] }
    }
  }
  return null
}

// material_requests.deliveries require a site; members bootstrapped by
// ensureOrg() have no site_id yet → fall back to the org's first site
async function resolveSiteId(member: { org_id: string; site_id?: string | null }): Promise<string | null> {
  if (member.site_id) return member.site_id
  const { data } = await db.from('sites').select('id').eq('org_id', member.org_id).limit(1)
  return data?.[0]?.id ?? null
}

async function verifyMetaSignature(rawBody: string, signature: string | null): Promise<boolean> {
  if (!WA_APP_SECRET) return true // dev: skip verification until app secret is set
  const encoder = new TextEncoder()
  const keyData = encoder.encode(WA_APP_SECRET)
  const key = await crypto.subtle.importKey('raw', keyData, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const sig = await crypto.subtle.sign('HMAC', key, encoder.encode(rawBody))
  const expected = 'sha256=' + Array.from(new Uint8Array(sig))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
  return expected === signature.toLowerCase()
}

// ── Reply formatters (WhatsApp-safe: plain text + *bold* + `code`) ──

function fmtAttendanceSave(records: { role: string; count: number }[]): string {
  const total = records.reduce((s, r) => s + r.count, 0)
  const breakdown = records.map((r) => `${r.role}: ${r.count}`).join(' | ')
  return [
    `✅ *Attendance Saved — ${total} workers logged*`,
    '',
    breakdown,
    '',
    `_Saved at ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}_`,
  ].join('\n')
}

function fmtStatus(workersToday: number, pendingRequests: number, deliveriesToday: number): string {
  return [
    '📊 *Site Status*',
    '',
    `👷 Workers today: ${workersToday}`,
    `🧱 Pending requests: ${pendingRequests}`,
    `🚚 Deliveries today: ${deliveriesToday}`,
    '',
    '✅ Reply YES/NO to approve requests · Type HELP for commands',
  ].join('\n')
}

// ── Command execution (DB writes + owner notifications) ──────────

async function executeCommand(
  action: string,
  params: Record<string, unknown>,
  sender: { phone: string; name: string; role: string; orgId?: string },
): Promise<string> {
  switch (action) {
    case 'help':
      return [
        '🤖 *SiteSathi Bot — Commands*',
        '',
        '*📋 Attendance*',
        '• `12 mason 20 helper 4 carpenter`',
        '• `36 workers present`',
        '• `Rajesh absent today`',
        '• `Attendance` — today\'s summary',
        '',
        '*🚚 Delivery*',
        '• `Cement 196 bags delivered KA01AB1234`',
        '• `4 bags torn` — shortage',
        '',
        '*🧱 Material*',
        '• `Need 50 cement 5th floor`',
        '',
        '*💰 Worker*',
        '• `Balance` · `Advance 2000`',
        '',
        '*📊 Status* · *Bills* · `Yes` / `No`',
      ].join('\n')

    case 'attendance_log': {
      const records = (params.records as { role: string; count: number }[]) || []
      const member = await lookupMember(sender.phone)
      if (!member) return '❌ Your number is not registered on the team. Ask the owner to add you.'
      const siteId = await resolveSiteId(member)
      const { data: types } = await db
        .from('worker_types')
        .select('id, name')
        .eq('org_id', member.org_id)
      const typeMap: Record<string, string> = {}
      types?.forEach((t) => { typeMap[t.name.toLowerCase()] = t.id })

      const rows = records
        .map((r) => ({
          org_id: member.org_id,
          site_id: siteId,
          worker_type_id: typeMap[r.role.toLowerCase()] || null,
          date: today(),
          count: r.count,
        }))
        .filter((row) => row.worker_type_id !== null)

      if (rows.length > 0) {
        const { error } = await db.from('attendance').insert(rows)
        if (error) return `❌ Couldn't save attendance. ${error.message}`
      }
      return fmtAttendanceSave(records)
    }

    case 'delivery_log': {
      const member = await lookupMember(sender.phone)
      if (!member) return '❌ Not registered. Ask the owner to add your number.'
      const siteId = await resolveSiteId(member)
      if (!siteId) return '❌ Add a site to your org first (app → Sites → + Add site), then log the delivery.'

      // Resolve material by fuzzy name
      const materialName: string = String(params.material || '')
      const { data: materials } = await db
        .from('materials')
        .select('id')
        .eq('org_id', member.org_id)
        .ilike('name', `%${materialName}%`)
        const materialId = materials?.[0]?.id

      const qty = Number(params.quantity || 0)
      const { data, error } = await db
        .from('deliveries')
        .insert({
          org_id: member.org_id,
          site_id: siteId,
          material_id: materialId,
          challan_bags: qty,
          received_good: qty,
          vehicle_number: String(params.vehicle || null),
          logged_by: member.id,
        })
        .select()
        .maybeSingle()
      if (error) return `❌ Couldn't log delivery. ${error.message}`

      // Notify owner: delivery received
      await db.from('notifications').insert({
        org_id: member.org_id,
        type: 'delivery',
        title: `Delivery received — ${materialName}`,
        message: `${qty} ${String(params.unit || 'bags')} logged by ${sender.name}${params.vehicle ? ` (vehicle ${params.vehicle})` : ''}`,
        data: { delivery_id: data?.id, from_whatsapp: true },
      })

      let reply = [
        `✅ *Delivery Logged*`,
        '',
        `Material: ${materialName}`,
        `Received: ${qty} ${String(params.unit || 'bags')}`,
        ...(params.vehicle ? [`Vehicle: ${params.vehicle}`] : []),
        `Stock updated: +${qty}`,
        '',
        `_Logged at ${new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}_`,
      ].join('\n')
      return reply
    }

    case 'shortage_log': {
      const member = await lookupMember(sender.phone)
      if (!member) return '❌ Not registered.'
      const qty = Number(params.quantity || 0)
      await db.from('notifications').insert({
        org_id: member.org_id,
        type: 'shortage',
        title: `Delivery shortage — ${qty} units`,
        message: `${sender.name} reported ${qty} units short/damaged. Verify with storekeeper.`,
        data: { from_whatsapp: true },
      })
      return [`⚠️ *Shortage Logged*`, '', `${qty} units flagged. Storekeeper + owner notified.`, ''].join('\n')
    }

    case 'material_request': {
      const member = await lookupMember(sender.phone)
      if (!member) return '❌ Not registered. Ask the owner to add your number.'
      const siteId = await resolveSiteId(member)
      if (!siteId) return '❌ Add a site to your org first (app → Sites → + Add site), then raise the request.'
      const materialName = String(params.material || '')
      const { data: materials } = await db
        .from('materials')
        .select('id')
        .eq('org_id', member.org_id)
        .ilike('name', `%${materialName}%`)

      const { data: req, error } = await db
        .from('material_requests')
        .insert({
          org_id: member.org_id,
          site_id: siteId,
          material_id: materials?.[0]?.id,
          quantity: Number(params.quantity || 0),
          notes: String(params.floor || null),
          priority: String(params.priority || 'normal'),
          status: 'pending',
          requested_by: member.id,
        })
        .select()
        .maybeSingle()
      if (error) return `❌ Couldn't create request. ${error.message}`

      // Notify owner — this is what lights up the live dashboard
      await db.from('notifications').insert({
        org_id: member.org_id,
        type: 'approval',
        title: `Material request via WhatsApp${params.priority === 'urgent' ? ' — URGENT' : ''}`,
        message: `${materialName} — ${params.quantity} ${params.unit} — ${String(params.floor || 'site general')} — requested by ${sender.name}`,
        data: { entity_type: 'material_request', entity_id: req?.id, from_whatsapp: true },
      })

      return [
        `✅ *Material Request Created*`,
        '',
        `Material: ${materialName}`,
        `Qty: ${params.quantity} ${String(params.unit || 'units')}`,
        ...(params.floor ? [`Floor: ${params.floor}`] : []),
        `Priority: ${params.priority === 'urgent' ? '🔴 Urgent' : '🟡 Normal'}`,
        `Status: Pending → owner will be notified`,
        '',
        `_Request ID: ${String(req?.id || '').slice(-6).toUpperCase()}_`,
      ].join('\n')
    }

    case 'status': {
      const member = await lookupMember(sender.phone)
      if (!member) return '❌ Not registered.'
      const [{ data: att }, { data: reqs }, { data: dels }] = await Promise.all([
        db.from('attendance').select('count').eq('org_id', member.org_id).eq('date', today()),
        db.from('material_requests').select('id').eq('org_id', member.org_id).eq('status', 'pending'),
        db.from('deliveries').select('id').eq('org_id', member.org_id).eq('created_at', new Date().toISOString() + 'T00:00:00.000Z'),
      ])
      const workersToday = (att || []).reduce((s, r: { count?: number }) => s + (r.count || 0), 0)
      return fmtStatus(workersToday, reqs?.length || 0, dels?.length || 0)
    }

    case 'worker_balance': {
      const member = await lookupMember(sender.phone)
      if (!member) return '❌ Not registered.'
      const { data: ledgers } = await db
        .from('worker_ledger')
        .select('*')
        .eq('org_id', member.org_id)
        .eq('worker_name', member.name)
        .order('month', { ascending: false })
        .limit(1)
      const total = Number(ledgers?.[0]?.total_amount || 0)
      const pending = Number(ledgers?.[0]?.pending_amount || 0)
      return [
        `💰 *Payment Balance*`,
        '',
        `Name: ${member.name}`,
        `Total earned: ₹${total.toLocaleString('en-IN')}`,
        `Paid: ₹${(total - pending).toLocaleString('en-IN')}`,
        `Pending: ₹${pending.toLocaleString('en-IN')}`,
      ].join('\n')
    }

    case 'approve':
    case 'reject':
      // Approvals arrive via the owner's dashboard (or a later owner-phone flow).
      return action === 'approve'
        ? '✅ Noted. Approvals are done on the owner\'s dashboard — they\'ll see this and act.'
        : '❌ Noted. The owner will review on their dashboard.'

    default:
      return '😕 I didn\'t understand that. Type *HELP* to see what I can do.'
  }
}

// ── Meta reply (mock when unconfigured) ──────────────────────────

async function sendMetaReply(to: string, replyToMessageId: string | null, text: string) {
  if (!WA_PHONE_NUMBER_ID || !WA_ACCESS_TOKEN) {
    console.log(`[MOCK REPLY → ${to}]: ${text.slice(0, 120)}`)
    return { mock: true }
  }
  const url = `https://graph.facebook.com/${WA_API_VERSION}/${WA_PHONE_NUMBER_ID}/messages`
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${WA_ACCESS_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      recipient_type: 'individual',
      to,
      type: 'text',
      text: { body: text },
      ...(replyToMessageId ? { context: { message_id: replyToMessageId } } : {}),
    }),
  })
  return res.json()
}

// ── Core: process one inbound text message ────────────────────────

async function processInbound(phone: string, text: string, messageId: string | null) {
  const member = await lookupMember(phone)
  const sender = { phone, name: member?.name || 'Unknown', role: member?.role || 'worker', orgId: member?.org_id }

  const parsed = parseBotCommand(text)
  const reply = await executeCommand(parsed.action, parsed.params, sender)

  // Audit trail (drives the live ticker in the owner app)
  if (sender.orgId) {
    await db.from('whatsapp_messages').insert({
      org_id: sender.orgId,
      direction: 'inbound',
      phone,
      message_type: 'text',
      sender_name: sender.name,
      sender_role: sender.role,
      message_id: messageId,
      content: text,
      parsed_action: parsed.action,
      status: 'processed',
    })
    await db.from('whatsapp_messages').insert({
      org_id: sender.orgId,
      direction: 'outbound',
      phone,
      message_type: 'text',
      in_reply_to: messageId,
      content: reply,
      parsed_action: parsed.action,
      status: 'sent',
    })
  }

  await sendMetaReply(phone, messageId, reply)
  return reply
}

// ── Handler ────────────────────────────────────────────────────────

Deno.serve(async (req) => {
  // ── Meta handshake: GET ?hub.mode=subscribe ──
  if (req.method === 'GET') {
    const url = new URL(req.url)
    const mode = url.searchParams.get('hub.mode')
    const token = url.searchParams.get('hub.verify_token')
    const challenge = url.searchParams.get('hub.challenge')
    if (mode === 'subscribe' && token === WA_VERIFY_TOKEN) {
      return new Response(challenge || '', { status: 200 })
    }
    return new Response('Forbidden', { status: 403 })
  }

  if (req.method !== 'POST') {
    return json({ error: 'POST only' }, 405)
  }

  const rawBody = await req.text()

  // ── Dev-replay path: {"phone":"91...","text":"..."} ──
  // Lets you test end-to-end without a Meta number, via:
  //   curl -d '{"phone":"91...","text":"Need 50 cement"}' <fn-url>
  const contentType = req.headers.get('content-type') || ''
  if (contentType.includes('application/json')) {
    let payload: Record<string, unknown>
    try {
      payload = JSON.parse(rawBody)
    } catch {
      return json({ error: 'Invalid JSON' }, 400)
    }

    // Meta webhook payload → extract the first text message
    if (Array.isArray(payload.entry)) {
      // In prod (WA_APP_SECRET set), verify the Meta HMAC signature before trusting the payload
      if (WA_APP_SECRET) {
        const signature = req.headers.get('X-Hub-Signature-256')
        if (!(await verifyMetaSignature(rawBody, signature))) {
          return json({ error: 'Bad signature' }, 403)
        }
      }
      const messages: Array<{ from?: string; type?: string; id?: string; text?: { body?: string } }> =
        (payload.entry[0]?.changes?.[0]?.value?.messages as typeof messages) || []
      const msg = messages.find((m) => m?.type === 'text')
      if (!msg) return json({ status: 'ignored' })
      const reply = await processInbound(String(msg.from), (msg.text?.body || '').trim(), msg.id || null)
      return json({ status: 'ok', reply })
    }

    // ── Outbound from the owner app: { phone, message } ──
    // Approval confirmations + reminders travel through this function so
    // the Meta secrets stay server-side. Mock-logs until the WA_* secrets
    // are set; sends a real WhatsApp message once they are.
    const message = String(payload.message || '').trim()
    if (message) {
      const phone = String(payload.phone || '')
      if (!phone) return json({ error: 'Outbound needs "phone" and "message"' }, 400)
      const result = await sendMetaReply(phone, null, message)
      let status = result?.mock ? 'mock' : 'sent'
      if (!result?.mock && result?.error) status = 'failed'
      const member = await lookupMember(phone)
      if (member) {
        await db.from('whatsapp_messages').insert({
          org_id: member.org_id,
          direction: 'outbound',
          phone,
          message_type: 'text',
          content: message,
          parsed_action: 'owner_confirmation',
          status,
        })
      }
      return json({ status: 'ok', sent: status, to: phone })
    }

    // Dev-replay: { phone, text }
    const phone = String(payload.phone || '')
    const text = String(payload.text || '').trim()
    if (!phone || !text) return json({ error: 'Need "phone" and "text"' }, 400)
    const reply = await processInbound(phone, text, null)
    return json({ status: 'ok', reply })
  }

  // Meta webhook payloads are JSON — anything else, ignore politely
  return json({ status: 'ignored', reason: 'unexpected content-type' })
})
