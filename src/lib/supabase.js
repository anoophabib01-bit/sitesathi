import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://your-project.supabase.co'
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'your-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ── Auth helpers ───────────────────────────────────────────
export async function signInWithPhone(phone) {
  const { data, error } = await supabase.auth.signInWithOtp({
    phone,
  })
  if (error) throw error
  return data
}

export async function verifyOtp(phone, token) {
  const { data, error } = await supabase.auth.verifyOtp({
    phone,
    token,
    type: 'sms',
  })
  if (error) throw error
  return data
}

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

export async function getCurrentOrg() {
  const user = await getCurrentUser()
  if (!user) return null
  // maybeSingle: a first-run user has zero memberships (and maybeSingle
  // keeps this stable if a user is invited to several orgs)
  const { data } = await supabase
    .from('team_members')
    .select('id, org_id, role')
    .eq('user_id', user.id)
    .maybeSingle()
  return data
}

export async function getSessionUser() {
  const { data: { session }, error } = await supabase.auth.getSession()
  if (error || !session) return null
  return session.user
}

export async function signOut() {
  await supabase.auth.signOut()
  localStorage.removeItem('sitesathi_auth')
}

// ── Local auth session (survives WebView restarts) ──────────
const AUTH_KEY = 'sitesathi_auth'

export function saveLocalAuth(payload) {
  localStorage.setItem(AUTH_KEY, JSON.stringify(payload))
}

export function loadLocalAuth() {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function clearLocalAuth() {
  localStorage.removeItem(AUTH_KEY)
}

export async function signInEmail(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  saveLocalAuth({ email, uid: data.user.id, provider: 'password' })
  return data.user
}

export async function signUpEmail(email, password, name) {
  const { data, error } = await supabase.auth.signUp({ email, password, data: { full_name: name } })
  if (error) throw error
  saveLocalAuth({ email, uid: data.user.id, provider: 'password', needsConfirm: !data.session })
  return data
}

export async function signInPhone(phone) {
  const { data, error } = await supabase.auth.signInWithOtp({ phone })
  if (error) throw error
  saveLocalAuth({ phone, provider: 'sms', pending: true })
  return data
}

export async function verifyPhoneOtp(phone, token) {
  const { data, error } = await supabase.auth.verifyOtp({ phone, token, type: 'sms' })
  if (error) throw error
  saveLocalAuth({ phone, uid: data.user.id, provider: 'sms' })
  return data.user
}

export async function restoreSession() {
  const local = loadLocalAuth()
  if (!local) return null
  // Supabase persists its own session in localStorage — just check it
  const user = await getSessionUser()
  if (user) return user
  // No live session (SMS pending or app closed mid-flow) — keep local record,
  // caller can re-trigger OTP
  return { ...local, restored: true }
}

// ── Org helpers ────────────────────────────────────────────
export async function createOrg(name, phone, category = 'construction') {
  const user = await getCurrentUser()
  if (!user) throw new Error('Not authenticated')

  // Get free plan
  const { data: plan } = await supabase
    .from('plans')
    .select('id')
    .eq('name', 'Free')
    .single()

  const slug = `${(name || 'org').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'org'}-${Math.random().toString(36).slice(2, 8)}`

  const { data, error } = await supabase.from('organizations').insert({
    name,
    slug,
    phone,
    category,
    plan_id: plan?.id,
    settings: {
      brand_color: '#C85A3E',
      welcome_message: 'Welcome to SiteSathi!',
    },
  }).select().single()

  if (error) throw error

  // Create owner team member
  await supabase.from('team_members').insert({
    org_id: data.id,
    user_id: user.id,
    name: name,
    phone: phone,
    role: 'owner',
    joined_at: new Date().toISOString(),
  })

  return data
}

// Return the user's org membership, creating one on first run.
// Shape: { org_id, role } — same as getCurrentOrg().
// Creation goes through the create_org_for_user() RPC (SECURITY DEFINER),
// because RLS cannot let a user insert their own first team_members row.
// Falls back to createOrg() when the migration hasn't been applied yet —
// that still creates the org, so progress is made even pre-migration.
export async function ensureOrg() {
  const user = await getCurrentUser()
  if (!user) return null
  const existing = await getCurrentOrg()
  if (existing) return { org_id: existing.org_id, role: existing.role, memberId: existing.id || null }
  const name = user.user_metadata?.full_name || 'My Site'
  const phone = user.phone || user.email || user.id
  const { data, error } = await supabase.rpc('create_org_for_user', {
    p_name: name,
    p_phone: phone,
  })
  if (error && !/does not exist/i.test(error.message)) throw error
  const row = Array.isArray(data) ? data[0] : data
  if (row?.org_id) return { org_id: row.org_id, role: row.role || 'owner', memberId: row.member_id || null }
  // RPC not deployed yet → legacy path (org created; membership still pending)
  const org = await createOrg(name, phone)
  return { org_id: org.id, role: 'owner', memberId: null }
}

export async function getOrgDetails(orgId) {
  const { data } = await supabase
    .from('organizations')
    .select('*, plans(*)')
    .eq('id', orgId)
    .single()
  return data
}

// ── Sites & Floors ─────────────────────────────────────────
export async function getSites() {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id')
    .eq('user_id', user?.id)
    .single()

  if (!member) return []
  const { data } = await supabase
    .from('sites')
    .select('*, floors(*)')
    .eq('org_id', member.org_id)
    .order('created_at')
  return data || []
}

export async function createSite(name, address, city, state) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id')
    .eq('user_id', user?.id)
    .single()

  const { data, error } = await supabase.from('sites').insert({
    org_id: member.org_id,
    name,
    address,
    city,
    state,
  }).select().single()

  if (error) throw error
  return data
}

