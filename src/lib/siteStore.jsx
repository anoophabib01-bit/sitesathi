// ═══════════════════════════════════════════════════════════
//  SiteSathi — Central Data Store
//  Single source of truth for all screens via React Context + useReducer
// ═══════════════════════════════════════════════════════════

import { createContext, useContext, useReducer, useEffect, useMemo, useCallback } from 'react'

// ── Constants ───────────────────────────────────────────────

const TERRACOTTA = '#C85A3E'
const WHATSAPP_GREEN = '#25D366'
const DAY_MS = 86_400_000

// ── Helpers ─────────────────────────────────────────────────

const uid = (prefix = 'id') => `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`

function fmt(n) {
  if (n == null || isNaN(n)) return '₹0'
  if (n >= 1e7) return `₹${(n / 1e7).toFixed(2)}Cr`
  if (n >= 1e5) return `₹${(n / 1e5).toFixed(2)}L`
  if (n >= 1e3) return `₹${(n / 1e3).toFixed(1)}K`
  return `₹${n}`
}

function todayStr() {
  return new Date().toISOString().slice(0, 10)
}

function hoursAgo(dateStr) {
  if (!dateStr) return null
  const diff = Date.now() - new Date(dateStr).getTime()
  return Math.floor(diff / 3_600_000)
}

// ── Initial State ───────────────────────────────────────────