export async function getFloors(siteId) {
  const { data } = await supabase
    .from('floors')
    .select('*')
    .eq('site_id', siteId)
    .order('level')
  return data || []
}

export async function createFloor(siteId, name, level) {
  const { data, error } = await supabase.from('floors').insert({
    site_id: siteId,
    name,
    level,
  }).select().single()
  if (error) throw error
  return data
}

// ── Team management ────────────────────────────────────────
export async function getTeamMembers(orgId) {
  const { data } = await supabase
    .from('team_members')
    .select('*')
    .eq('org_id', orgId)
    .order('role')
  return data || []
}

export async function inviteMember(orgId, email, phone, role, siteId = null) {
  const token = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15)
  const { data, error } = await supabase.from('invites').insert({
    org_id: orgId,
    site_id: siteId,
    email,
    phone,
    role,
    token,
    expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
  }).select().single()
  if (error) throw error
  return data
}

export async function getInvites(orgId) {
  const { data } = await supabase
    .from('invites')
    .select('*')
    .eq('org_id', orgId)
    .is('accepted_at', null)
    .gt('expires_at', new Date().toISOString())
  return data || []
}

// ── Worker types ───────────────────────────────────────────
export async function getWorkerTypes(orgId) {
  const { data } = await supabase
    .from('worker_types')
    .select('*')
    .eq('org_id', orgId)
    .order('name')
  return data || []
}

export async function createWorkerType(orgId, name, dailyRate, category) {
  const { data, error } = await supabase.from('worker_types').insert({
    org_id: orgId,
    name,
    daily_rate: dailyRate,
    category,
  }).select().single()
  if (error) throw error
  return data
}

// ── Attendance ─────────────────────────────────────────────
export async function saveAttendance(siteId, floorId, records) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id')
    .eq('user_id', user?.id)
    .single()

  const today = new Date().toISOString().split('T')[0]
  const rows = records.map(r => ({
    org_id: member.org_id,
    site_id: siteId,
    floor_id: floorId,
    worker_type_id: r.worker_type_id,
    date: today,
    count: r.count,
    overtime: r.overtime || null,
    notes: r.notes || null,
    recorded_by: member.id,
  }))

  const { data, error } = await supabase.from('attendance').insert(rows).select()
  if (error) throw error
  return data
}

export async function getAttendance(siteId, startDate, endDate) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id')
    .eq('user_id', user?.id)
    .single()

  const { data } = await supabase
    .from('attendance')
    .select('*, worker_types(name, category)')
    .eq('org_id', member.org_id)
    .eq('site_id', siteId)
    .gte('date', startDate)
    .lte('date', endDate)
    .order('date')
  return data || []
}

// ── Materials ──────────────────────────────────────────────
export async function getMaterials(orgId) {
  const { data } = await supabase
    .from('materials')
    .select('*')
    .eq('org_id', orgId)
    .order('category')
  return data || []
}

export async function createMaterial(orgId, name, unit, category, lowStockThreshold) {
  const { data, error } = await supabase.from('materials').insert({
    org_id: orgId,
    name,
    unit,
    category,
    low_stock_threshold: lowStockThreshold || 50,
  }).select().single()
  if (error) throw error
  return data
}

// Find the org's material row for a name (case-insensitive), creating it on
// miss so requests can always reference a real material_id.
export async function resolveMaterial(orgId, name, unit = 'bags', category = null) {
  const wanted = (name || '').trim().toLowerCase()
  if (!wanted) throw new Error('Material name required')
  const { data } = await supabase
    .from('materials')
    .select('id')
    .eq('org_id', orgId)
    .ilike('name', wanted)
    .limit(1)
  if (data?.length) return { id: data[0].id }
  return createMaterial(orgId, wanted, unit, category)
}

// ── Material requests ──────────────────────────────────────
export async function submitMaterialRequest(req) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id, id')
    .eq('user_id', user?.id)
    .single()

  const { data, error } = await supabase.from('material_requests').insert({
    ...req,
    org_id: member.org_id,
    requested_by: member.id,
    status: 'pending',
  }).select().single()
  if (error) throw error

  // Trigger notification
  await createNotification(member.org_id, null, 'approval', 'Material request', `New request for ${req.quantity} units of material`, { entity_type: 'material_request', entity_id: data.id })

  return data
}

export async function getMaterialRequests(siteId) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id')
    .eq('user_id', user?.id)
    .single()

  const { data } = await supabase
    .from('material_requests')
    .select('*, materials(name, unit), requested_by(name, phone), approved_by(name, phone)')
    .eq('org_id', member.org_id)
    .eq('site_id', siteId)
    .order('created_at', { ascending: false })
  return data || []
}

export async function approveMaterialRequest(requestId, approvedBy) {
  const { data, error } = await supabase
    .from('material_requests')
    .update({ status: 'approved', approved_by: approvedBy, updated_at: new Date() })
    .eq('id', requestId)
    .select()
    .single()
  if (error) throw error
  return data
}

// ── Stock ──────────────────────────────────────────────────
export async function getStock(siteId) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id')
    .eq('user_id', user?.id)
    .single()

  const { data } = await supabase
    .from('stock')
    .select('*, materials(name, unit, low_stock_threshold), floors(name)')
    .eq('org_id', member.org_id)
    .eq('site_id', siteId)
  return data || []
}

export async function updateStock(siteId, floorId, materialId, quantityChange) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id')
    .eq('user_id', user?.id)
    .single()

  // Get current stock
  const { data: existing } = await supabase
    .from('stock')
    .select('*')
    .eq('org_id', member.org_id)
    .eq('site_id', siteId)
    .eq('floor_id', floorId)
    .eq('material_id', materialId)
    .single()

  const newQty = (existing?.quantity || 0) + quantityChange

  if (existing) {
    const { data, error } = await supabase
      .from('stock')
      .update({ quantity: Math.max(0, newQty), last_updated: new Date() })
      .eq('id', existing.id)
      .select()
      .single()
    if (error) throw error
    return data
  } else {
    const { data, error } = await supabase
      .from('stock')
      .insert({
        org_id: member.org_id,
        site_id: siteId,
        floor_id: floorId,
        material_id: materialId,
        quantity: Math.max(0, quantityChange),
      })
      .select()
      .single()
    if (error) throw error
    return data
  }
}

// ── Deliveries ─────────────────────────────────────────────
export async function submitDelivery(del) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id, id')
    .eq('user_id', user?.id)
    .single()

  const shortage = del.challan_bags - del.received_good

  const { data, error } = await supabase.from('deliveries').insert({
    ...del,
    org_id: member.org_id,
    shortage,
    logged_by: member.id,
  }).select().single()

  if (error) throw error

  // Update stock
  await updateStock(del.site_id, del.floor_id, del.material_id, del.received_good)

  // Alert if shortage
  if (shortage > 0) {
    await createNotification(
      member.org_id, null, 'shortage', 'Delivery shortage',
      `${shortage} bags short on delivery for ${del.challan_number || 'N/A'}`,
      { entity_type: 'delivery', entity_id: data.id }
    )
  }

  return data
}