const INITIAL_STATE = {
  // ── Org / Site ──────────────────────────────────────────
  currentOrg: {
    id: 'org_001',
    name: 'Katwe Constructions',
    phone: '+91 88842 04086',
    plan: 'professional',
    settings: {
      currency: 'INR',
      dateFormat: 'DD/MM/YYYY',
      notificationsEnabled: true,
      reminderHours: 2,
    },
  },
  currentSite: {
    id: 'site_001',
    name: 'Katwe Villa — 60×40',
    address: 'Harihar, Karnataka',
    client: 'Pooja Katwe | 8884204086',
    progress_percent: 15,
    budget_total: 72_00_000,
    floors: 'G+1 + Terrace',
    plot_size: '60×40 ft',
    structure: 'RCC frame + 4.5"+9" brick walls',
  },

  // ── People ──────────────────────────────────────────────
  teamMembers: [
    { id: 'tm_001', name: 'Pooja Katwe', role: 'owner', phone: '+91 88842 04086', site_id: 'site_001', is_active: true, last_active: new Date(Date.now() - 30_000).toISOString() },
    { id: 'tm_002', name: 'Ramesh Supervisor', role: 'supervisor', phone: '+91 98765 43211', site_id: 'site_001', is_active: true, last_active: new Date(Date.now() - 600_000).toISOString() },
    { id: 'tm_003', name: 'Manju Storekeeper', role: 'storekeeper', phone: '+91 98765 43213', site_id: 'site_001', is_active: true, last_active: new Date(Date.now() - 7_200_000).toISOString() },
  ],

  workers: [
    { id: 'w_001', name: 'Mallikarjun', role: 'mason', daily_wage: 800, phone: '+91 98765 43201', joined_at: '2026-01-10' },
    { id: 'w_002', name: 'Shankar', role: 'mason', daily_wage: 750, phone: '+91 98765 43202', joined_at: '2026-01-15' },
    { id: 'w_003', name: 'Raju', role: 'helper', daily_wage: 450, phone: '+91 98765 43203', joined_at: '2026-02-01' },
    { id: 'w_004', name: 'Suresh H', role: 'helper', daily_wage: 450, phone: '+91 98765 43204', joined_at: '2026-02-10' },
    { id: 'w_005', name: 'Kiran', role: 'bar_bender', daily_wage: 700, phone: '+91 98765 43205', joined_at: '2026-01-20' },
    { id: 'w_006', name: 'Basavaraj', role: 'carpenter', daily_wage: 650, phone: '+91 98765 43206', joined_at: '2026-01-25' },
    { id: 'w_007', name: 'Prakash S', role: 'plumber', daily_wage: 700, phone: '+91 98765 43207', joined_at: '2026-03-01' },
    { id: 'w_008', name: 'Ramesh E', role: 'electrician', daily_wage: 700, phone: '+91 98765 43208', joined_at: '2026-03-05' },
  ],

  // ── Attendance ──────────────────────────────────────────
  attendance: [
    { id: 'att_001', date: todayStr(), worker_id: 'w_001', worker_name: 'Ganesh', role: 'mason', present: true, ot_hours: 1, daily_wage: 700, advance: 0, deductions: 0, remarks: '', recorded_by: 'tm_001' },
    { id: 'att_002', date: todayStr(), worker_id: 'w_002', worker_name: 'Ravi', role: 'mason', present: true, ot_hours: 0, daily_wage: 700, advance: 0, deductions: 0, remarks: '', recorded_by: 'tm_001' },
    { id: 'att_003', date: todayStr(), worker_id: 'w_003', worker_name: 'Prakash', role: 'mason', present: true, ot_hours: 0, daily_wage: 650, advance: 0, deductions: 0, remarks: '', recorded_by: 'tm_001' },
    { id: 'att_004', date: todayStr(), worker_id: 'w_004', worker_name: 'Babu', role: 'helper', present: true, ot_hours: 2, daily_wage: 400, advance: 0, deductions: 0, remarks: '', recorded_by: 'tm_001' },
    { id: 'att_005', date: todayStr(), worker_id: 'w_005', worker_name: 'Kumar', role: 'helper', present: true, ot_hours: 0, daily_wage: 400, advance: 200, deductions: 0, remarks: 'Advance', recorded_by: 'tm_001' },
    { id: 'att_006', date: todayStr(), worker_id: 'w_006', worker_name: 'Vijay', role: 'bar_bender', present: true, ot_hours: 1, daily_wage: 550, advance: 0, deductions: 0, remarks: '', recorded_by: 'tm_001' },
    { id: 'att_007', date: todayStr(), worker_id: 'w_007', worker_name: 'Arun', role: 'carpenter', present: false, ot_hours: 0, daily_wage: 600, advance: 0, deductions: 0, remarks: 'Leave', recorded_by: 'tm_001' },
  ],
  todayAttendance: { mason: 2, helper: 2, carpenter: 1, bar_bender: 1, plumber: 0, electrician: 1 },
  attendanceLoggedToday: true,

  // ── Materials ───────────────────────────────────────────
  materials: [
    { id: 'mat_001', name: 'OPC 53 Cement', category: 'Cement', unit: 'bag', low_stock_threshold: 200 },
    { id: 'mat_002', name: 'TMT Fe500 Steel', category: 'Steel', unit: 'kg', low_stock_threshold: 1000 },
    { id: 'mat_003', name: 'River Sand', category: 'Sand', unit: 'cft', low_stock_threshold: 300 },
    { id: 'mat_004', name: 'Red Bricks (230mm)', category: 'Bricks', unit: 'nos', low_stock_threshold: 8000 },
    { id: 'mat_005', name: '6mm & 12mm Aggregate', category: 'Aggregate', unit: 'cft', low_stock_threshold: 150 },
    { id: 'mat_006', name: 'Waterproofing Chemical', category: 'Waterproofing', unit: 'ltr', low_stock_threshold: 50 },
    { id: 'mat_007', name: 'Vitrified Tiles 800×800', category: 'Tiles', unit: 'box', low_stock_threshold: 20 },
    { id: 'mat_008', name: 'Ceramic Tiles (bathroom)', category: 'Tiles', unit: 'box', low_stock_threshold: 15 },
  ],

  materialRequests: [
    { id: 'mr_001', material: 'OPC 53 Cement', qty: 150, unit: 'bag', needed: '2026-12-22', priority: 'high', status: 'pending', poNumber: 'PO-001', requestedBy: 'Ramesh Supervisor', approvedBy: '', floors: 'GF+1 slab', createdAt: '2026-12-19T10:30:00Z' },
    { id: 'mr_002', material: 'TMT Fe500 Steel 10mm', qty: 1000, unit: 'kg', needed: '2026-12-21', priority: 'medium', status: 'approved', poNumber: 'PO-002', requestedBy: 'Ramesh Supervisor', approvedBy: 'Pooja Katwe', floors: 'Columns & slab', createdAt: '2026-12-18T14:00:00Z' },
  ],

  // ── Delivery ────────────────────────────────────────────
  deliveries: [
    { id: 'del_001', material_id: 'mat_001', material_name: 'OPC 53 Cement', challan_bags: 100, received_good: 100, torn_or_wet: 0, shortage: 0, vehicle_no: 'KA 01 AB 1234', photo_urls: [], date: '2026-12-19', logged_by: 'tm_003' },
    { id: 'del_002', material_id: 'mat_004', material_name: 'Red Bricks', challan_bags: 5000, received_good: 5000, torn_or_wet: 0, shortage: 0, vehicle_no: 'KA 03 CD 5678', photo_urls: [], date: '2026-12-18', logged_by: 'tm_003' },
  ],

  // ── Stock ───────────────────────────────────────────────
  stock: [
    { id: 'stk_001', material_id: 'mat_001', material_name: 'OPC 53 Cement', floor_id: 'STORE', floor_name: 'Site Store', quantity: 280, unit: 'bag', threshold: 200 },
    { id: 'stk_002', material_id: 'mat_002', material_name: 'TMT Fe500 Steel', floor_id: 'STORE', floor_name: 'Site Store', quantity: 1800, unit: 'kg', threshold: 1000 },
    { id: 'stk_003', material_id: 'mat_004', material_name: 'Red Bricks (230mm)', floor_id: 'STORE', floor_name: 'Site Store', quantity: 12000, unit: 'nos', threshold: 8000 },
    { id: 'stk_004', material_id: 'mat_003', material_name: 'River Sand', floor_id: 'STORE', floor_name: 'Site Store', quantity: 350, unit: 'cft', threshold: 300 },
    { id: 'stk_005', material_id: 'mat_005', material_name: '6mm & 12mm Aggregate', floor_id: 'STORE', floor_name: 'Site Store', quantity: 180, unit: 'cft', threshold: 150 },
  ],

  // ── Reports ─────────────────────────────────────────────
  dailyReports: [
    { id: 'dr_001', date: '2026-12-19', progress_notes: 'Katwe Villa: GF brickwork 40% done. Column shuttering started. 8 workers on site.', progress_percent: 15, submitted_by: 'Ramesh Supervisor', sent: true },
  ],
  lastReportDate: '2026-12-19',

  // ── Bills ───────────────────────────────────────────────
  labourBills: [
    { id: 'lb_001', worker_name: 'Mallikarjun', days: 22, rate: 800, total: 17600, status: 'paid', period_start: '2026-12-01', period_end: '2026-12-22' },
    { id: 'lb_002', worker_name: 'Shankar', days: 20, rate: 750, total: 15000, status: 'paid', period_start: '2026-12-01', period_end: '2026-12-22' },
    { id: 'lb_003', worker_name: 'Raju', days: 22, rate: 450, total: 9900, status: 'pending', period_start: '2026-12-01', period_end: '2026-12-22' },
    { id: 'lb_004', worker_name: 'Suresh H', days: 20, rate: 450, total: 9000, status: 'pending', period_start: '2026-12-01', period_end: '2026-12-22' },
    { id: 'lb_005', worker_name: 'Kiran', days: 21, rate: 700, total: 14700, status: 'paid', period_start: '2026-12-01', period_end: '2026-12-22' },
    { id: 'lb_006', worker_name: 'Basavaraj', days: 18, rate: 650, total: 11700, status: 'pending', period_start: '2026-12-01', period_end: '2026-12-22' },
    { id: 'lb_007', worker_name: 'Prakash S', days: 15, rate: 700, total: 10500, status: 'pending', period_start: '2026-12-01', period_end: '2026-12-22' },
    { id: 'lb_008', worker_name: 'Ramesh E', days: 20, rate: 700, total: 14000, status: 'paid', period_start: '2026-12-01', period_end: '2026-12-22' },
  ],

  // ── BOQ ─────────────────────────────────────────────────
  boqItems: [
    { id: 'boq_001', sno: 1, description: 'Earthwork Excavation (foundation)', unit: 'cum', boq_qty: 200, boq_rate: 380, boq_amount: 76000, category: 'Earthwork', measured_qty: 180, billed_qty: 150, status: 'in_progress' },
    { id: 'boq_002', sno: 2, description: 'PCC under footing & plinth', unit: 'sqm', boq_qty: 140, boq_rate: 340, boq_amount: 47600, category: 'PCC', measured_qty: 130, billed_qty: 100, status: 'in_progress' },
    { id: 'boq_003', sno: 3, description: 'RCC in footing & columns', unit: 'cum', boq_qty: 35, boq_rate: 9500, boq_amount: 332500, category: 'RCC', measured_qty: 28, billed_qty: 20, status: 'in_progress' },
    { id: 'boq_004', sno: 4, description: 'RCC in GF+1 slab & beams (6" thick)', unit: 'cum', boq_qty: 45, boq_rate: 9000, boq_amount: 405000, category: 'RCC', measured_qty: 20, billed_qty: 0, status: 'in_progress' },
    { id: 'boq_005', sno: 5, description: 'Brickwork 4.5"+9" walls (GF+FF+Terrace)', unit: 'sqm', boq_qty: 1100, boq_rate: 440, boq_amount: 484000, category: 'Masonry', measured_qty: 600, billed_qty: 300, status: 'in_progress' },
    { id: 'boq_006', sno: 6, description: 'Internal plaster 12mm (all floors)', unit: 'sqm', boq_qty: 2200, boq_rate: 150, boq_amount: 330000, category: 'Plastering', measured_qty: 800, billed_qty: 0, status: 'in_progress' },
    { id: 'boq_007', sno: 7, description: 'External plaster 18mm', unit: 'sqm', boq_qty: 900, boq_rate: 170, boq_amount: 153000, category: 'Plastering', measured_qty: 0, billed_qty: 0, status: 'not_started' },
    { id: 'boq_008', sno: 8, description: 'Vitrified tile flooring (all floors)', unit: 'sqm', boq_qty: 250, boq_rate: 500, boq_amount: 125000, category: 'Flooring', measured_qty: 0, billed_qty: 0, status: 'not_started' },
    { id: 'boq_009', sno: 9, description: 'Bathroom ceramic tiling', unit: 'sqm', boq_qty: 80, boq_rate: 580, boq_amount: 46400, category: 'Flooring', measured_qty: 0, billed_qty: 0, status: 'not_started' },
    { id: 'boq_010', sno: 10, description: 'Primer + 2 coat emulsion painting', unit: 'sqm', boq_qty: 3600, boq_rate: 55, boq_amount: 198000, category: 'Painting', measured_qty: 0, billed_qty: 0, status: 'not_started' },
    { id: 'boq_011', sno: 11, description: 'Plumbing & sanitary (7 bathrooms + kitchen)', unit: 'point', boq_qty: 42, boq_rate: 8500, boq_amount: 357000, category: 'Plumbing', measured_qty: 0, billed_qty: 0, status: 'not_started' },
    { id: 'boq_012', sno: 12, description: 'Electrical wiring & fixtures (all floors)', unit: 'point', boq_qty: 120, boq_rate: 650, boq_amount: 78000, category: 'Electrical', measured_qty: 0, billed_qty: 0, status: 'not_started' },
    { id: 'boq_013', sno: 13, description: 'Compound wall (27.6m × 4.5")', unit: 'sqm', boq_qty: 124, boq_rate: 420, boq_amount: 52080, category: 'Masonry', measured_qty: 0, billed_qty: 0, status: 'not_started' },
    { id: 'boq_014', sno: 14, description: 'Main gate + automation (25.3" wide)', unit: 'nos', boq_qty: 1, boq_rate: 85000, boq_amount: 85000, category: 'Civil', measured_qty: 0, billed_qty: 0, status: 'not_started' },
    { id: 'boq_015', sno: 15, description: 'Staircase (glass + concrete, 19 steps)', unit: 'nos', boq_qty: 2, boq_rate: 65000, boq_amount: 130000, category: 'Civil', measured_qty: 0, billed_qty: 0, status: 'not_started' },
    { id: 'boq_016', sno: 16, description: 'Deck fabrication (MS flat bar + toughened glass)', unit: 'sqm', boq_qty: 412, boq_rate: 380, boq_amount: 156560, category: 'Fabrication', measured_qty: 0, billed_qty: 0, status: 'not_started' },
    { id: 'boq_017', sno: 17, description: 'False ceiling (GF+FF+TF — POP + gypsum)', unit: 'sqm', boq_qty: 1800, boq_rate: 120, boq_amount: 216000, category: 'Interior', measured_qty: 0, billed_qty: 0, status: 'not_started' },
    { id: 'boq_018', sno: 18, description: 'Aluminum window frames + glass (40 windows)', unit: 'nos', boq_qty: 40, boq_rate: 18000, boq_amount: 720000, category: 'Carpentry', measured_qty: 0, billed_qty: 0, status: 'not_started' },
    { id: 'boq_019', sno: 19, description: 'Doors (main + room + toilet — teak/engineered)', unit: 'nos', boq_qty: 18, boq_rate: 15000, boq_amount: 270000, category: 'Carpentry', measured_qty: 0, billed_qty: 0, status: 'not_started' },
    { id: 'boq_020', sno: 20, description: 'Terrace water proofing + heat resistance', unit: 'sqm', boq_qty: 950, boq_rate: 180, boq_amount: 171000, category: 'Waterproofing', measured_qty: 0, billed_qty: 0, status: 'not_started' },
  ],

  // ── Work Orders ─────────────────────────────────────────
  workOrders: [
    { id: 'wo_001', wo_number: 'WO-001', contractor: 'Ramesh Contractor', work_description: 'GF brickwork + column shuttering + PCC', category: 'Masonry', location: 'GF', boq_ref: 'boq_001,boq_002,boq_005', date_issued: '2026-12-05', date_required: '2027-02-15', status: 'in_progress', value: 250000, completion_percent: 30 },
    { id: 'wo_002', wo_number: 'WO-002', contractor: 'Arjun Electricals', work_description: 'Electrical rough-in for GF+1+Terrace', category: 'Electrical', location: 'GF+1+TF', boq_ref: 'boq_012', date_issued: '2026-12-10', date_required: '2027-03-01', status: 'pending', value: 45000, completion_percent: 0 },
    { id: 'wo_003', wo_number: 'WO-003', contractor: 'Sri Lakshmi Plumbing', work_description: 'Plumbing for 7 bathrooms + 2 kitchens', category: 'Plumbing', location: 'GF+1+TF', boq_ref: 'boq_011', date_issued: '2026-12-12', date_required: '2027-03-15', status: 'pending', value: 35000, completion_percent: 0 },
    { id: 'wo_004', wo_number: 'WO-004', contractor: 'Basavaraj Carpentry', work_description: 'Door frames + window frames (all 40 windows)', category: 'Carpentry', location: 'GF+1+TF', boq_ref: 'boq_018,boq_019', date_issued: '2026-12-15', date_required: '2027-04-01', status: 'pending', value: 80000, completion_percent: 0 },
  ],

  // ── Measurements ────────────────────────────────────────
  measurements: [
    { id: 'meas_001', date: '2026-12-19', contractor: 'Ramesh Contractor', description: 'GF brickwork 4.5"+9" walls', category: 'Masonry', location: 'GF', quantity: 420, unit: 'sqm', rate: 440, amount: 184800, remarks: 'Progressing — 38% of total', reference: 'WO-001', status: 'approved' },
    { id: 'meas_002', date: '2026-12-18', contractor: 'Ramesh Contractor', description: 'PCC under footing & plinth', category: 'PCC', location: 'GF', quantity: 120, unit: 'sqm', rate: 340, amount: 40800, remarks: 'Completed', reference: 'WO-001', status: 'approved' },
    { id: 'meas_003', date: '2026-12-17', contractor: 'Ramesh Contractor', description: 'Earthwork excavation for footing', category: 'Earthwork', location: 'GF', quantity: 175, unit: 'cum', rate: 380, amount: 66500, remarks: 'Completed', reference: 'WO-001', status: 'approved' },
  ],

  // ── RA Bills ────────────────────────────────────────────
  raBills: [
    { id: 'ra_001', bill_number: 'RA-001/26', contractor: 'Ramesh Contractor', period_start: '2026-12-01', period_end: '2026-12-15', items: [{ desc: 'Earthwork excavation 175 cum', amount: 66500 }, { desc: 'PCC under footing 120 sqm', amount: 40800 }, { desc: 'Brickwork 420 sqm', amount: 184800 }], subtotal: 292100, tds: 5842, retention: 14605, net_payable: 271653, status: 'pending', createdAt: '2026-12-19' },
  ],

  // ── Subcontractors ──────────────────────────────────────
  subcontractorBills: [
    { id: 'sb_001', contractor_name: 'Ramesh Contractor', work_description: 'GF excavation + PCC + Brickwork — RA-001', amount: 271653, status: 'pending', tds_amount: 5842, createdAt: '2026-12-19' },
  ],

  // ── Vendors ─────────────────────────────────────────────
  vendors: [
    { id: 'ven_001', name: 'Katwe Cement Suppliers', category: 'Cement', phone: '+91 88842 04085', address: 'Harihar, Davangere', gstin: '29AABCL1234R1ZX', pan: 'AABCL1234R', is_active: true, payment_status: 'Pending', pending_amount: 85000 },
    { id: 'ven_002', name: 'Harihar Steel Traders', category: 'Steel', phone: '+91 87654 32109', address: 'Koppikar Road, Harihar', gstin: '29AABCD5678N2ZY', pan: 'AABCD5678N', is_active: true, payment_status: 'Clear', pending_amount: 0 },
    { id: 'ven_003', name: 'Tungabhadra Sand & Bricks', category: 'Sand & Bricks', phone: '+91 76543 21098', address: 'Harihar, Davangere', gstin: '29AAEER1234P1ZW', pan: 'AAEER1234P', is_active: true, payment_status: 'Clear', pending_amount: 0 },
    { id: 'ven_004', name: 'Hubli Electricals', category: 'Electrical', phone: '+91 65432 10987', address: 'Koppikar Road, Hubli', gstin: '29AABME5678T7ZS', pan: 'AABME5678T', is_active: true, payment_status: 'Pending', pending_amount: 22000 },
    { id: 'ven_005', name: 'Davanagere Plumbing Supplies', category: 'Plumbing', phone: '+91 76543 21099', address: 'Davangere', gstin: '29AAPL5678Q1ZY', pan: 'AAPL5678Q', is_active: true, payment_status: 'Pending', pending_amount: 15000 },
  ],

  vendorRateHistory: [
    { id: 'vrh_001', vendor_id: 'ven_001', material: 'OPC 53 Cement', rate: 430, unit: 'bag', date: '2026-12-12', remarks: 'Current rate' },
    { id: 'vrh_002', vendor_id: 'ven_002', material: 'TMT Fe500 10mm', rate: 62, unit: 'kg', date: '2026-12-15', remarks: 'Stable' },
    { id: 'vrh_003', vendor_id: 'ven_003', material: 'River Sand', rate: 70, unit: 'cft', date: '2026-12-10', remarks: 'Current rate' },
    { id: 'vrh_004', vendor_id: 'ven_003', material: 'Red Bricks', rate: 9, unit: 'nos', date: '2026-12-10', remarks: 'Stable' },
  ],

  vendorPayments: [
    { id: 'vp_001', vendor_id: 'ven_001', bill_no: 'BL-101', date: '2026-12-01', amount: 120000, paid: 35000, tds: 2550, balance: 85000, mode: 'UPI' },
    { id: 'vp_002', vendor_id: 'ven_002', bill_no: 'BL-089', date: '2026-12-10', amount: 95000, paid: 95000, tds: 0, balance: 0, mode: 'NEFT' },
    { id: 'vp_003', vendor_id: 'ven_003', bill_no: 'BL-150', date: '2026-11-25', amount: 45000, paid: 45000, tds: 0, balance: 0, mode: 'Cash' },
    { id: 'vp_004', vendor_id: 'ven_004', bill_no: 'BL-201', date: '2026-12-15', amount: 28000, paid: 6000, tds: 0, balance: 22000, mode: 'UPI' },
    { id: 'vp_005', vendor_id: 'ven_005', bill_no: 'BL-301', date: '2026-12-18', amount: 20000, paid: 5000, tds: 0, balance: 15000, mode: 'Cash' },
  ],

  // ── Workers Ledger ──────────────────────────────────────
  workerLedger: [
    { id: 'wl_001', worker_name: 'Mallikarjun', worker_type: 'mason', month: 'December 2026', total_days: 22, total_amount: 17600, paid_amount: 17600, pending_amount: 0 },
    { id: 'wl_002', worker_name: 'Shankar', worker_type: 'mason', month: 'December 2026', total_days: 20, total_amount: 15000, paid_amount: 15000, pending_amount: 0 },
    { id: 'wl_003', worker_name: 'Raju', worker_type: 'helper', month: 'December 2026', total_days: 22, total_amount: 9900, paid_amount: 4950, pending_amount: 4950 },
    { id: 'wl_004', worker_name: 'Suresh H', worker_type: 'helper', month: 'December 2026', total_days: 20, total_amount: 9000, paid_amount: 0, pending_amount: 9000 },
    { id: 'wl_005', worker_name: 'Kiran', worker_type: 'bar_bender', month: 'December 2026', total_days: 21, total_amount: 14700, paid_amount: 14700, pending_amount: 0 },
    { id: 'wl_006', worker_name: 'Basavaraj', worker_type: 'carpenter', month: 'December 2026', total_days: 18, total_amount: 11700, paid_amount: 5850, pending_amount: 5850 },
    { id: 'wl_007', worker_name: 'Prakash S', worker_type: 'plumber', month: 'December 2026', total_days: 15, total_amount: 10500, paid_amount: 0, pending_amount: 10500 },
    { id: 'wl_008', worker_name: 'Ramesh E', worker_type: 'electrician', month: 'December 2026', total_days: 20, total_amount: 14000, paid_amount: 14000, pending_amount: 0 },
  ],

  // ── Client Invoices ─────────────────────────────────────
  clientInvoices: [
    { id: 'ci_001', invoice_number: 'INV-001', client_name: 'Pooja Katwe (Owner)', period_start: '2026-12-01', period_end: '2026-12-15', items: [{ desc: 'Earthwork excavation + PCC + brickwork', amount: 292100 }], subtotal: 292100, gst: 52578, tds: 0, grand_total: 344678, status: 'pending', createdAt: '2026-12-16' },
  ],

  clientPayments: [
    { id: 'cp_001', invoice_id: 'ci_001', date: '2026-12-20', amount: 200000, mode: 'UPI', utr: 'UPI987654321', balance: 144678 },
  ],

  // ── Financial ───────────────────────────────────────────
  budget: {
    total: 72_00_000,
    categories: {
      materials: 30_00_000,
      labour: 22_00_000,
      subcontract: 12_00_000,
      equipment: 3_00_000,
      overheads: 5_00_000,
    },
  },

  actualSpend: {
    materials: 8_50_000,
    labour: 5_20_000,
    subcontract: 3_80_000,
    equipment: 1_10_000,
    overheads: 1_50_000,
  },

  // ── Statutory ───────────────────────────────────────────
  pfRecords: [
    { month: '2026-11', total_wages: 210000, epf: 25200, eps: 16800, admin_charges: 2100, total_deposit: 44100, status: 'submitted' },
    { month: '2026-12', total_wages: 228500, epf: 27420, eps: 18280, admin_charges: 2285, total_deposit: 47985, status: 'pending' },
  ],

  esicRecords: [
    { month: '2026-11', total_wages: 210000, employee_contrib: 3150, employer_contrib: 13650, total: 16800, status: 'submitted' },
    { month: '2026-12', total_wages: 228500, employee_contrib: 3428, employer_contrib: 14702, total: 18130, status: 'pending' },
  ],

  bonusRecords: [
    { month: '2026-11', workers_count: 7, total_bonus: 35000, status: 'paid' },
  ],

  // ── Safety ──────────────────────────────────────────────
  safetyChecklist: [
    { date: '2026-12-18', items: [{ text: 'Helmets worn at site', checked: true, checked_by: 'tm_001' }, { text: 'Barricades in place', checked: true, checked_by: 'tm_001' }, { text: 'Fire extinguisher checked', checked: false, checked_by: '' }], score: 67, submitted_by: 'Ramesh Kumar' },
  ],

  incidents: [
    { id: 'inc_001', date: '2026-12-15', type: 'Minor injury', severity: 'low', location: '14th Floor', persons: 'Helper Raju', description: 'Small cut on hand while handling rebar', action: 'First aid applied, reported to supervisor', reported_by: 'tm_001', status: 'closed' },
  ],

  tools: [
    { id: 'tool_001', name: 'Vibrator 5HP', category: 'Equipment', quantity: 2, available: 1, assigned_to: 'Ramesh Kumar', condition: 'Good', last_maintenance: '2026-11-15', next_maintenance: '2026-01-15' },
    { id: 'tool_002', name: 'Welding Set', category: 'Equipment', quantity: 3, available: 2, assigned_to: '', condition: 'Good', last_maintenance: '2026-12-01', next_maintenance: '2027-01-01' },
  ],

  // ── Site Diary ──────────────────────────────────────────
  siteDiaries: [
    { id: 'sd_001', date: '2026-12-19', weather: 'Sunny', temperature: '30°C', workers_present: 7, materials_received: '150 bags cement, 1000 bricks', materials_consumed: '50 bags cement, 1500 bricks', work_done: 'GF brickwork 40% complete. Column shuttering started.', tomorrow_plan: 'Continue GF brickwork. Start column RCC.', visitors: 'Pooja Katwe (site visit)', remarks: 'Client happy with progress', engineer_name: 'Ramesh Supervisor' },
  ],

  // ── Material Transfers ──────────────────────────────────
  transfers: [
    { id: 'tr_001', challan_number: 'CH-TR-001', from_site: 'Main Store', to_site: 'Katwe Villa', material: 'OPC 53 Cement', quantity: 50, unit: 'bag', driver: 'Raju Driver', vehicle_no: 'KA 01 XY 9999', status: 'completed', date: '2026-12-19', purpose: 'Daily stock' },
  ],

  // ── Pour Cards ──────────────────────────────────────────
  pourCards: [
    { id: 'pc_001', pc_number: 'PC-001', date: '2026-12-20', structure_element: 'GF+1 — RCC Slab', grade: 'M25', volume: '8 cum', slump: '110mm', status: 'planned', cube_tests: [{ id: 'ct_001', test_no: 'CT-1', result: 'Pending' }, { id: 'ct_002', test_no: 'CT-2', result: 'Pending' }] },
  ],

  // ── Notifications ───────────────────────────────────────
  notifications: [
    { id: 'notif_001', type: 'alert', title: 'Client payment due', message: 'Katwe Villa — GF+1 slab milestone payment pending', time: '2026-12-19T08:00:00Z', read: false, action_url: 'client_invoices' },
    { id: 'notif_002', type: 'approval', title: 'Cement request pending', message: 'OPC 53 Cement — 150 bags for GF+1 slab', time: '2026-12-19T10:30:00Z', read: false, action_url: 'materials' },
    { id: 'notif_003', type: 'info', title: 'Weekly bills ready', message: '8 labour bills totaling ₹1,02,400 for Dec 1-22', time: '2026-12-19T07:00:00Z', read: false, action_url: 'bills' },
    { id: 'notif_004', type: 'info', title: 'BOQ progress: 15% complete', message: 'Katwe Villa — 3 of 20 BOQ items started', time: '2026-12-19T09:00:00Z', read: false, action_url: 'boq' },
    { id: 'notif_005', type: 'info', title: 'PF challan due', message: 'December PF deposit due by 15th Jan', time: '2026-12-19T06:30:00Z', read: true, action_url: 'statutory' },
  ],

  // ── UI State ────────────────────────────────────────────
  currentScreen: 'dashboard',
  userRole: 'owner',
  userName: 'Pooja Katwe',
  loading: false,
}

// ── Reducer ─────────────────────────────────────────────────

function siteReducer(state, action) {
  switch (action.type) {

    // ── Navigation ────────────────────────────────────────
    case 'SET_SCREEN':
      return { ...state, currentScreen: action.payload }
    case 'SET_ROLE':
      return { ...state, userRole: action.payload }

    // ── Auth ──────────────────────────────────────────────
    case 'LOGIN':
      return { ...state, currentScreen: 'dashboard', loading: false }
    case 'LOGOUT':
      return { ...state, currentScreen: 'login', userName: '', userRole: '', loading: false }

    // ── Team ──────────────────────────────────────────────
    case 'ADD_TEAM_MEMBER':
      return { ...state, teamMembers: [...state.teamMembers, { ...action.payload, id: uid('tm'), is_active: true, last_active: new Date().toISOString() }] }
    case 'UPDATE_TEAM_MEMBER': {
      const members = state.teamMembers.map(m => m.id === action.payload.id ? { ...m, ...action.payload } : m)
      return { ...state, teamMembers: members }
    }

    // ── Attendance ────────────────────────────────────────
    case 'SAVE_ATTENDANCE': {
      const { date, records } = action.payload
      const existing = state.attendance.filter(a => a.date !== date)
      return { ...state, attendance: [...existing, ...records], attendanceLoggedToday: date === todayStr(), lastAttendanceDate: date }
    }
    case 'MARK_ATTENDANCE': {
      const { workerId, date, present, otHours } = action.payload
      return {
        ...state,
        attendance: state.attendance.map(a =>
          a.worker_id === workerId && a.date === date ? { ...a, present, ot_hours: otHours ?? a.ot_hours } : a
        ),
      }
    }

    // ── Materials ─────────────────────────────────────────
    case 'CREATE_MATERIAL_REQUEST':
      return { ...state, materialRequests: [...state.materialRequests, { ...action.payload, id: uid('mr'), status: 'pending', createdAt: new Date().toISOString() }] }
    case 'APPROVE_MATERIAL_REQUEST': {
      const requests = state.materialRequests.map(r => r.id === action.payload.id ? { ...r, status: 'approved', approvedBy: action.payload.approvedBy } : r)
      return { ...state, materialRequests: requests }
    }

    // ── Deliveries ────────────────────────────────────────
    case 'LOG_DELIVERY':
      return { ...state, deliveries: [...state.deliveries, { ...action.payload, id: uid('del'), date: todayStr(), logged_by: state.userName }] }

    // ── Stock ─────────────────────────────────────────────
    case 'UPDATE_STOCK': {
      const { materialId, quantity, floorId } = action.payload
      const stock = state.stock.map(s => {
        if (s.material_id === materialId && (!floorId || s.floor_id === floorId)) {
          return { ...s, quantity: action.payload.delta ? s.quantity + quantity : quantity }
        }
        return s
      })
      return { ...state, stock }
    }
    case 'ALLOCATE_STOCK': {
      const { materialId, fromFloor, toFloor, quantity } = action.payload
      const stock = state.stock.map(s => {
        if (s.material_id === materialId && s.floor_id === fromFloor) return { ...s, quantity: s.quantity - quantity }
        if (s.material_id === materialId && s.floor_id === toFloor) return { ...s, quantity: s.quantity + quantity }
        return s
      })
      return { ...state, stock }
    }

    // ── Reports ───────────────────────────────────────────
    case 'SUBMIT_DAILY_REPORT':
      return { ...state, dailyReports: [...state.dailyReports, { ...action.payload, id: uid('dr'), sent: false, submitted_by: state.userName }], lastReportDate: action.payload.date }

    // ── Bills ─────────────────────────────────────────────
    case 'GENERATE_LABOUR_BILLS':
      return { ...state, labourBills: [...state.labourBills, ...action.payload] }

    // ── Measurements ──────────────────────────────────────
    case 'CREATE_MEASUREMENT':
      return { ...state, measurements: [...state.measurements, { ...action.payload, id: uid('meas'), status: 'pending' }] }
    case 'APPROVE_MEASUREMENT': {
      const measurements = state.measurements.map(m => m.id === action.payload.id ? { ...m, status: 'approved' } : m)
      return { ...state, measurements }
    }

    // ── RA Bills ──────────────────────────────────────────
    case 'CREATE_RA_BILL':
      return { ...state, raBills: [...state.raBills, { ...action.payload, id: uid('ra'), status: 'draft', createdAt: todayStr() }] }
    case 'INVOICE_RA_BILL': {
      const bills = state.raBills.map(b => b.id === action.payload.id ? { ...b, status: 'invoiced' } : b)
      return { ...state, raBills: bills }
    }

    // ── Work Orders ───────────────────────────────────────
    case 'CREATE_WORK_ORDER':
      return { ...state, workOrders: [...state.workOrders, { ...action.payload, id: uid('wo'), status: 'pending', completion_percent: 0 }] }
    case 'UPDATE_WORK_ORDER': {
      const orders = state.workOrders.map(o => o.id === action.payload.id ? { ...o, ...action.payload } : o)
      return { ...state, workOrders: orders }
    }

    // ── BOQ ───────────────────────────────────────────────
    case 'UPDATE_BOQ_MEASURED': {
      const items = state.boqItems.map(b => b.id === action.payload.id ? { ...b, measured_qty: action.payload.measured_qty } : b)
      return { ...state, boqItems: items }
    }
    case 'UPDATE_BOQ_BILLED': {
      const items = state.boqItems.map(b => b.id === action.payload.id ? { ...b, billed_qty: action.payload.billed_qty } : b)
      return { ...state, boqItems: items }
    }
    case 'ADD_BOQ_ITEM':
      return { ...state, boqItems: [...state.boqItems, { ...action.payload, id: uid('boq'), measured_qty: 0, billed_qty: 0, status: 'pending' }] }

    // ── Subcontractors ────────────────────────────────────
    case 'CREATE_SUBCONTRACTOR_BILL':
      return { ...state, subcontractorBills: [...state.subcontractorBills, { ...action.payload, id: uid('sb'), status: 'pending', createdAt: todayStr() }] }

    // ── Client Invoices ───────────────────────────────────
    case 'CREATE_CLIENT_INVOICE':
      return { ...state, clientInvoices: [...state.clientInvoices, { ...action.payload, id: uid('ci'), status: 'draft', createdAt: todayStr() }] }
    case 'RECORD_PAYMENT':
      return { ...state, clientPayments: [...state.clientPayments, { ...action.payload, id: uid('cp'), date: todayStr() }] }

    // ── Budget ────────────────────────────────────────────
    case 'UPDATE_BUDGET':
      return { ...state, actualSpend: { ...state.actualSpend, ...action.payload } }

    // ── Statutory ─────────────────────────────────────────
    case 'LOG_SAFETY_CHECKLIST':
      return { ...state, safetyChecklist: [...state.safetyChecklist, { ...action.payload, id: uid('sl'), submitted_by: state.userName }] }
    case 'REPORT_INCIDENT':
      return { ...state, incidents: [...state.incidents, { ...action.payload, id: uid('inc'), status: 'open', reported_by: state.userName }] }

    // ── Tools ─────────────────────────────────────────────
    case 'ASSIGN_TOOL': {
      const tools = state.tools.map(t => t.id === action.payload.id ? { ...t, available: t.available - 1, assigned_to: action.payload.assigned_to } : t)
      return { ...state, tools }
    }
    case 'RETURN_TOOL': {
      const tools = state.tools.map(t => t.id === action.payload.id ? { ...t, available: t.available + 1, assigned_to: '' } : t)
      return { ...state, tools }
    }

    // ── Site Diary ────────────────────────────────────────
    case 'LOG_SITE_DIARY':
      return { ...state, siteDiaries: [...state.siteDiaries, { ...action.payload, id: uid('sd'), engineer_name: state.userName }] }

    // ── Transfers ─────────────────────────────────────────
    case 'CREATE_TRANSFER':
      return { ...state, transfers: [...state.transfers, { ...action.payload, id: uid('tr'), status: 'pending', date: todayStr() }] }
    case 'UPDATE_TRANSFER_STATUS': {
      const transfers = state.transfers.map(t => t.id === action.payload.id ? { ...t, status: action.payload.status } : t)
      return { ...state, transfers }
    }

    // ── Pour Cards ────────────────────────────────────────
    case 'CREATE_POUR_CARD':
      return { ...state, pourCards: [...state.pourCards, { ...action.payload, id: uid('pc'), status: 'planned' }] }
    case 'ADD_CUBE_TEST': {
      const cards = state.pourCards.map(c => {
        if (c.id !== action.payload.pourCardId) return c
        return { ...c, cube_tests: [...c.cube_tests, { id: uid('ct'), test_no: `CT-${c.cube_tests.length + 1}`, result: 'Pending' }] }
      })
      return { ...state, pourCards: cards }
    }

    // ── Notifications ─────────────────────────────────────
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [{ ...action.payload, id: uid('notif'), time: new Date().toISOString(), read: false }, ...state.notifications] }
    case 'MARK_NOTIFICATION_READ': {
      const notifications = state.notifications.map(n => n.id === action.payload.id ? { ...n, read: true } : n)
      return { ...state, notifications }
    }

    // ── UI ────────────────────────────────────────────────
    case 'SET_LOADING':
      return { ...state, loading: action.payload }

    // ── Import ────────────────────────────────────────────
    case 'IMPORT_DATA': {
      const { domain, data } = action.payload
      switch (domain) {
        case 'teamMembers': return { ...state, teamMembers: [...state.teamMembers, ...data.map(d => ({ ...d, id: uid('tm') }))] }
        case 'workers': return { ...state, workers: [...state.workers, ...data.map(d => ({ ...d, id: uid('w') }))] }
        case 'materials': return { ...state, materials: [...state.materials, ...data.map(d => ({ ...d, id: uid('mat') }))] }
        case 'boqItems': return { ...state, boqItems: [...state.boqItems, ...data.map(d => ({ ...d, id: uid('boq') }))] }
        case 'vendors': return { ...state, vendors: [...state.vendors, ...data.map(d => ({ ...d, id: uid('ven') }))] }
        case 'clientInvoices': return { ...state, clientInvoices: [...state.clientInvoices, ...data.map(d => ({ ...d, id: uid('ci') }))] }
        default: return state
      }
    }

    // ── Misc ──────────────────────────────────────────────
    case 'DISMISS_ALERT':
      return { ...state, notifications: state.notifications.filter(n => n.id !== action.payload) }

    default:
      return state
  }
}