export async function getDeliveries(siteId) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id')
    .eq('user_id', user?.id)
    .single()

  const { data } = await supabase
    .from('deliveries')
    .select('*, materials(name, unit)')
    .eq('org_id', member.org_id)
    .eq('site_id', siteId)
    .order('created_at', { ascending: false })
  return data || []
}

// ── Daily reports ──────────────────────────────────────────
export async function submitDailyReport(report) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id, id')
    .eq('user_id', user?.id)
    .single()

  const { data, error } = await supabase.from('daily_reports').insert({
    ...report,
    org_id: member.org_id,
    submitted_by: member.id,
  }).select().single()

  if (error) throw error

  // Update site progress
  if (report.progress_percent) {
    await supabase
      .from('sites')
      .update({ progress_percent: report.progress_percent })
      .eq('id', report.site_id)
  }

  // Remind owner at 7 PM
  const hour = new Date().getHours()
  if (hour >= 18) {
    await createNotification(member.org_id, null, 'reminder', 'Daily report ready',
      `Daily progress report for ${report.date} is ready for review`,
      { entity_type: 'daily_report', entity_id: data.id }
    )
  }

  return data
}

export async function getDailyReports(siteId) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id')
    .eq('user_id', user?.id)
    .single()

  const { data } = await supabase
    .from('daily_reports')
    .select('*')
    .eq('org_id', member.org_id)
    .eq('site_id', siteId)
    .order('date', { ascending: false })
  return data || []
}

// ── Labour bills ───────────────────────────────────────────
export async function generateWeeklyBills(siteId, weekStart, weekEnd) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id, id')
    .eq('user_id', user?.id)
    .single()

  // Get attendance for the week
  const { data: attendance } = await supabase
    .from('attendance')
    .select('*, worker_types(name, daily_rate)')
    .eq('org_id', member.org_id)
    .eq('site_id', siteId)
    .gte('date', weekStart)
    .lte('date', weekEnd)

  // Aggregate by worker type
  const byWorker = {}
  attendance?.forEach(a => {
    const key = a.worker_type_id
    if (!byWorker[key]) {
      byWorker[key] = { worker_type_id: key, worker_name: a.worker_types?.name || 'Unknown', days: 0, rate: a.worker_types?.daily_rate || 0 }
    }
    byWorker[key].days += a.count
  })

  const bills = []
  for (const [wtId, w] of Object.entries(byWorker)) {
    const subtotal = w.days * w.rate
    const tds = subtotal * 0.01
    const total = subtotal - tds

    const { data, error } = await supabase.from('labour_bills').insert({
      org_id: member.org_id,
      site_id: siteId,
      worker_type_id: wtId,
      worker_name: w.worker_name,
      start_date: weekStart,
      end_date: weekEnd,
      days_worked: w.days,
      daily_rate: w.rate,
      subtotal,
      tds_amount: tds,
      total_amount: total,
    }).select().single()

    if (!error) {
      bills.push(data)

      // Update worker ledger
      await supabase.from('worker_ledger').upsert({
        org_id: member.org_id,
        site_id: siteId,
        worker_name: w.worker_name,
        worker_type: w.worker_name,
        month: weekStart.substring(0, 7) + '-01',
        total_days: w.days,
        total_amount: subtotal,
        pending_amount: total,
      }, { onConflict: ['org_id', 'site_id', 'worker_name', 'month'] })
    }
  }

  // Notify owner
  await createNotification(member.org_id, null, 'bill', 'Weekly labour bills ready',
    `${bills.length} bills generated for ${weekStart} to ${weekEnd}`,
    { entity_type: 'labour_bills' }
  )

  return bills
}