// ── Context ─────────────────────────────────────────────────

const SiteContext = createContext(null)

export function SiteProvider({ children }) {
  const [state, dispatch] = useReducer(siteReducer, INITIAL_STATE)

  // ── Time-based auto-escalation ─────────────────────────
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date()
      const reportHour = 10 // daily report due by 10 AM

      // Check if daily report is missing (after 10 AM)
      if (now.getHours() >= reportHour && state.lastReportDate !== todayStr()) {
        dispatch({
          type: 'ADD_NOTIFICATION',
          payload: {
            type: 'alert',
            title: 'Daily Report Missing',
            message: `${state.currentSite.name} — report not submitted today`,
            action_url: 'reports',
          },
        })
      }
    }, 60_000) // check every minute

    return () => clearInterval(interval)
  }, [state.lastReportDate, state.currentSite.name])

  const value = useMemo(() => ({ state, dispatch }), [state])

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>
}

// ── Core Hook ───────────────────────────────────────────────

export function useSiteStore() {
  const ctx = useContext(SiteContext)
  if (!ctx) throw new Error('useSiteStore must be used within SiteProvider')
  return ctx
}

// ── Selector Hooks ──────────────────────────────────────────

export function useAttendance() {
  const { state } = useSiteStore()
  return useMemo(() => ({
    records: state.attendance,
    today: state.todayAttendance,
    loggedToday: state.attendanceLoggedToday,
    totalWorkers: state.attendance.length,
    presentCount: state.attendance.filter(a => a.present).length,
  }), [state.attendance, state.todayAttendance, state.attendanceLoggedToday])
}