export async function getLabourBills(siteId) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id')
    .eq('user_id', user?.id)
    .single()

  const { data } = await supabase
    .from('labour_bills')
    .select('*, worker_types(name)')
    .eq('org_id', member.org_id)
    .eq('site_id', siteId)
    .order('start_date', { ascending: false })
  return data || []
}

export async function getWorkerLedger(siteId) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id')
    .eq('user_id', user?.id)
    .single()

  const { data } = await supabase
    .from('worker_ledger')
    .select('*')
    .eq('org_id', member.org_id)
    .eq('site_id', siteId)
    .order('month', { ascending: false })
  return data || []
}

// Mark a worker's pending balance as paid. Locates the ledger row by the
// worker's name + latest month (the ledger is keyed per worker/month).
export async function updateWorkerLedger(siteId, workerName, { paidAmount = 0 } = {}) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id')
    .eq('user_id', user?.id)
    .single()

  // Latest month for this worker
  const { data: latest } = await supabase
    .from('worker_ledger')
    .select('id')
    .eq('org_id', member.org_id)
    .eq('site_id', siteId)
    .eq('worker_name', workerName)
    .order('month', { ascending: false })
    .limit(1)

  if (!latest?.length) return null

  const { data, error } = await supabase
    .from('worker_ledger')
    .update({ paid_amount: paidAmount, updated_at: new Date().toISOString() })
    .eq('id', latest[0].id)
    .select()
    .single()
  if (error) throw error
  return data
}

// ── Subcontractor bills ────────────────────────────────────
export async function createSubcontractorBill(bill) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id')
    .eq('user_id', user?.id)
    .single()

  const tds = bill.amount * (bill.tds_percent || 1) / 100
  const { data, error } = await supabase.from('subcontractor_bills').insert({
    ...bill,
    org_id: member.org_id,
    tds_amount: tds,
    total_amount: bill.amount - tds,
  }).select().single()
  if (error) throw error
  return data
}

export async function getSubcontractorBills(siteId) {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id')
    .eq('user_id', user?.id)
    .single()

  const { data } = await supabase
    .from('subcontractor_bills')
    .select('*')
    .eq('org_id', member.org_id)
    .eq('site_id', siteId)
    .order('created_at', { ascending: false })
  return data || []
}

// ── Notifications ──────────────────────────────────────────
export async function createNotification(orgId, userId, type, title, message, data = {}) {
  const { data: notif, error } = await supabase.from('notifications').insert({
    org_id: orgId,
    user_id: userId,
    type,
    title,
    message,
    data,
  }).select().single()
  if (error) throw error
  return notif
}

export async function getNotifications() {
  const user = await getCurrentUser()
  const { data: member } = await supabase
    .from('team_members')
    .select('org_id, id')
    .eq('user_id', user?.id)
    .single()

  const { data } = await supabase
    .from('notifications')
    .select('*')
    .eq('org_id', member.org_id)
    .or(`user_id.eq.${member.id},user_id.is.null`)
    .order('created_at', { ascending: false })
  return data || []
}

export async function markNotificationRead(notifId) {
  await supabase.from('notifications').update({ read: true }).eq('id', notifId)
}

// ── Admin: super admin view ────────────────────────────────
export async function getAllOrgs() {
  const { data } = await supabase
    .from('organizations')
    .select('*, plans(*), team_members(count)')
    .order('created_at', { ascending: false })
  return data || []
}

export async function getOrgStats(orgId) {
  const [sitesRes, teamRes, billsRes, deliveriesRes] = await Promise.all([
    supabase.from('sites').select('count', { count: 'exact', head: true }).eq('org_id', orgId),
    supabase.from('team_members').select('count', { count: 'exact', head: true }).eq('org_id', orgId),
    supabase.from('labour_bills').select('count, total_amount', { count: 'exact', head: true }).eq('org_id', orgId),
    supabase.from('deliveries').select('count', { count: 'exact', head: true }).eq('org_id', orgId),
  ])
  return {
    sites: sitesRes.count || 0,
    team: teamRes.count || 0,
    bills: billsRes.count || 0,
    billTotal: billsRes.data?.reduce((s, b) => s + (b.total_amount || 0), 0) || 0,
    deliveries: deliveriesRes.count || 0,
  }
}