export function useMaterials() {
  const { state } = useSiteStore()
  return useMemo(() => ({
    catalog: state.materials,
    requests: state.materialRequests,
    pendingCount: state.materialRequests.filter(r => r.status === 'pending').length,
  }), [state.materials, state.materialRequests])
}

export function useDeliveries() {
  const { state } = useSiteStore()
  return useMemo(() => ({
    deliveries: state.deliveries,
    todayCount: state.deliveries.filter(d => d.date === todayStr()).length,
    pendingShortages: state.deliveries.filter(d => d.shortage > 0 && d.status !== 'checked').length,
  }), [state.deliveries])
}

export function useStock() {
  const { state } = useSiteStore()
  return useMemo(() => ({
    items: state.stock,
    lowStock: state.stock.filter(s => s.quantity <= s.threshold),
    totalValue: state.stock.reduce((sum, s) => sum + s.quantity, 0),
  }), [state.stock])
}

export function useMeasurements() {
  const { state } = useSiteStore()
  return useMemo(() => ({
    items: state.measurements,
    pendingApprovals: state.measurements.filter(m => m.status === 'pending').length,
    approved: state.measurements.filter(m => m.status === 'approved').length,
  }), [state.measurements])
}

export function useRABills() {
  const { state } = useSiteStore()
  return useMemo(() => ({
    bills: state.raBills,
    pending: state.raBills.filter(b => b.status === 'pending').length,
    invoiced: state.raBills.filter(b => b.status === 'invoiced').length,
  }), [state.raBills])
}

export function useBOQ() {
  const { state } = useSiteStore()
  const totalBOQ = useMemo(() => state.boqItems.reduce((sum, b) => sum + b.boq_amount, 0), [state.boqItems])
  const totalMeasured = useMemo(() => state.boqItems.reduce((sum, b) => sum + (b.measured_qty * b.boq_rate), 0), [state.boqItems])
  return useMemo(() => ({
    items: state.boqItems,
    totalBOQ,
    totalMeasured,
    progressPercent: totalBOQ > 0 ? Math.round((totalMeasured / totalBOQ) * 100) : 0,
  }), [state.boqItems, totalBOQ, totalMeasured])
}

export function useNotifications() {
  const { state, dispatch } = useSiteStore()
  const unreadCount = useMemo(() => state.notifications.filter(n => !n.read).length, [state.notifications])
  const markRead = useCallback((id) => dispatch({ type: 'MARK_NOTIFICATION_READ', payload: { id } }), [dispatch])
  const dismiss = useCallback((id) => dispatch({ type: 'DISMISS_ALERT', payload: id }), [dispatch])
  return { notifications: state.notifications, unreadCount, markRead, dismiss }
}

export function useBudget() {
  const { state } = useSiteStore()
  const totalSpent = useMemo(
    () => Object.values(state.actualSpend).reduce((s, v) => s + v, 0),
    [state.actualSpend]
  )
  const budgetRemaining = state.budget.total - totalSpent
  const overBudget = totalSpent > state.budget.total
  const categoryBreakdown = useMemo(() => {
    const cats = state.budget.categories
    const actual = state.actualSpend
    return Object.keys(cats).map(key => ({
      category: key.charAt(0).toUpperCase() + key.slice(1),
      budgeted: cats[key],
      actual: actual[key] || 0,
      percent: cats[key] > 0 ? Math.round(((actual[key] || 0) / cats[key]) * 100) : 0,
    }))
  }, [state.budget, state.actualSpend])
  return { budget: state.budget, totalSpent, budgetRemaining, overBudget, categoryBreakdown }
}

export function useSiteContext() {
  const { state } = useSiteStore()
  return useMemo(() => ({
    org: state.currentOrg,
    site: state.currentSite,
  }), [state.currentOrg, state.currentSite])
}