// ── WhatsApp Business API ──────────────────────────────────
const WA_API_VERSION = 'v18.0'
const WA_PHONE_NUMBER_ID = import.meta.env.VITE_WA_PHONE_NUMBER_ID
const WA_ACCESS_TOKEN = import.meta.env.VITE_WA_ACCESS_TOKEN

async function sendWAMessage(toPhone, messageType, content, templateName) {
  if (!WA_PHONE_NUMBER_ID || !WA_ACCESS_TOKEN) {
    return { mock: true, to: toPhone, content }
  }

  const url = `https://graph.facebook.com/${WA_API_VERSION}/${WA_PHONE_NUMBER_ID}/messages`
  const body = {
    messaging_product: 'whatsapp',
    recipient_type: 'individual',
    to: toPhone,
    type: messageType,
    ...(messageType === 'text' ? { text: { body: content } } : {}),
    ...(messageType === 'template' ? { template: { name: templateName, language: { code: 'en' } } } : {}),
  }

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${WA_ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body),
  })

  const result = await res.json()

  const user = await getCurrentUser()
  const { data: member } = user ? await supabase
    .from('team_members')
    .select('org_id')
    .eq('user_id', user.id)
    .single() : { data: null }

  if (member?.org_id) {
    await supabase.from('whatsapp_messages').insert({
      org_id: member.org_id,
      direction: 'outbound',
      phone: toPhone,
      message_type: messageType,
      template_name: templateName || null,
      content: typeof content === 'string' ? content : JSON.stringify(content),
      status: res.ok ? 'sent' : 'failed',
      error: result.error?.message || null,
    })
  }

  return result
}

export async function sendAttendanceWA(toPhone, site, workers) {
  const lines = ['📋 *Attendance Report*', '', `Site: ${site}`, '', ...Object.entries(workers).map(([role, count]) => `• ${role}: ${count}`)]
  return sendWAMessage(toPhone, 'text', lines.join('\n'))
}

export async function sendDeliveryWA(toPhone, material, received, challan, damaged) {
  const msg = `🚚 *Delivery Logged*\n\nMaterial: ${material}\nReceived: ${received}/${challan}\nDamaged: ${damaged}\n\n${damaged > 0 ? '⚠️ Shortage noted — photo attached' : '✅ All good'}`
  return sendWAMessage(toPhone, 'text', msg)
}

export async function sendDailyReportWA(toPhone, site, date, progress) {
  const msg = `📷 *Daily Progress Report*\n\nSite: ${site}\nDate: ${date}\nProgress: ${progress}%\n\nPhotos sent above.`
  return sendWAMessage(toPhone, 'text', msg)
}

export async function sendLabourBillWA(toPhone, bill) {
  const msg = `🧾 *Labour Bill Ready*\n\nPeriod: ${bill.start_date} to ${bill.end_date}\nTotal: ₹${bill.total_amount.toLocaleString()}\n\nReply YES to approve or NO to reject.`
  return sendWAMessage(toPhone, 'text', msg)
}

export async function sendPaymentReceiptWA(toPhone, receipt) {
  const msg = `✅ *Payment Received*\n\nWorker: ${receipt.worker_name}\nAmount: ₹${receipt.amount.toLocaleString()}\nUTR: ${receipt.utr}\nPaid on: ${receipt.paid_at}\n\nReceipt sent to worker's WhatsApp.`
  return sendWAMessage(toPhone, 'text', msg)
}

export async function sendApprovalWA(toPhone, requestType, details) {
  const msg = `🔔 *Approval Required*\n\nType: ${requestType}\n${details}\n\nReply YES to approve or NO to reject.`
  return sendWAMessage(toPhone, 'text', msg)
}

// Outbound from the owner app → field phone, through the edge function so
// the Meta secrets never reach the browser. Returns { sent: 'sent'|'mock'|'failed' }.
const waWebhookUrl = `${supabaseUrl}/functions/v1/whatsapp-webhook`

export async function sendWAConfirmation(toPhone, message) {
  const res = await fetch(waWebhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${supabaseAnonKey}` },
    body: JSON.stringify({ phone: String(toPhone), message }),
  })
  const result = await res.json()
  if (result.error) throw new Error(result.error)
  return result
}
