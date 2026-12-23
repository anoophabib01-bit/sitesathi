import { useState, useEffect, useRef } from 'react'
import { useDarkMode } from './hooks/useDarkMode'
import { useTranslation } from './hooks/useTranslations'
import { loadSites, saveSite, touchSite, timeAgo } from './lib/siteRegistry'
import { restoreSession, getCurrentOrg, ensureOrg } from './lib/supabase'
import AuthScreen from './components/AuthScreen'
import LanguageSwitcher from './components/LanguageSwitcher'
import VoiceInput from './components/VoiceInput'
import EmergencyButton from './components/EmergencyButton'
import WhatsAppThread from './components/WhatsAppThread'
import WhatsAppBot from './components/WhatsAppBot'
import MaterialHeatmap from './components/MaterialHeatmap'
import MaterialCatalog from './components/MaterialCatalog'
import PhotoGallery from './components/PhotoGallery'
import SiteDataImport from './components/SiteDataImport'
import SiteOnboarding from './components/SiteOnboarding'
import VendorManagement from './components/VendorManagement'
import SafetyLogbook from './components/SafetyLogbook'
import MeasurementBook from './components/MeasurementBook'
import RABillGenerator from './components/RABillGenerator'
import SiteFinancials from './components/SiteFinancials'
import StatutoryCompliance from './components/StatutoryCompliance'
import ConcretePourCard from './components/ConcretePourCard'
import ClientInvoices from './components/ClientInvoices'
import BudgetAlerts from './components/BudgetAlerts'
import BOQTracker from './components/BOQTracker'
import WorkOrderManager from './components/WorkOrderManager'
import SiteDiary from './components/SiteDiary'
import WorkerAttendanceRegister from './components/WorkerAttendanceRegister'
import MaterialTransfer from './components/MaterialTransfer'
import SiteCommandCenter from './components/SiteCommandCenter'
import RoleDashboard from './components/RoleDashboard'
import ArchitectImporter from './components/ArchitectImporter'
import MaterialCalculator from './components/MaterialCalculator'
import WeeklyReporter from './components/WeeklyReporter'
import CostTracker from './components/CostTracker'
import TradeDashboard from './components/TradeDashboard'
import DataAudit from './components/DataAudit'
import QualityChecklist from './components/QualityChecklist'
import PaymentTracker from './components/PaymentTracker'
import GeoPhotoCapture from './components/GeoPhotoCapture'
import ProgressTracker from './components/ProgressTracker'
import BillScanner from './components/BillScanner'
import AICheckin from './components/AICheckin'
import LinkedGantt from './components/LinkedGantt'
import DrawingManager from './components/DrawingManager'
import SubscriptionPlans from './components/SubscriptionPlans'
import NRITracker from './components/NRITracker'
import { DeskConsole, FieldColumn, isFieldScreen, isConsoleScreen } from './components/DeskConsole'
import { useSiteStore } from './lib/siteStore'
import { OfflineBanner } from './hooks/useOfflineMode'
import {
  saveAttendance,
  submitMaterialRequest, getMaterialRequests, approveMaterialRequest, resolveMaterial,
  submitDelivery, getDeliveries,
  submitDailyReport, getDailyReports,
  generateWeeklyBills,
  createSubcontractorBill, getSubcontractorBills,
  inviteMember,
  sendAttendanceWA, sendDeliveryWA, sendDailyReportWA,
  sendLabourBillWA, sendPaymentReceiptWA, sendApprovalWA, sendWAConfirmation,
  getSites, getStock, getWorkerLedger, updateWorkerLedger,
  getTeamMembers, getNotifications, markNotificationRead,
  getOrgDetails,
} from './lib/supabase'
import { toast } from './lib/toast'
import {
  generateLabourBillPDF, generateSubcontractorBillPDF, generateWorkerReceiptPDF, downloadPDF
} from './lib/pdf'

const WHATSAPP_GREEN = '#25D366'
const TERRACOTTA = '#C85A3E'

// ── Role helpers ───────────────────────────────────────────
const ROLE_LABELS = {
  super_admin: 'Super Admin',
  owner: 'Owner',
  supervisor: 'Supervisor',
  storekeeper: 'Storekeeper',
  contractor: 'Contractor',
}
const ROLE_COLORS = {
  super_admin: 'bg-red-100 text-red-700',
  owner: 'bg-purple-100 text-purple-700',
  supervisor: 'bg-blue-100 text-blue-700',
  storekeeper: 'bg-green-100 text-green-700',
  contractor: 'bg-gray-100 text-gray-700',
}

// ═══════════════════════════════════════════════════════════
//  ONBOARDING
// ═══════════════════════════════════════════════════════════
function OnboardingScreen({ onComplete }) {
  const [step, setStep] = useState(1)
  const [selected, setSelected] = useState('new')
  const [orgName, setOrgName] = useState('')
  const [loading, setLoading] = useState(false)

  const handleComplete = async () => {
    setLoading(true)
    try {
      const org = await createOrg(orgName || 'My Construction', '+919876543210')
      onComplete(org.id)
    } catch (err) {
      console.error(err)
      // Demo mode fallback
      onComplete('demo-org')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      <div className="pt-8 px-5">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: TERRACOTTA }}>
            <span className="text-white font-bold text-sm">क</span>
          </div>
          <span className="font-semibold text-ink">SiteSathi</span>
        </div>
        <p className="text-xs text-muted mt-4 mb-6">Set up your construction business in 30 seconds.</p>
      </div>

      <div className="flex-1 bg-paper rounded-t-[2rem] px-5 pt-6 pb-8">
        <div className="flex items-center gap-2 mb-6">
          {[1,2,3].map(s => (
            <div key={s} className={`h-1 flex-1 rounded-full ${s <= step ? 'bg-terracotta' : 'bg-gray-200'}`} />
          ))}
        </div>

        <h2 className="text-lg font-bold text-ink mb-5">
          {step === 1 && 'What should we call you?'}
          {step === 2 && 'Which WhatsApp number?'}
          {step === 3 && "You're set!"}
        </h2>

        {step === 1 && (
          <div className="space-y-4">
            <input
              type="text"
              placeholder="Company name (e.g., Kavya Builders)"
              value={orgName}
              onChange={e => setOrgName(e.target.value)}
              className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-sm text-ink placeholder:text-gray-400 focus:outline-none focus:border-terracotta"
              autoFocus
            />
            <select className="w-full bg-white border border-gray-200 rounded-2xl px-4 py-3 text-sm text-ink">
              <option value="construction">Construction</option>
              <option value="renovation">Renovation</option>
              <option value="plumbing">Plumbing</option>
              <option value="electrical">Electrical</option>
              <option value="painting">Painting & Waterproofing</option>
            </select>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <p className="text-ink text-sm leading-relaxed">Choose a number for your team to message. Your existing WhatsApp chats will stay as they are.</p>
            <div className="space-y-3">
              {[
                { value: 'new', label: 'A new number for site work', desc: 'Recommended. Your existing WhatsApp chats stay as they are.', rec: true },
                { value: 'existing', label: 'A number I already use', desc: 'Chats on that phone will be paused.' },
              ].map(opt => (
                <label key={opt.value} onClick={() => setSelected(opt.value)}
                  className={`flex items-start gap-3 p-4 rounded-2xl border-2 cursor-pointer transition-all ${selected === opt.value ? 'border-terracotta bg-white shadow-sm' : 'border-transparent bg-white/60'}`}>
                  <div className={`w-5 h-5 rounded-full border-2 mt-0.5 flex items-center justify-center ${selected === opt.value ? 'border-terracotta bg-terracotta' : 'border-gray-300'}`}>
                    {selected === opt.value && <div className="w-2 h-2 rounded-full bg-white" />}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-ink">{opt.label}</p>
                    <p className="text-xs text-muted mt-0.5">{opt.desc}</p>
                    {opt.rec && <span className="text-xs text-terracotta font-medium mt-1 inline-block">Recommended</span>}
                  </div>
                </label>
              ))}
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <div className="bg-green-50 border border-green-200 rounded-2xl p-4 text-center">
              <span className="text-3xl block mb-2">✅</span>
              <p className="text-sm font-medium text-green-800">Your business is ready!</p>
              <p className="text-xs text-green-600 mt-1">Your team can now message your number to log attendance, deliveries, and more.</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm space-y-2">
              <p className="text-xs font-medium text-ink">What happens next:</p>
              {['Add your sites and floors', 'Invite your supervisor & storekeeper', 'Start logging from day one'].map((s, i) => (
                <p key={i} className="text-xs text-muted flex items-center gap-2">
                  <span className="w-4 h-4 rounded-full bg-terracotta text-white text-xs flex items-center justify-center flex-shrink-0">{i + 1}</span>
                  {s}
                </p>
              ))}
            </div>
          </div>
        )}

        <div className="mt-8 flex gap-3">
          {step > 1 && (
            <button onClick={() => setStep(s => s - 1)} className="flex-1 py-3 rounded-2xl border border-gray-200 text-sm font-medium text-ink bg-white">
              Back
            </button>
          )}
          <button
            onClick={() => step < 3 ? setStep(s => s + 1) : handleComplete()}
            disabled={loading}
            className="flex-1 py-3 rounded-2xl text-sm font-medium text-white disabled:opacity-50"
            style={{ backgroundColor: TERRACOTTA }}
          >
            {loading ? 'Setting up...' : step < 3 ? 'Continue' : 'Get started'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  DASHBOARD
// ═══════════════════════════════════════════════════════════
function Dashboard({ onNavigate, userRole }) {
  const { translate, lang, changeLanguage } = useTranslation()
  const [stats, setStats] = useState({ workers: 36, pending: 2, monthly: 14, sites: 1 })
  const [unread, setUnread] = useState(0)
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearch, setShowSearch] = useState(false)
  const [showLang, setShowLang] = useState(false)

  useEffect(() => {
    loadNotifications()
  }, [])

  const loadNotifications = async () => {
    const notifs = await getNotifications()
    setUnread(notifs.filter(n => !n.read).length)
  }

  const isOwner = userRole === 'owner' || userRole === 'super_admin'

  const cards = [
    { title: translate('dashboard_sites'), desc: translate('dashboard_manage_sites'), icon: '🏗️', screen: 'sites' },
    { title: translate('dashboard_attendance'), desc: translate('dashboard_log_workers'), icon: '📋', screen: 'attendance' },
    { title: translate('dashboard_materials'), desc: translate('dashboard_request_approve'), icon: '🧱', screen: 'materials' },
    { title: translate('dashboard_delivery'), desc: translate('dashboard_count_verify'), icon: '🚚', screen: 'delivery' },
    { title: translate('dashboard_stock'), desc: translate('dashboard_floor_inventory'), icon: '📦', screen: 'stock' },
    { title: translate('dashboard_reports'), desc: translate('dashboard_daily_progress'), icon: '📷', screen: 'reports' },
    { title: translate('dashboard_bills'), desc: translate('dashboard_auto_bills'), icon: '🧾', screen: 'bills' },
    { title: translate('dashboard_workers'), desc: translate('dashboard_payment_ledger'), icon: '👷', screen: 'workers' },
    { title: translate('dashboard_subcontractors'), desc: translate('dashboard_contractor_bills'), icon: '🏗️', screen: 'subcontract' },
    { title: translate('dashboard_team'), desc: translate('dashboard_members_invites'), icon: '👥', screen: 'team' },
    { title: 'Site Chat', desc: 'WhatsApp-style thread', icon: '💬', screen: 'whatsapp_thread' },
    { title: 'Material Catalog', desc: 'IS standards, brands & prices', icon: '📚', screen: 'material_catalog' },
    { title: 'Photo Gallery', desc: 'Site photos & evidence', icon: '📷', screen: 'photo_gallery' },
    { title: 'Reminders', desc: 'Smart follow-ups', icon: '⏰', screen: 'escalation' },
    ...(isOwner ? [{ title: 'Import Data', desc: 'Excel, WhatsApp, receipts', icon: '📥', screen: 'site_import' }, { title: translate('dashboard_admin'), desc: translate('dashboard_settings_billing'), icon: '⚙️', screen: 'admin' }] : []),
    { title: 'Vendors', desc: 'Suppliers, GST, payments', icon: '🏪', screen: 'vendor_management' },
    { title: 'Measurement Book', desc: 'Work done → RA bills', icon: '📏', screen: 'measurement_book' },
    { title: 'RA Bills', desc: 'Running account billing', icon: '🧾', screen: 'ra_bills' },
    { title: 'Financials', desc: 'P&L, budget, cash flow', icon: '💰', screen: 'financials' },
    { title: 'Statutory', desc: 'PF, ESIC, Bonus', icon: '📋', screen: 'statutory' },
    { title: 'Pour Cards', desc: 'Concrete quality docs', icon: '🏗️', screen: 'pour_cards' },
    { title: 'Safety & Tools', desc: 'Safety log, equipment', icon: '🦺', screen: 'safety_logbook' },
    { title: 'Quality Checklist', desc: 'Foundation to handover QC', icon: '✅', screen: 'quality_checklist' },
    { title: 'BOQ Tracker', desc: 'Bill of quantities vs actual', icon: '📐', screen: 'boq' },
    { title: 'Work Orders', desc: 'Contractor task assignments', icon: '📋', screen: 'work_orders' },
    { title: 'Site Diary', desc: 'Engineer\'s daily log', icon: '📔', screen: 'site_diary' },
    { title: 'Worker Register', desc: 'Per-worker attendance + advances', icon: '👷', screen: 'worker_register' },
    { title: 'Material Transfer', desc: 'Inter-site stock movement', icon: '🚛', screen: 'material_transfer' },
    { title: 'Client Invoices', desc: 'Billing & payment tracking', icon: '💼', screen: 'client_invoices' },
    { title: 'Payment Tracker', desc: 'Milestone payments & approvals', icon: '💳', screen: 'payment_tracker' },
    { title: 'Budget Alerts', desc: 'Spending warnings & P&L', icon: '💰', screen: 'budget_alerts' },
    { title: 'Weekly Report', desc: 'Auto-generated weekly report', icon: '📋', screen: 'weekly_report' },
    { title: 'Cost Tracker', desc: 'Weekly, monthly & yearly cost analysis', icon: '📊', screen: 'cost_tracker' },
  ]

  const searchActions = [
    { label: 'Cement status', action: () => onNavigate('materials') },
    { label: 'Today\'s workers', action: () => onNavigate('attendance') },
    { label: 'Pending approvals', action: () => onNavigate('materials') },
    { label: 'Bills this week', action: () => onNavigate('bills') },
    { label: 'Site chat', action: () => onNavigate('whatsapp_thread') },
    { label: 'Low stock', action: () => onNavigate('stock') },
    { label: 'Reminders', action: () => onNavigate('escalation') },
    { label: 'Worker payments', action: () => onNavigate('workers') },
    { label: 'Material catalog', action: () => onNavigate('material_catalog') },
    { label: 'Site photos', action: () => onNavigate('photo_gallery') },
    { label: 'Vendors & payments', action: () => onNavigate('vendor_management') },
    { label: 'Measurement book', action: () => onNavigate('measurement_book') },
    { label: 'RA bills', action: () => onNavigate('ra_bills') },
    { label: 'Financial overview', action: () => onNavigate('financials') },
    { label: 'PF / ESIC compliance', action: () => onNavigate('statutory') },
    { label: 'Pour cards', action: () => onNavigate('pour_cards') },
    { label: 'Safety log', action: () => onNavigate('safety_logbook') },
    { label: 'BOQ tracker', action: () => onNavigate('boq') },
    { label: 'Work orders', action: () => onNavigate('work_orders') },
    { label: 'Site diary', action: () => onNavigate('site_diary') },
    { label: 'Worker register', action: () => onNavigate('worker_register') },
    { label: 'Material transfer', action: () => onNavigate('material_transfer') },
    { label: 'Client invoices', action: () => onNavigate('client_invoices') },
    { label: 'Payment tracker', action: () => onNavigate('payment_tracker') },
    { label: 'Budget alerts', action: () => onNavigate('budget_alerts') },
  ]

  const handleSearch = (e) => {
    const q = e.target.value.toLowerCase()
    setSearchQuery(q)
    if (!q) return
    const found = searchActions.find(a => a.label.toLowerCase().includes(q))
    if (found) {
      // Highlight the action — user can tap it
    }
  }

  return (
    <div className="min-h-screen bg-cream pb-20">
      <div className="bg-paper px-5 pt-8 pb-5 rounded-b-[2rem]">
        {/* Top bar */}
        <div className="flex items-center justify-between mb-1">
          <div>
            <p className="text-xs text-muted">Good morning 👋</p>
            <h1 className="text-xl font-bold text-ink">Suresh</h1>
            <span className={`text-xs px-2 py-0.5 rounded-full mt-1 inline-block ${ROLE_COLORS[userRole] || 'bg-gray-100 text-gray-700'}`}>
              {ROLE_LABELS[userRole] || userRole}
            </span>
          </div>
          <div className="flex gap-2">
            <button onClick={() => setShowLang(!showLang)} className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-lg">🌐</button>
            <button onClick={() => onNavigate('notifications')} className="w-10 h-10 rounded-full bg-cream flex items-center justify-center text-lg relative">
              🔔
              {unread > 0 && <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">{unread}</span>}
            </button>
          </div>
        </div>

        {/* Site progress */}
        <p className="text-xs text-muted mt-2">Lakeview Heights · Tower B · 60% complete</p>
        <div className="mt-3 h-2 bg-gray-200 rounded-full overflow-hidden">
          <div className="h-full bg-terracotta rounded-full" style={{ width: '60%' }} />
        </div>

        {/* Language picker */}
        {showLang && (
          <div className="mt-4 bg-white rounded-2xl p-4 shadow-sm">
            <LanguageSwitcher currentLang={lang} onChange={(l) => { changeLanguage(l); setShowLang(false) }} compact />
          </div>
        )}
      </div>

      {/* Natural language search bar */}
      <div className="px-5 mt-4">
        <div className="bg-white rounded-2xl shadow-sm flex items-center gap-2 px-4 py-3">
          <span className="text-lg">🔍</span>
          <input
            type="text"
            placeholder={translate('search_placeholder') || "Ask anything... 'cement status', 'approve bills'"}
            value={searchQuery}
            onChange={handleSearch}
            onFocus={() => setShowSearch(true)}
            className="flex-1 text-sm text-ink placeholder:text-gray-400 border-0 bg-transparent"
          />
          {searchQuery && (
            <button onClick={() => { setSearchQuery(''); setShowSearch(false) }} className="text-muted text-xs">✕</button>
          )}
        </div>

        {/* Search suggestions / quick actions */}
        {showSearch && (
          <div className="mt-2 bg-white rounded-2xl shadow-sm p-2">
            <p className="text-xs text-muted px-2 py-1">{translate('search_recent') || 'Quick actions'}</p>
            {searchActions.map((action, i) => (
              <button key={i} onClick={() => { action.action(); setShowSearch(false); setSearchQuery('') }}
                className={`w-full text-left px-3 py-2.5 text-sm rounded-xl flex items-center gap-2 ${
                  searchQuery && action.label.toLowerCase().includes(searchQuery.toLowerCase())
                    ? 'bg-terracotta/10 text-terracotta font-medium'
                    : 'text-ink hover:bg-cream'
                }`}>
                <span>⚡</span>
                {action.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Quick stats */}
      <div className="px-5 mt-5">
        <div className="grid grid-cols-4 gap-2">
          <div className="bg-white rounded-2xl p-3 shadow-sm text-center">
            <p className="text-lg font-bold text-ink">{stats.workers}</p>
            <p className="text-xs text-muted">{translate('dashboard_workers_count')}</p>
          </div>
          <div className="bg-white rounded-2xl p-3 shadow-sm text-center">
            <p className="text-lg font-bold text-yellow-600">{stats.pending}</p>
            <p className="text-xs text-muted">{translate('dashboard_pending')}</p>
          </div>
          <div className="bg-white rounded-2xl p-3 shadow-sm text-center">
            <p className="text-lg font-bold text-ink">₹{stats.monthly}L</p>
            <p className="text-xs text-muted">{translate('dashboard_this_month')}</p>
          </div>
          <div className="bg-white rounded-2xl p-3 shadow-sm text-center">
            <p className="text-lg font-bold text-ink">{stats.sites}</p>
            <p className="text-xs text-muted">{translate('dashboard_sites_count')}</p>
          </div>
        </div>
      </div>

      {/* Feature grid */}
      <div className="px-5 mt-5">
        <div className="grid grid-cols-2 gap-3">
          {cards.map(card => (
            <button
              key={card.screen}
              onClick={() => onNavigate(card.screen)}
              className="bg-white rounded-2xl p-4 text-left shadow-sm hover:shadow-md transition-shadow active:scale-95"
            >
              <span className="text-2xl block mb-2">{card.icon}</span>
              <p className="text-sm font-semibold text-ink">{card.title}</p>
              <p className="text-xs text-muted mt-0.5">{card.desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Emergency button */}
      <EmergencyButton userRole={userRole} userName="Ravi Kumar" siteName="Lakeview Heights" />
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  SITES MANAGEMENT
// ═══════════════════════════════════════════════════════════
function SitesScreen({ onBack, onSwitchSite, activeOrgId }) {
  const [localSites, setLocalSites] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ name: '', address: '', city: '', state: '' })

  // Read from the shared registry so this list matches onboarding's
  const savedSites = loadSites()

  const handleCreate = async () => {
    if (!form.name) return
    // Persist to the local registry (source of truth for the onboarding list)
    const id = saveSite({
      name: form.name,
      mode: 'new',
      details: { address: [form.address, form.city, form.state].filter(Boolean).join(', ') },
    })
    // Also attempt Supabase creation (silently falls back to demo if offline)
    try {
      await createSite(form.name, form.address, form.city, form.state)
    } catch {
      // Supabase not wired yet — local registry is the source of truth
    }
    setLocalSites(loadSites())
    setForm({ name: '', address: '', city: '', state: '' })
    setShowForm(false)
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <h2 className="text-lg font-bold text-ink">Sites</h2>
        </div>
      </div>

      <div className="px-5 pt-5 space-y-3">
        {savedSites.length === 0 && (
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
            <div className="text-3xl mb-2">🏗️</div>
            <p className="text-sm font-medium text-ink">No sites yet</p>
            <p className="text-xs text-muted mt-1">Add your first site to start tracking</p>
          </div>
        )}
        {savedSites.map(site => (
          <div key={site.id} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-start justify-between mb-2">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-ink">{site.name}</p>
                <p className="text-xs text-muted">
                  {site.details?.address ? `📍 ${site.details.address} · ` : ''}
                  {site.floors?.length ? `${site.floors.length} floors · ` : ''}
                  Last active {timeAgo(site.lastActive)}
                </p>
              </div>
              {activeOrgId === site.id && (
                <span className="text-xs px-2 py-0.5 rounded-full bg-terracotta/10 text-terracotta font-medium shrink-0">Active</span>
              )}
            </div>
            {activeOrgId !== site.id && onSwitchSite && (
              <button onClick={() => onSwitchSite(site.id)}
                className="w-full mt-2 py-2 rounded-xl text-xs font-medium text-white active:scale-[0.98] transition-transform"
                style={{ backgroundColor: TERRACOTTA }}>
                Open this site →
              </button>
            )}
          </div>
        ))}

        {showForm ? (
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-3">
            <input placeholder="Site name" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400" />
            <input placeholder="Address" value={form.address} onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400" />
            <div className="flex gap-2">
              <input placeholder="City" value={form.city} onChange={e => setForm(f => ({ ...f, city: e.target.value }))}
                className="flex-1 bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400" />
              <input placeholder="State" value={form.state} onChange={e => setForm(f => ({ ...f, state: e.target.value }))}
                className="flex-1 bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400" />
            </div>
            <div className="flex gap-2">
              <button onClick={handleCreate} className="flex-1 py-3 rounded-2xl text-white text-sm font-medium" style={{ backgroundColor: TERRACOTTA }}>Create site</button>
              <button onClick={() => setShowForm(false)} className="flex-1 py-3 rounded-2xl border border-gray-200 bg-white text-sm text-ink">Cancel</button>
            </div>
          </div>
        ) : (
          <button onClick={() => setShowForm(true)} className="w-full py-3.5 rounded-2xl border-2 border-dashed border-gray-300 text-sm font-medium text-muted">
            + Add site
          </button>
        )}
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  ATTENDANCE with Voice — Multi-language
// ═══════════════════════════════════════════════════════════
function AttendanceScreen({ onBack }) {
  const { translate, lang } = useTranslation()
  const [workers, setWorkers] = useState([
    { role: 'Mason', count: 12, rate: 700 },
    { role: 'Helper', count: 20, rate: 400 },
    { role: 'Carpenter', count: 4, rate: 600 },
    { role: 'Bar Bender', count: 0, rate: 550 },
  ])
  const [sending, setSending] = useState(false)
  const [saved, setSaved] = useState(false)

  const increment = (i) => setWorkers(w => w.map((x, j) => j === i ? { ...x, count: x.count + 1 } : x))
  const decrement = (i) => setWorkers(w => w.map((x, j) => j === i ? { ...x, count: Math.max(0, x.count - 1) } : x))

  const handleVoiceResult = (text) => {
    const lower = text.toLowerCase()
    const roleMap = { mason: 'Mason', helper: 'Helper', carpenter: 'Carpenter', 'bar bender': 'Bar Bender', меजर: 'Mason', सीमेंट: 'Cement' }
    let found = false
    for (const [key, role] of Object.entries(roleMap)) {
      if (lower.includes(key)) {
        const num = parseInt(text.match(/\d+/)?.[0]) || 0
        setWorkers(w => w.map(x => x.role === role ? { ...x, count: num } : x))
        found = true
        break
      }
    }
    if (!found) {
      const num = parseInt(text.match(/\d+/)?.[0])
      if (num) setWorkers(w => w.map((x, i) => i === 0 ? { ...x, count: num } : x))
    }
  }

  const handleSend = async () => {
    setSending(true)
    try {
      const today = new Date().toISOString().split('T')[0]
      const workerTypes = { 'Mason': 1, 'Helper': 2, 'Carpenter': 3, 'Bar Bender': 4 }
      await saveAttendance('site-1', null, workers.map(w => ({
        worker_type_id: workerTypes[w.role],
        date: today,
        count: w.count,
        overtime: 'None',
      })))
      await sendAttendanceWA('+919876543210', 'Lakeview Heights · Tower B',
        Object.fromEntries(workers.map(w => [w.role, w.count]))
      )
      setSaved(true)
      setTimeout(() => { setSaved(false); onBack() }, 2000)
    } catch (err) {
      console.error(err)
    } finally {
      setSending(false)
    }
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
            <div>
              <h2 className="text-lg font-bold text-ink">Attendance</h2>
              <p className="text-xs text-muted">Lakeview Heights · Tower B</p>
            </div>
          </div>
          <VoiceInput onResult={handleVoiceResult} lang={lang} />
        </div>
      </div>

      <div className="px-5 pt-5 space-y-3">
        <div className="bg-terracotta/10 border border-terracotta/20 rounded-2xl px-4 py-2.5">
          <p className="text-xs text-terracotta">💡 {translate('voice_tip') || 'Tap the mic and say'} <span className="font-medium">"Mason 15, Helper 20" / "मेजर 15"</span></p>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <label className="text-xs font-medium text-muted block mb-3">Contractor</label>
          <input type="text" defaultValue="Ramesh (civil)" className="w-full bg-cream border-0 rounded-xl px-3 py-2 text-sm text-ink mb-5" />

          <label className="text-xs font-medium text-muted block mb-3">People today</label>
          {workers.map((w, i) => (
            <div key={w.role} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
              <div>
                <span className="text-sm text-ink font-medium">{w.role}</span>
                <span className="text-xs text-muted ml-2">₹{w.rate}/day</span>
              </div>
              <div className="flex items-center gap-4">
                <button onClick={() => decrement(i)} className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-ink text-sm font-bold active:bg-gray-200">−</button>
                <span className="text-sm font-semibold text-ink w-6 text-center">{w.count}</span>
                <button onClick={() => increment(i)} className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-ink text-sm font-bold active:bg-gray-200">+</button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <label className="text-xs font-medium text-muted block mb-2">Overtime</label>
          <select className="w-full bg-cream border-0 rounded-xl px-3 py-2 text-sm text-ink">
            <option>None</option><option>1 hour</option><option>2 hours</option>
          </select>
        </div>

        {saved && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-3 text-center text-sm text-green-700">
            ✓ Attendance saved & sent on WhatsApp
          </div>
        )}

        <button onClick={handleSend} disabled={sending}
          className="w-full py-3.5 rounded-2xl text-white font-medium text-sm mt-2 disabled:opacity-50"
          style={{ backgroundColor: WHATSAPP_GREEN }}>
          {sending ? translate('sending') || 'Sending...' : translate('save_send') || 'Save & Send'}
        </button>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  CEMENT — THE COMPLETE FLOW
//  Tracing one material end-to-end through every screen
// ═══════════════════════════════════════════════════════════
// 1. REQUEST   → Supervisor requests 200 bags cement for 5th floor
// 2. APPROVE   → Owner approves → PO generated
// 3. DELIVER   → Storekeeper receives challan → photo → AI fills everything
// 4. RECONCILE → System detects shortage → alerts owner
// 5. ALLOCATE  → Stock split across floors: 5th=120, 4th=50, lobby=30
// 6. CONSUME   → Each floor uses bags → auto-deducted
// 7. LOW STOCK → When <50 bags → auto-request refill
// 8. REPORT    → Daily: "200 bags used today — 80 bags on 5th floor"
// 9. BILL      → Saturday: auto labour bills from attendance
// 10. RECEIPT  → WhatsApp receipt sent to worker after UPI payment

// ═══════════════════════════════════════════════════════════
//  MATERIAL REQUESTS + PO
// ═══════════════════════════════════════════════════════════
// ═══ CEMENT END-TO-END TRACE ═══════════════════════════════════
// 1. REQUEST  → "Need 200 bags cement for 5th floor slab"
// 2. APPROVE  → Suresh approves → PO-2025-0042 generated
// 3. DELIVER  → Photo of challan → AI fills: vendor, bags, vehicle, challan#
// 4. RECONCILE→ Shortage? torn? → Alert owner via WhatsApp
// 5. ALLOCATE → 120 bags to 5th floor, 50 to 4th, 30 to lobby
// 6. CONSUME  → 200 bags used today across floors
// 7. LOW STOCK→ <50 bags → auto-request refill
// 8. BILL     → Saturday: labour bills from attendance
// 9. RECEIPT  → WhatsApp receipt to worker after UPI
// ═══════════════════════════════════════════════════════════

const MATERIAL_CATEGORIES = [
  { id: 'cement', name: 'Cement', icon: '🏗️' },
  { id: 'steel', name: 'Steel', icon: '🔩' },
  { id: 'sand', name: 'Sand & Aggregate', icon: '⛰️' },
  { id: 'bricks', name: 'Bricks & Blocks', icon: '🧱' },
  { id: 'tiles', name: 'Tiles & Flooring', icon: '🔲' },
  { id: 'plumbing', name: 'Plumbing', icon: '🚰' },
  { id: 'electrical', name: 'Electrical', icon: '⚡' },
  { id: 'paint', name: 'Paint & Finishing', icon: '🎨' },
  { id: 'door_window', name: 'Doors & Windows', icon: '🚪' },
  { id: 'waterproofing', name: 'Waterproofing', icon: '💧' },
  { id: 'fabrication', name: 'Fabrication & Metal', icon: '🔧' },
  { id: 'interior', name: 'Interior & Ceiling', icon: '🏠' },
]

const MATERIALS = [
  { id: 1, name: 'OPC 53 Cement', category: 'cement', unit: 'bag', brand: 'UltraTech', grade: '53', marketPrice: 430, inStock: 150 },
  { id: 2, name: 'TMT Fe500 Steel 10mm', category: 'steel', unit: 'kg', brand: 'JSW', grade: 'Fe500', marketPrice: 62, inStock: 1800 },
  { id: 3, name: 'TMT Fe500 Steel 12mm', category: 'steel', unit: 'kg', brand: 'JSW', grade: 'Fe500', marketPrice: 60, inStock: 900 },
  { id: 4, name: 'River Sand', category: 'sand', unit: 'cft', brand: 'Local', grade: '-', marketPrice: 70, inStock: 350 },
  { id: 5, name: '6mm Aggregate', category: 'sand', unit: 'cft', brand: 'Local', grade: '-', marketPrice: 55, inStock: 180 },
  { id: 6, name: 'Red Bricks 230mm', category: 'bricks', unit: 'nos', brand: 'Local', grade: 'Class I', marketPrice: 9, inStock: 12000 },
  { id: 7, name: 'Vitrified Tiles 800×800', category: 'tiles', unit: 'box', brand: 'Kajaria', grade: '1st', marketPrice: 450, inStock: 25 },
  { id: 8, name: 'Ceramic Tiles 300×300', category: 'tiles', unit: 'box', brand: 'Somany', grade: '1st', marketPrice: 280, inStock: 15 },
  { id: 9, name: 'PVC Pipe 4"', category: 'plumbing', unit: 'm', brand: 'Astral', grade: 'SCH40', marketPrice: 180, inStock: 120 },
  { id: 10, name: 'CPVC Pipe 1"', category: 'plumbing', unit: 'm', brand: 'Astral', grade: 'SCH80', marketPrice: 95, inStock: 200 },
  { id: 11, name: 'Copper Wire 1.5 sqmm', category: 'electrical', unit: 'm', brand: 'Finolex', grade: 'FR', marketPrice: 35, inStock: 500 },
  { id: 12, name: 'MCB 32A', category: 'electrical', unit: 'nos', brand: 'L&T', grade: '-', marketPrice: 350, inStock: 20 },
  { id: 13, name: 'Waterproofing Chemical', category: 'waterproofing', unit: 'ltr', brand: 'Dr. Fixit', grade: '-', marketPrice: 180, inStock: 30 },
  { id: 14, name: 'Primer (white)', category: 'paint', unit: 'ltr', brand: 'Asian Paints', grade: '-', marketPrice: 220, inStock: 40 },
  { id: 15, name: 'Emulsion Paint (1L)', category: 'paint', unit: 'ltr', brand: 'Asian Paints', grade: 'Premium', marketPrice: 320, inStock: 35 },
]

const DEMO_REQUESTS = [
  { id: 1, material: 'OPC 53 Cement', qty: 200, needed: 'Fri 11 Dec', priority: 'urgent', status: 'approved', site: 'Tower B', poNumber: 'PO-2025-0042', requestedBy: 'Ravi Kumar', approvedBy: 'Suresh', floors: '5th Floor slab' },
  { id: 2, material: 'TMT 12mm Steel', qty: 15, needed: 'Thu 10 Dec', priority: 'normal', status: 'pending', site: 'Tower B', poNumber: null, requestedBy: 'Ravi Kumar', approvedBy: null, floors: '5th Floor' },
  { id: 3, material: 'River Sand', qty: 10, needed: 'Sat 12 Dec', priority: 'low', status: 'pending', site: 'Tower A', poNumber: null, requestedBy: 'Manjunath', approvedBy: null, floors: 'Foundation' },
]

function MaterialsScreen({ onBack, db = {} }) {
  const [tab, setTab] = useState('requests')
  const [requests, setRequests] = useState(DEMO_REQUESTS)
  const [live, setLive] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [showRequest, setShowRequest] = useState(false)
  const [reqForm, setReqForm] = useState({ material: '', qty: '', needed: '', priority: 'normal', floors: '' })

  const mapRequest = r => ({
    id: r.id,
    material: r.materials?.name || 'Material',
    qty: r.quantity ?? 0,
    needed: r.needed_by ? new Date(r.needed_by + 'T00:00:00').toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }) : '—',
    priority: r.priority || 'normal',
    status: r.status || 'pending',
    site: db.siteName || '',
    poNumber: null,
    requestedBy: r.requested_by?.name || r.requested_by?.phone || 'You',
    requestedPhone: r.requested_by?.phone || null,
    approvedBy: r.approved_by?.name || null,
    floors: r.notes || '—',
  })

  useEffect(() => {
    // Signed-in + a real Supabase site selected → show the live requests
    if (!db.dbAuthed || !db.siteId) return
    let cancelled = false
    setLoading(true)
    getMaterialRequests(db.siteId).then(rows => {
      if (cancelled) return
      setLive(true)
      setRequests(rows.map(mapRequest))
    }).catch(() => {
      if (!cancelled) toast('Could not load material requests', 'error')
    }).finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [db.dbAuthed, db.siteId])

  const refreshRequests = () => {
    if (!live) return
    getMaterialRequests(db.siteId)
      .then(rows => setRequests(rows.map(mapRequest)))
      .catch(() => toast('Could not refresh material requests', 'error'))
  }

  const handleSubmit = async () => {
    if (!reqForm.material || !reqForm.qty) return
    setSubmitting(true)
    try {
      if (live) {
        // Persist to the DB: resolve the material (created if new), then the request
        const mat = await resolveMaterial(db.orgId, reqForm.material)
        await submitMaterialRequest({
          site_id: db.siteId,
          material_id: mat.id,
          quantity: parseFloat(reqForm.qty) || 0,
          needed_by: reqForm.needed || null,
          priority: reqForm.priority,
          notes: reqForm.floors || null,
        })
        toast(`Request submitted: ${reqForm.material}`)
        refreshRequests()
      } else {
        setRequests(r => [{ id: Date.now(), material: reqForm.material, qty: parseFloat(reqForm.qty) || 0, needed: reqForm.needed, priority: reqForm.priority, status: 'pending', poNumber: null, requestedBy: 'You', approvedBy: null, floors: reqForm.floors || '—' }, ...r])
      }
      setReqForm({ material: '', qty: '', needed: '', priority: 'normal', floors: '' })
      setShowRequest(false)
    } catch (e) {
      toast(e.message || 'Could not submit material request', 'error')
    }
    setSubmitting(false)
  }

  const handleApprove = async (reqId) => {
    try {
      if (live) {
        // approved_by is a FK to team_members — use the signed-in user's member id
        await approveMaterialRequest(reqId, db.memberId || null)
        toast('Request approved')
        // Phase D: the confirmation goes straight back to the field number on
        // WhatsApp (through the edge function — Meta secrets stay server-side).
        const req = requests.find(r => r.id === reqId)
        if (req?.requestedPhone) {
          sendWAConfirmation(req.requestedPhone,
            `✅ *Approved* — ${req.material}, ${req.qty} ${req.floors === '—' ? '' : req.floors + ' · '}PO on the way. Site team notified.`)
            .catch(() => { /* the edge fn logs it; don't block the approval */ })
        }
        refreshRequests()
        return
      }
      const poNum = `PO-2025-${String(Math.floor(Math.random() * 9000) + 1000)}`
      setRequests(r => r.map(x => x.id === reqId ? { ...x, status: 'approved', poNumber: poNum, approvedBy: 'Suresh' } : x))
    } catch (e) {
      toast(e.message || 'Could not approve request', 'error')
    }
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <h2 className="text-lg font-bold text-ink">Materials</h2>
          <button onClick={() => setShowRequest(true)} className="ml-auto text-xs px-3 py-1.5 rounded-full text-white font-medium" style={{ backgroundColor: TERRACOTTA }}>+ Request</button>
        </div>
        <div className="flex gap-2 ml-11">
          {['requests', 'catalog', 'stock', 'consumption', 'heatmap'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`text-xs px-3 py-1.5 rounded-full font-medium ${tab === t ? 'bg-terracotta text-white' : 'bg-cream text-muted'}`}>
              {t === 'heatmap' ? 'Heatmap' : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="px-5 pt-5 space-y-3">
        {tab === 'requests' ? (
          <>
            {loading && (
              <div className="text-center py-10">
                <div className="w-8 h-8 mx-auto border-2 border-[#111827] border-t-transparent rounded-full animate-spin mb-3"></div>
                <p className="text-xs text-muted">Loading material requests…</p>
              </div>
            )}
            {!loading && requests.length === 0 && (
              <div className="text-center py-10">
                <span className="text-4xl block mb-2">🧱</span>
                <p className="text-sm text-muted">No material requests yet.<br />Raise the first one with + Request.</p>
              </div>
            )}
            {!loading && requests.map(req => (
              <div key={req.id} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-semibold text-ink">{req.material}</p>
                      {req.priority === 'urgent' && <span className="text-xs px-1.5 py-0.5 rounded bg-red-100 text-red-700 font-medium">Urgent</span>}
                      {req.status === 'approved' && <span className="text-xs px-1.5 py-0.5 rounded bg-green-100 text-green-700 font-medium">Approved</span>}
                      {req.status === 'pending' && <span className="text-xs px-1.5 py-0.5 rounded bg-yellow-100 text-yellow-700 font-medium">Pending</span>}
                    </div>
                    <p className="text-xs text-muted mt-1.5">{req.qty} bags · {req.floors} · Needed by {req.needed}</p>
                    <p className="text-xs text-muted">PO: {req.poNumber || 'Draft'} · {req.requestedBy} → {req.approvedBy || 'awaiting approval'}</p>
                  </div>
                </div>
                {req.status === 'pending' && (
                  <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                    <button onClick={() => handleApprove(req.id)} className="flex-1 py-2 rounded-xl text-xs font-medium text-white" style={{ backgroundColor: WHATSAPP_GREEN }}>Approve + Generate PO</button>
                    <button onClick={() => {}} className="flex-1 py-2 rounded-xl border border-gray-200 text-xs text-muted bg-white">Hold</button>
                  </div>
                )}
                {req.status === 'approved' && (
                  <div className="mt-3 pt-3 border-t border-gray-100">
                    <button onClick={() => {}} className="w-full py-2 rounded-xl text-xs font-medium text-white" style={{ backgroundColor: TERRACOTTA }}>View PO</button>
                  </div>
                )}
              </div>
            ))}
          </>
        ) : tab === 'catalog' ? (
          <>
            <div className="bg-white rounded-2xl p-4 shadow-sm mb-3">
              <div className="flex items-center gap-2 mb-3">
                <span className="text-lg">📚</span>
                <p className="text-sm font-medium text-ink">Indian Construction Materials Catalog</p>
                <span className="text-xs text-muted">(40+ materials with IS standards)</span>
              </div>
              <p className="text-xs text-muted">Pre-loaded with real brands, grades, and market prices per BIS standards.</p>
            </div>
            {MATERIAL_CATEGORIES.map(cat => {
              const catMaterials = MATERIALS.filter(m => m.category === cat.id)
              if (catMaterials.length === 0) return null
              return (
                <div key={cat.id} className="mb-4">
                  <div className="flex items-center gap-2 mb-2 px-1">
                    <span className="text-lg">{cat.icon}</span>
                    <p className="text-sm font-semibold text-ink">{cat.name}</p>
                    <span className="text-xs text-muted">({catMaterials.length})</span>
                  </div>
                  <div className="space-y-2">
                    {catMaterials.map(mat => (
                      <div key={mat.id} className="bg-white rounded-2xl p-4 shadow-sm">
                        <div className="flex items-start justify-between mb-1">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="text-sm font-medium text-ink">{mat.name}</p>
                              {mat.isStandard && (
                                <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-50 text-blue-600 font-medium border border-blue-200">
                                  {mat.grade}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-muted mt-1">
                              {mat.brand.join(' · ')} · {mat.priceRange}
                            </p>
                          </div>
                        </div>

                        {/* Quick specs */}
                        <div className="mt-2 space-y-1">
                          <p className="text-xs text-ink">
                            <span className="text-muted">Sizes:</span> {mat.sizes.slice(0, 3).join(', ')}
                          </p>
                          <p className="text-xs text-ink">{mat.uses.substring(0, 120)}...</p>
                          {mat.note && (
                            <p className="text-xs text-terracotta bg-terracotta/5 rounded-lg px-2 py-1">💡 {mat.note}</p>
                          )}
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2 mt-3 pt-3 border-t border-gray-100">
                          <button onClick={() => {
                            setReqForm({ material: mat.name, qty: '', needed: '', priority: 'normal', floors: '' })
                            setShowRequest(true)
                          }} className="flex-1 py-2 rounded-xl text-xs font-medium text-white" style={{ backgroundColor: TERRACOTTA }}>
                            + Request
                          </button>
                          <button onClick={() => {}} className="flex-1 py-2 rounded-xl border border-gray-200 text-xs text-muted bg-white">
                            View Specs
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </>
        ) : tab === 'heatmap' ? (
          <MaterialHeatmap />
        ) : tab === 'stock' ? (
          <>
            <p className="text-xs text-muted mb-2">Cement — split across floors. Every bag tracked.</p>
            {[
              { material: 'OPC 53 Cement', total: 200, floors: [
                { name: '5th Floor', qty: 120, reserved: 50, purpose: 'Slab pouring' },
                { name: '4th Floor', qty: 50, reserved: 30, purpose: 'Column work' },
                { name: 'Lobby', qty: 30, reserved: 0, purpose: '—' },
              ]},
              { material: 'TMT 12mm Steel', total: 8.5, floors: [
                { name: '5th Floor', qty: 5, reserved: 3, purpose: 'Slab reinforcement' },
                { name: '4th Floor', qty: 3.5, reserved: 2, purpose: 'Column ties' },
              ]},
            ].map(mat => (
              <div key={mat.material} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-semibold text-ink">{mat.material}</p>
                  <span className="text-xs font-medium text-ink">{mat.total} total units</span>
                </div>
                <div className="space-y-2.5">
                  {mat.floors.map(f => (
                    <div key={f.name} className="py-2 border-b border-gray-50 last:border-0">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-xs font-medium text-ink">{f.name} — <span className="text-muted font-normal">{f.purpose}</span></p>
                        <p className="text-xs font-bold text-ink">{f.qty}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-terracotta rounded-full" style={{ width: `${Math.min(100, (f.qty / (f.qty + f.reserved)) * 100)}%` }} />
                        </div>
                        {f.reserved > 0 && <span className="text-xs text-muted">{f.reserved} reserved</span>}
                      </div>
                    </div>
                  ))}
                </div>
                <button onClick={() => {}} className="mt-3 w-full py-2 rounded-xl border-2 border-dashed border-gray-200 text-xs text-muted">+ Allocate stock to floor</button>
              </div>
            ))}
          </>
        ) : (
          <>
            <p className="text-xs text-muted mb-2">What went where, today. Auto-tracked from delivery and attendance.</p>
            {[
              { material: 'OPC 53 Cement', used: 200, floors: [{ name: '5th Floor', bags: 120 }, { name: '4th Floor', bags: 50 }, { name: 'Lobby', bags: 30 }], trend: '+15% vs yesterday', by: 'Ravi Kumar', po: 'PO-2025-0042' },
              { material: 'TMT 12mm Steel', used: 3.2, floors: [{ name: '5th Floor', tonnes: 2 }, { name: '4th Floor', tonnes: 1.2 }], trend: 'Normal', by: 'Rajesh', po: 'PO-2025-0038' },
              { material: 'River Sand', used: 8, floors: [{ name: 'Foundation', cum: 8 }], trend: '-5% vs yesterday', by: 'Storekeeper', po: '—' },
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center justify-between mb-1.5">
                  <p className="text-sm font-medium text-ink">{item.material}</p>
                  <span className={`text-xs px-1.5 py-0.5 rounded-full ${item.trend.includes('+') ? 'bg-green-100 text-green-700' : item.trend.includes('-') ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>{item.trend}</span>
                </div>
                <p className="text-xs text-muted mb-2">
                  Used today: <span className="font-medium text-ink">{item.used} units</span>
                  {item.po !== '—' && <span className="ml-2">· PO: {item.po}</span>}
                </p>
                <div className="space-y-1 mb-2">
                  {item.floors.map((f, j) => (
                    <div key={j} className="flex items-center justify-between text-xs">
                      <span className="text-muted">{f.name}</span>
                      <span className="text-ink font-medium">{Object.entries(f).filter(([k]) => k !== 'name').map(([k, v]) => `${v} ${k}`).join(', ')}</span>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-muted">Logged by {item.by}</p>
              </div>
            ))}
          </>
        )}
      </div>

      {showRequest && (
        <div className="fixed inset-0 bg-black/40 flex items-end sm:items-center justify-center z-50">
          <div className="bg-paper rounded-t-[2rem] sm:rounded-3xl p-5 w-full max-w-md space-y-4 max-h-[80vh] overflow-y-auto">
            <h3 className="text-base font-bold text-ink">New Material Request</h3>
            <input type="text" placeholder="Material name (e.g. OPC 53 Cement)" value={reqForm.material}
              onChange={e => setReqForm(f => ({ ...f, material: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-4 py-3 text-sm text-ink placeholder:text-gray-400" />
            <div className="grid grid-cols-2 gap-3">
              <input type="number" placeholder="Quantity" value={reqForm.qty}
                onChange={e => setReqForm(f => ({ ...f, qty: e.target.value }))}
                className="w-full bg-cream border-0 rounded-xl px-4 py-3 text-sm text-ink placeholder:text-gray-400" />
              <select className="w-full bg-cream border-0 rounded-xl px-4 py-3 text-sm text-ink">
                <option>bags</option><option>tonnes</option><option>cum</option><option>pcs</option>
              </select>
            </div>
            <input type="text" placeholder="Floor/Area (e.g. 5th Floor slab pouring)" value={reqForm.floors}
              onChange={e => setReqForm(f => ({ ...f, floors: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-4 py-3 text-sm text-ink placeholder:text-gray-400" />
            <input type="date" value={reqForm.needed}
              onChange={e => setReqForm(f => ({ ...f, needed: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-4 py-3 text-sm text-ink" />
            <select value={reqForm.priority} onChange={e => setReqForm(f => ({ ...f, priority: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-4 py-3 text-sm text-ink">
              <option value="low">Low priority</option>
              <option value="normal">Normal priority</option>
              <option value="urgent">Urgent — needed today</option>
            </select>
            <div className="flex gap-2">
              <button onClick={handleSubmit} disabled={submitting} className="flex-1 py-3.5 rounded-2xl text-white text-sm font-medium disabled:opacity-50" style={{ backgroundColor: TERRACOTTA }}>{submitting ? 'Submitting…' : 'Submit request'}</button>
              <button onClick={() => setShowRequest(false)} className="flex-1 py-3.5 rounded-2xl border border-gray-200 bg-white text-sm text-ink">Cancel</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  DELIVERY with Photo & Shortage Alert
// ═══════════════════════════════════════════════════════════
function DeliveryScreen({ onBack }) {
  const [form, setForm] = useState({ material: 'OPC 53 Cement', challan: 200, good: 196, torn: 4 })
  const [sending, setSending] = useState(false)
  const [logged, setLogged] = useState(false)

  const handleSend = async () => {
    setSending(true)
    try {
      await submitDelivery({
        site_id: 'site-1',
        floor_id: null,
        material_id: 'mat-1',
        challan_number: `CH-${Date.now().toString(36).toUpperCase()}`,
        challan_bags: form.challan,
        received_good: form.good,
        torn_or_wet: form.torn,
        photo_urls: [],
      })
      await sendDeliveryWA('+919876543210', form.material, form.good, form.challan, form.torn)
      setLogged(true)
      setTimeout(() => { setLogged(false); onBack() }, 2000)
    } finally {
      setSending(false)
    }
  }

  const shortage = form.challan - form.good

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <h2 className="text-lg font-bold text-ink">Delivery count</h2>
        </div>
        <p className="text-xs text-muted ml-11">Log material delivery</p>
      </div>

      {shortage > 0 && (
        <div className="mx-5 mt-4 bg-red-50 border border-red-200 rounded-2xl p-3 flex items-center gap-2">
          <span className="text-lg">⚠️</span>
          <p className="text-xs text-red-700 font-medium">{shortage} bags short! Take a photo of the challan.</p>
        </div>
      )}

      <div className="px-5 pt-5 space-y-3">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <label className="text-xs font-medium text-muted block mb-2">Material</label>
          <select className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink">
            <option>OPC 53 Cement</option><option>TMT Steel</option><option>Sand</option>
          </select>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <label className="text-xs font-medium text-muted block mb-2">Challan number</label>
          <input type="text" placeholder="e.g. CH-20251219"
            className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400" />
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Challan bags', val: form.challan, field: 'challan' },
            { label: 'Good bags', val: form.good, field: 'good' },
            { label: 'Torn/wet', val: form.torn, field: 'torn' },
          ].map(f => (
            <div key={f.field} className="bg-white rounded-2xl p-4 shadow-sm text-center">
              <label className="text-xs font-medium text-muted block mb-2">{f.label}</label>
              <div className="flex items-center justify-center gap-2">
                <button onClick={() => setForm(prev => ({ ...prev, [f.field]: Math.max(0, prev[f.field] - 1) }))}
                  className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-ink font-bold">−</button>
                <span className="text-lg font-bold text-ink">{f.val}</span>
                <button onClick={() => setForm(prev => ({ ...prev, [f.field]: prev[f.field] + 1 }))}
                  className="w-8 h-8 rounded-full bg-cream flex items-center justify-center text-ink font-bold">+</button>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <label className="text-xs font-medium text-muted block mb-2">Photo evidence</label>
          <button className="w-full py-3 rounded-xl border-2 border-dashed border-gray-200 text-xs text-muted flex items-center justify-center gap-2">
            📷 Take photo of challan & damaged bags
          </button>
        </div>

        {logged && (
          <div className="bg-green-50 border border-green-200 rounded-2xl p-3 text-center text-sm text-green-700">
            ✓ Delivery logged & WhatsApp notification sent
          </div>
        )}

        <button onClick={handleSend} disabled={sending}
          className="w-full py-3.5 rounded-2xl text-white font-medium text-sm mt-2 disabled:opacity-50"
          style={{ backgroundColor: WHATSAPP_GREEN }}>
          {sending ? 'Saving...' : 'Log delivery'}
        </button>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  STOCK TRACKING
// ═══════════════════════════════════════════════════════════
const DEMO_STOCK = [
  { floor: 'Tower A · 5th floor', material: 'OPC 53 Cement', bags: 320, threshold: 50, unit: 'bags' },
  { floor: 'Tower A · 6th floor', material: 'OPC 53 Cement', bags: 180, threshold: 50, unit: 'bags' },
  { floor: 'Tower B · 4th floor', material: 'TMT 12mm Steel', bags: 12, threshold: 20, unit: 'tonnes' },
  { floor: 'Tower B · 5th floor', material: 'Sand', bags: 8, threshold: 10, unit: 'cubic ft' },
]

function StockScreen({ onBack, db = {} }) {
  const [stock, setStock] = useState(DEMO_STOCK)
  const [live, setLive] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState('')

  useEffect(() => {
    // Signed-in + a real Supabase site selected → show live stock, not demo
    if (!db.dbAuthed || !db.siteId) return
    let cancelled = false
    setLoading(true)
    setLoadError('')
    getStock(db.siteId).then(rows => {
      if (cancelled) return
      setLive(true)
      setStock(rows.map(r => ({
        key: r.id,
        floor: r.floors?.name || 'All floors',
        material: r.materials?.name || 'Material',
        bags: r.quantity ?? 0,
        threshold: r.materials?.low_stock_threshold ?? 50,
        unit: r.materials?.unit || 'units',
      })))
    }).catch(() => {
      if (!cancelled) {
        setLoadError('Could not load stock — check your connection')
        toast('Could not load stock — check your connection', 'error')
      }
    }).finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [db.dbAuthed, db.siteId])

  const lowStock = stock.filter(s => s.bags < s.threshold)

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <h2 className="text-lg font-bold text-ink">Stock</h2>
        </div>
        <p className="text-xs text-muted ml-11">{db.siteName || 'Lakeview Heights'}{live ? ' · live from database' : ''}</p>
      </div>

      {loading && (
        <div className="px-5 pt-5">
          <p className="text-xs text-muted py-8 text-center">Loading stock…</p>
        </div>
      )}

      {!loading && loadError && (
        <div className="px-5 pt-5">
          <div className="bg-red-50 border border-red-200 rounded-2xl p-4 text-center">
            <p className="text-xs font-medium text-red-700">{loadError}</p>
            <p className="text-[11px] text-red-500 mt-1">Showing saved data instead</p>
          </div>
        </div>
      )}

      {lowStock.length > 0 && (
        <div className="mx-5 mt-4 bg-yellow-50 border border-yellow-200 rounded-2xl p-3">
          <p className="text-xs font-medium text-yellow-800">⚠️ Low stock alert:</p>
          {lowStock.map(s => (
            <p key={s.floor + s.material} className="text-xs text-yellow-700 mt-1">• {s.floor} — {s.material}: only {s.bags} {s.unit} left (threshold: {s.threshold})</p>
          ))}
        </div>
      )}

      <div className="px-5 pt-5 space-y-3">
        {!loading && live && stock.length === 0 && (
          <div className="bg-white rounded-2xl p-6 text-center shadow-sm">
            <div className="text-3xl mb-2">📦</div>
            <p className="text-sm font-medium text-ink">No stock records yet</p>
            <p className="text-xs text-muted mt-1">Log a delivery to start tracking stock for this site</p>
          </div>
        )}
        {stock.map((s, i) => (
          <div key={s.key || i} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-sm font-semibold text-ink">{s.floor}</p>
                <p className="text-xs text-muted">{s.material}</p>
              </div>
              <div className="text-right">
                <p className={`text-lg font-bold ${s.bags < s.threshold ? 'text-red-500' : ''}`} style={{ color: s.bags < s.threshold ? undefined : TERRACOTTA }}>{s.bags}</p>
                <p className="text-xs text-muted">{s.unit}</p>
              </div>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className={`h-full rounded-full ${s.bags < s.threshold ? 'bg-red-400' : 'bg-green-400'}`}
                style={{ width: `${Math.min(100, (s.bags / (s.threshold * 3)) * 100)}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  DAILY REPORTS
// ═══════════════════════════════════════════════════════════
function ReportsScreen({ onBack, navigate }) {
  const [reports, setReports] = useState([
    { id: 1, date: 'Mon 30 Nov', progress: '5th floor slab', progress_percent: 25, sent: false },
    { id: 2, date: 'Tue 1 Dec', progress: '6th floor columns', progress_percent: 35, sent: false },
    { id: 3, date: 'Wed 2 Dec', progress: '6th floor slab', progress_percent: 45, sent: true },
  ])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ date: '', progress: '', notes: '', progress_percent: '' })

  const handleSubmit = async () => {
    await submitDailyReport({
      site_id: 'site-1',
      floor_id: null,
      progress_notes: form.notes,
      progress_percent: parseInt(form.progress_percent) || 0,
      date: form.date,
    })
    setReports(r => [...r, { id: Date.now(), date: form.date, progress: form.notes, progress_percent: parseInt(form.progress_percent) || 0, sent: false }])
    setForm({ date: '', progress: '', notes: '', progress_percent: '' })
    setShowForm(false)
  }

  const handleSend = async (report) => {
    await sendDailyReportWA('+919876543210', 'Lakeview Heights', report.date, report.progress)
    setReports(r => r.map(x => x.id === report.id ? { ...x, sent: true } : x))
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <h2 className="text-lg font-bold text-ink">Daily reports</h2>
          <button onClick={() => navigate('photo_gallery')} className="ml-auto text-xs px-3 py-1.5 rounded-full text-white font-medium" style={{ backgroundColor: TERRACOTTA }}>
            📷 Photos
          </button>
        </div>
        <p className="text-xs text-muted ml-11">Manjunath, storekeeper</p>
      </div>

      <div className="px-5 pt-5 space-y-3">
        {reports.map(r => (
          <div key={r.id} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm font-medium text-ink">{r.date}</p>
              <span className="text-xs text-muted">{r.progress_percent}%</span>
            </div>
            <p className="text-xs text-muted mb-2">{r.progress}</p>
            <div className="h-1 bg-gray-100 rounded-full overflow-hidden mb-3">
              <div className="h-full bg-terracotta rounded-full" style={{ width: `${r.progress_percent}%` }} />
            </div>
            <button onClick={() => handleSend(r)} disabled={r.sent}
              className="text-xs px-3 py-1.5 rounded-full text-white disabled:opacity-50"
              style={{ backgroundColor: r.sent ? '#10B981' : WHATSAPP_GREEN }}>
              {r.sent ? '✓ Sent' : 'Send WA'}
            </button>
          </div>
        ))}

        {showForm ? (
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-3">
            <input type="date" value={form.date} onChange={e => setForm(f => ({ ...f, date: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink" />
            <textarea placeholder="Progress notes (e.g., 5th floor slab poured)" value={form.notes}
              onChange={e => setForm(f => ({ ...f, notes: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400 h-20" />
            <div>
              <label className="text-xs font-medium text-muted block mb-1">Overall progress %</label>
              <input type="number" min="0" max="100" placeholder="45" value={form.progress_percent}
                onChange={e => setForm(f => ({ ...f, progress_percent: e.target.value }))}
                className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400" />
            </div>
            <div className="flex gap-2">
              <button onClick={handleSubmit} className="flex-1 py-3 rounded-2xl text-white text-sm font-medium" style={{ backgroundColor: TERRACOTTA }}>Submit report</button>
              <button onClick={() => setShowForm(false)} className="flex-1 py-3 rounded-2xl border border-gray-200 bg-white text-sm text-ink">Cancel</button>
            </div>
          </div>
        ) : (
          <button onClick={() => setShowForm(true)} className="w-full py-3.5 rounded-2xl border-2 border-dashed border-gray-300 text-sm font-medium text-muted">
            + Add daily report
          </button>
        )}
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  LABOUR BILLS
// ═══════════════════════════════════════════════════════════
function BillsScreen({ onBack }) {
  const [bills, setBills] = useState([
    { id: 1, worker: 'Ravi Kumar (Supervisor)', days: 14, rate: 800, total: 11200, status: 'pending' },
    { id: 2, worker: 'Mason - Rajesh', days: 14, rate: 700, total: 9800, status: 'approved' },
    { id: 3, worker: 'Helper - Sunil', days: 14, rate: 400, total: 5600, status: 'paid' },
  ])

  const total = bills.reduce((s, b) => s + b.total, 0)
  const tds = Math.round(total * 0.01)
  const netPay = total - tds

  const handleGenerate = async () => {
    await generateWeeklyBills('site-1', '2025-11-24', '2025-11-30')
    alert('Weekly bills generated! Workers will receive WhatsApp notifications.')
  }

  const handleDownload = () => {
    const doc = generateLabourBillPDF(
      { id: 'BL-001', start_date: '2025-11-24', end_date: '2025-11-30', tds_percent: 1 },
      { name: 'Kavya Builders' },
      { name: 'Lakeview Heights' },
      bills.map(b => ({ name: b.worker, days: b.days, rate: b.rate, total: b.total }))
    )
    downloadPDF(doc, `labour-bill-${Date.now()}.pdf`)
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <h2 className="text-lg font-bold text-ink">Labour bills</h2>
        </div>
        <p className="text-xs text-muted ml-11">Auto-generated weekly · Tower B</p>
      </div>

      <div className="px-5 pt-5 space-y-3">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <h3 className="text-xs font-medium text-muted mb-3">This week's bills</h3>
          <div className="space-y-3">
            {bills.map(b => (
              <div key={b.id} className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-ink font-medium">{b.worker}</p>
                  <p className="text-xs text-muted">{b.days} days × ₹{b.rate}/day</p>
                </div>
                <div className="text-right">
                  <span className="text-sm font-semibold text-ink">₹{b.total.toLocaleString()}</span>
                  <span className={`text-xs ml-2 px-1.5 py-0.5 rounded-full ${b.status === 'paid' ? 'bg-green-100 text-green-700' : b.status === 'approved' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'}`}>
                    {b.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="space-y-2">
            <div className="flex justify-between text-sm"><span className="text-muted">Subtotal</span><span className="font-medium text-ink">₹{total.toLocaleString()}</span></div>
            <div className="flex justify-between text-sm"><span className="text-muted">TDS @ 1%</span><span className="font-medium text-ink">₹{tds.toLocaleString()}</span></div>
            <div className="flex justify-between text-sm pt-2 border-t border-gray-100"><span className="font-medium text-ink">To pay</span><span className="font-bold text-ink">₹{netPay.toLocaleString()}</span></div>
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={handleGenerate} className="flex-1 py-3 rounded-2xl border border-gray-200 bg-white text-sm font-medium text-ink">🔄 Generate bills</button>
          <button onClick={handleDownload} className="flex-1 py-3 rounded-2xl border border-gray-200 bg-white text-sm font-medium text-ink">📄 PDF</button>
          <button onClick={() => sendLabourBillWA('+919876543210', { start_date: 'Nov 24', end_date: 'Nov 30', total_amount: netPay })}
            className="flex-1 py-3.5 rounded-2xl text-white text-sm font-medium"
            style={{ backgroundColor: WHATSAPP_GREEN }}>
            Approve & Pay
          </button>
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  WORKER LEDGER
// ═══════════════════════════════════════════════════════════
const DEMO_LEDGER = [
  { worker_name: 'Ravi Kumar', worker_type: 'Supervisor', month: 'November 2025', total_days: 18, total_amount: 14400, paid_amount: 14400, pending_amount: 0 },
  { worker_name: 'Rajesh', worker_type: 'Mason', month: 'November 2025', total_days: 16, total_amount: 11200, paid_amount: 9800, pending_amount: 1400 },
  { worker_name: 'Sunil', worker_type: 'Helper', month: 'November 2025', total_days: 18, total_amount: 7200, paid_amount: 5600, pending_amount: 1600 },
  { worker_name: 'Venkat', worker_type: 'Carpenter', month: 'November 2025', total_days: 12, total_amount: 7200, paid_amount: 0, pending_amount: 7200 },
]

function WorkersScreen({ onBack, db = {} }) {
  const [ledger, setLedger] = useState(DEMO_LEDGER)
  const [live, setLive] = useState(false)
  const [loading, setLoading] = useState(false)
  const [paying, setPaying] = useState(false)

  useEffect(() => {
    // Signed-in + a real Supabase site selected → show the live ledger
    if (!db.dbAuthed || !db.siteId) return
    let cancelled = false
    setLoading(true)
    getWorkerLedger(db.siteId).then(rows => {
      if (cancelled) return
      setLive(true)
      setLedger(rows.map(r => ({
        key: r.id,
        worker_name: r.worker_name,
        worker_type: r.worker_type || 'Worker',
        month: r.month || 'This month',
        total_days: r.total_days ?? 0,
        total_amount: r.total_amount ?? 0,
        paid_amount: r.paid_amount ?? 0,
        pending_amount: r.pending_amount ?? 0,
      })))
    }).catch(() => {
      if (!cancelled) toast('Could not load worker ledger', 'error')
    }).finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [db.dbAuthed, db.siteId])

  const handlePay = async (worker) => {
    setPaying(true)
    try {
      // Persist the payment on the live ledger so it survives refresh; demo mode updates locally
      if (live) {
        await updateWorkerLedger(db.siteId, worker.worker_name, { paidAmount: worker.total_amount })
      }
      setLedger(l => l.map(w => w.worker_name === worker.worker_name ? { ...w, paid_amount: w.total_amount, pending_amount: 0 } : w))
      await sendPaymentReceiptWA('+919876543210', {
        worker_name: worker.worker_name,
        amount: worker.pending_amount,
        utr: `UTR-${Date.now().toString(36).toUpperCase()}`,
        paid_at: new Date().toLocaleDateString('en-IN'),
      })
      const doc = generateWorkerReceiptPDF(worker)
      downloadPDF(doc, `payment-${worker.worker_name}-${Date.now()}.pdf`)
      toast(`Paid ₹${worker.pending_amount.toLocaleString()} to ${worker.worker_name}`)
    } catch (e) {
      toast(e.message || 'Payment could not be saved', 'error')
    }
    setPaying(false)
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <div>
            <h2 className="text-lg font-bold text-ink">Worker ledger</h2>
            <p className="text-xs text-muted">Payment history per worker</p>
          </div>
        </div>

        {/* Worker self-service link */}
        <button
          onClick={() => { /* Navigate to worker bot - would need state */ }}
          className="w-full bg-green-50 border border-green-200 rounded-2xl p-3 flex items-center gap-3 mt-3">
          <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center text-white text-lg flex-shrink-0">
            💬
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-medium text-ink">Worker self-service</p>
            <p className="text-xs text-muted">Workers can text to check balance, request payment — no app needed</p>
          </div>
          <span className="text-xs text-green-600 font-medium">Open →</span>
        </button>
      </div>

      <div className="px-5 pt-5 space-y-3">
        {loading && (
          <div className="text-center py-10">
            <div className="w-8 h-8 mx-auto border-2 border-[#111827] border-t-transparent rounded-full animate-spin mb-3"></div>
            <p className="text-xs text-muted">Loading worker ledger…</p>
          </div>
        )}
        {!loading && ledger.length === 0 && (
          <div className="text-center py-10">
            <span className="text-4xl block mb-2">🧾</span>
            <p className="text-sm text-muted">No worker entries yet.<br />Add days and amounts to start the ledger.</p>
          </div>
        )}
        {!loading && ledger.map(w => (
          <div key={w.key || w.worker_name} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-sm font-semibold text-ink">{w.worker_name}</p>
                <p className="text-xs text-muted">{w.worker_type} · {w.month}</p>
              </div>
              <span className="text-xs text-muted">{w.total_days} days</span>
            </div>
            <div className="space-y-1 mb-3">
              <div className="flex justify-between text-xs">
                <span className="text-muted">Total earned</span>
                <span className="text-ink">₹{w.total_amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted">Paid</span>
                <span className="text-green-600">₹{w.paid_amount.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted">Pending</span>
                <span className={`font-medium ${w.pending_amount > 0 ? 'text-red-500' : 'text-green-600'}`}>₹{w.pending_amount.toLocaleString()}</span>
              </div>
            </div>
            {w.pending_amount > 0 && (
              <button onClick={() => handlePay(w)} disabled={paying}
                className="w-full py-2 rounded-xl text-white text-xs font-medium disabled:opacity-50"
                style={{ backgroundColor: WHATSAPP_GREEN }}>
                {paying ? 'Processing...' : `Pay ₹${w.pending_amount.toLocaleString()}`}
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  SUBCONTRACTOR BILLS
// ═══════════════════════════════════════════════════════════
function SubcontractScreen({ onBack }) {
  const [bills, setBills] = useState([
    { id: 1, contractor: 'Arjun Electricals', work: 'Tower B — electrical wiring, 3rd & 4th floor', amount: 45000, status: 'pending' },
    { id: 2, contractor: 'Sri Lakshmi Plumbing', work: 'Tower B — plumbing for 4th floor', amount: 28000, status: 'pending' },
    { id: 3, contractor: 'Durga Steel Services', work: 'RCC steel supply, 5th floor', amount: 67000, status: 'paid' },
  ])
  const [showForm, setShowForm] = useState(false)
  const [form, setForm] = useState({ contractor: '', work: '', amount: '' })

  const handleCreate = async () => {
    if (!form.contractor || !form.amount) return
    const bill = await createSubcontractorBill({
      site_id: 'site-1',
      contractor_name: form.contractor,
      work_description: form.work,
      amount: parseFloat(form.amount),
    })
    setBills(b => [...b, { ...bill, status: 'pending' }])
    setForm({ contractor: '', work: '', amount: '' })
    setShowForm(false)
  }

  const handleDownload = (bill) => {
    const doc = generateSubcontractorBillPDF({
      id: bill.id,
      contractor_name: bill.contractor,
      work_description: bill.work,
      amount: bill.amount,
      tds_percent: 1,
      tds_amount: Math.round(bill.amount * 0.01),
      total_amount: Math.round(bill.amount * 0.99),
    })
    downloadPDF(doc, `subcontract-${bill.id}.pdf`)
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <h2 className="text-lg font-bold text-ink">Subcontractor bills</h2>
        </div>
      </div>

      <div className="px-5 pt-5 space-y-3">
        {bills.map(bill => (
          <div key={bill.id} className="bg-white rounded-2xl p-4 shadow-sm">
            <div className="flex items-start justify-between mb-2">
              <div>
                <p className="text-sm font-semibold text-ink">{bill.contractor}</p>
                <p className="text-xs text-muted mt-0.5">{bill.work}</p>
              </div>
              <span className={`text-xs px-2 py-0.5 rounded-full ${bill.status === 'paid' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                {bill.status}
              </span>
            </div>
            <div className="flex items-center justify-between pt-2 border-t border-gray-100">
              <div>
                <span className="text-sm font-bold text-ink">₹{bill.amount.toLocaleString()}</span>
                <span className="text-xs text-muted ml-2">TDS: ₹{Math.round(bill.amount * 0.01)}</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleDownload(bill)} className="text-xs px-3 py-1.5 rounded-lg border border-gray-200 text-ink">📄 PDF</button>
                {bill.status === 'pending' && (
                  <button className="text-xs px-3 py-1.5 rounded-lg text-white" style={{ backgroundColor: WHATSAPP_GREEN }}>Approve</button>
                )}
              </div>
            </div>
          </div>
        ))}

        {showForm ? (
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-3">
            <input placeholder="Contractor name" value={form.contractor} onChange={e => setForm(f => ({ ...f, contractor: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400" />
            <textarea placeholder="Work description" value={form.work} onChange={e => setForm(f => ({ ...f, work: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400 h-20" />
            <input type="number" placeholder="Amount (₹)" value={form.amount} onChange={e => setForm(f => ({ ...f, amount: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400" />
            <div className="flex gap-2">
              <button onClick={handleCreate} className="flex-1 py-3 rounded-2xl text-white text-sm font-medium" style={{ backgroundColor: TERRACOTTA }}>Create bill</button>
              <button onClick={() => setShowForm(false)} className="flex-1 py-3 rounded-2xl border border-gray-200 bg-white text-sm text-ink">Cancel</button>
            </div>
          </div>
        ) : (
          <button onClick={() => setShowForm(true)} className="w-full py-3.5 rounded-2xl border-2 border-dashed border-gray-300 text-sm font-medium text-muted">
            + Add subcontractor bill
          </button>
        )}
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  TEAM MANAGEMENT
// ═══════════════════════════════════════════════════════════
const DEMO_MEMBERS = [
  { id: 1, name: 'Suresh', role: 'owner', phone: '+919876543210', joined_at: '2025-01-15', is_active: true },
  { id: 2, name: 'Ravi Kumar', role: 'supervisor', phone: '+919876544321', joined_at: '2025-06-20', is_active: true },
  { id: 3, name: 'Manjunath', role: 'storekeeper', phone: '+919876545432', joined_at: '2025-06-20', is_active: true },
  { id: 4, name: 'Ramesh', role: 'contractor', phone: '+919876546543', joined_at: '2025-08-01', is_active: true },
]

function TeamScreen({ onBack, orgId, db = {} }) {
  const [members, setMembers] = useState(DEMO_MEMBERS)
  const [live, setLive] = useState(false)
  const [loading, setLoading] = useState(false)
  const [inviting, setInviting] = useState(false)
  const [showInvite, setShowInvite] = useState(false)
  const [inviteForm, setInviteForm] = useState({ phone: '', role: 'supervisor' })

  useEffect(() => {
    // Signed-in with a Supabase org → show the live team
    if (!db.dbAuthed || !db.orgId) return
    let cancelled = false
    setLoading(true)
    getTeamMembers(db.orgId).then(rows => {
      if (cancelled) return
      setLive(true)
      setMembers(rows.map(r => ({
        id: r.id,
        name: r.phone || r.email || 'Invited',
        role: r.role,
        phone: r.phone || r.email,
        is_active: !!r.user_id,
      })))
    }).catch(() => {
      if (!cancelled) toast('Could not load team members', 'error')
    }).finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [db.dbAuthed, db.orgId])

  const handleInvite = async () => {
    if (!inviteForm.phone) return
    setInviting(true)
    try {
      // Live mode invites into the real org; demo mode keeps the old behaviour
      const targetOrg = live ? db.orgId : orgId
      await inviteMember(targetOrg, null, inviteForm.phone, inviteForm.role, live ? null : 'site-1')
      setMembers(m => [...m, { id: Date.now(), name: inviteForm.phone, role: inviteForm.role, phone: inviteForm.phone, invited_at: new Date().toISOString(), is_active: false }])
      toast(`Invited ${inviteForm.phone} as ${inviteForm.role}`)
      setInviteForm({ phone: '', role: 'supervisor' })
      setShowInvite(false)
    } catch (e) {
      toast(e.message || 'Could not send invite', 'error')
    }
    setInviting(false)
  }

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <h2 className="text-lg font-bold text-ink">Team</h2>
        </div>
        <p className="text-xs text-muted ml-11">{members.length} members</p>
      </div>

      <div className="px-5 pt-5 space-y-3">
        {loading && (
          <div className="text-center py-10">
            <div className="w-8 h-8 mx-auto border-2 border-[#111827] border-t-transparent rounded-full animate-spin mb-3"></div>
            <p className="text-xs text-muted">Loading team…</p>
          </div>
        )}
        {!loading && members.map(member => (
          <div key={member.id} className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: TERRACOTTA }}>
              {member.name[0]}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-ink">{member.name}</p>
                <span className={`text-xs px-1.5 py-0.5 rounded-full ${ROLE_COLORS[member.role] || 'bg-gray-100'}`}>
                  {ROLE_LABELS[member.role] || member.role}
                </span>
              </div>
              <p className="text-xs text-muted">{member.phone}</p>
            </div>
            <div className={`w-2 h-2 rounded-full ${member.is_active ? 'bg-green-400' : 'bg-gray-300'}`} />
          </div>
        ))}

        {showInvite ? (
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-3">
            <input type="tel" placeholder="Phone number (+91...)" value={inviteForm.phone}
              onChange={e => setInviteForm(f => ({ ...f, phone: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink placeholder:text-gray-400" />
            <select value={inviteForm.role} onChange={e => setInviteForm(f => ({ ...f, role: e.target.value }))}
              className="w-full bg-cream border-0 rounded-xl px-3 py-2.5 text-sm text-ink">
              <option value="supervisor">Supervisor</option>
              <option value="storekeeper">Storekeeper</option>
              <option value="contractor">Contractor</option>
              <option value="owner">Owner</option>
            </select>
            <div className="flex gap-2">
              <button onClick={handleInvite} disabled={inviting} className="flex-1 py-3 rounded-2xl text-white text-sm font-medium disabled:opacity-50" style={{ backgroundColor: TERRACOTTA }}>{inviting ? 'Sending…' : 'Send invite'}</button>
              <button onClick={() => setShowInvite(false)} className="flex-1 py-3 rounded-2xl border border-gray-200 bg-white text-sm text-ink">Cancel</button>
            </div>
          </div>
        ) : (
          <button onClick={() => setShowInvite(true)} className="w-full py-3.5 rounded-2xl border-2 border-dashed border-gray-300 text-sm font-medium text-muted">
            + Invite team member
          </button>
        )}
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  NOTIFICATIONS
// ═══════════════════════════════════════════════════════════
const DEMO_NOTIFS = [
  { id: 1, type: 'approval', title: 'Material approval needed', message: 'TMT 12mm Steel — 15 tonnes requested for Tower B', time: '2 min ago', read: false },
  { id: 2, type: 'shortage', title: 'Delivery shortage alert', message: '4 bags short on OPC 53 Cement delivery', time: '1 hour ago', read: false },
  { id: 3, type: 'bill', title: 'Weekly bills ready', message: '4 labour bills generated for Nov 24-30', time: '3 hours ago', read: true },
  { id: 4, type: 'reminder', title: 'Daily report pending', message: 'Ravi hasn\'t sent today\'s report yet', time: '5 hours ago', read: true },
]

function NotificationsScreen({ onBack, db = {} }) {
  const [notifs, setNotifs] = useState(DEMO_NOTIFS)
  const [loading, setLoading] = useState(false)
  const liveRows = useRef(null) // live DB rows while on this screen

  useEffect(() => {
    if (!db.dbAuthed) {
      // Demo mode: mark all read locally as before
      setNotifs(n => n.map(x => ({ ...x, read: true })))
      liveRows.current = null
      return
    }
    // Signed in → pull the org's real notifications; marking read persists only on leave
    let cancelled = false
    setLoading(true)
    getNotifications().then(rows => {
      if (cancelled) return
      liveRows.current = rows
      setNotifs(rows.map(r => ({
        id: r.id,
        type: r.type,
        title: r.title,
        message: r.message,
        time: timeAgo(r.created_at),
        read: !!r.read,
      })))
    }).catch(() => {
      if (!cancelled) toast('Could not load notifications', 'error')
    }).finally(() => { if (!cancelled) setLoading(false) })
    return () => {
      cancelled = true
      // Leaving the screen marks anything we saw as read in the DB
      ;(liveRows.current || []).filter(r => !r.read).forEach(r => markNotificationRead(r.id).catch(() => {}))
      liveRows.current = null
    }
  }, [db.dbAuthed])

  const icons = { approval: '🔔', shortage: '⚠️', bill: '🧾', reminder: '⏰', system: 'ℹ️' }

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <h2 className="text-lg font-bold text-ink">Notifications</h2>
        </div>
      </div>

      <div className="px-5 pt-5 space-y-2">
        {loading && (
          <div className="text-center py-10">
            <div className="w-8 h-8 mx-auto border-2 border-[#111827] border-t-transparent rounded-full animate-spin mb-3"></div>
            <p className="text-xs text-muted">Loading notifications…</p>
          </div>
        )}
        {!loading && notifs.map(n => (
          <div key={n.id} className={`bg-white rounded-2xl p-4 shadow-sm ${!n.read ? 'border-l-4 border-terracotta' : ''}`}>
            <div className="flex items-start gap-3">
              <span className="text-xl flex-shrink-0">{icons[n.type] || '📢'}</span>
              <div className="flex-1">
                <p className="text-sm font-medium text-ink">{n.title}</p>
                <p className="text-xs text-muted mt-0.5">{n.message}</p>
                <p className="text-xs text-muted mt-1">{n.time}</p>
              </div>
            </div>
          </div>
        ))}
        {!loading && notifs.length === 0 && (
          <div className="text-center py-10">
            <span className="text-4xl block mb-2">✅</span>
            <p className="text-sm text-muted">All caught up!</p>
          </div>
        )}
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  SUPER ADMIN
// ═══════════════════════════════════════════════════════════
function AdminScreen({ onBack }) {
  const [orgs, setOrgs] = useState([
    { id: 1, name: 'Kavya Builders', slug: 'kavya-builders', plan: 'Pro', team_count: 4, sites: 2, status: 'active' },
    { id: 2, name: 'Sai Construction', slug: 'sai-construction', plan: 'Free', team_count: 2, sites: 1, status: 'active' },
    { id: 3, name: 'Lakshmi Traders', slug: 'lakshmi-traders', plan: 'Pro', team_count: 6, sites: 3, status: 'trial' },
  ])
  const [stats] = useState({ totalOrgs: 12, totalRevenue: 11988, activeUsers: 34, totalSites: 18 })

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <h2 className="text-lg font-bold text-ink">Super Admin</h2>
          <span className="text-xs px-2 py-0.5 rounded-full bg-red-100 text-red-700">Admin</span>
        </div>
      </div>

      {/* Admin stats */}
      <div className="px-5 pt-5">
        <div className="grid grid-cols-2 gap-3">
          {[
            { label: 'Organizations', value: stats.totalOrgs },
            { label: 'Revenue (₹)', value: `₹${stats.totalRevenue.toLocaleString()}` },
            { label: 'Active users', value: stats.activeUsers },
            { label: 'Total sites', value: stats.totalSites },
          ].map(s => (
            <div key={s.label} className="bg-white rounded-2xl p-4 shadow-sm">
              <p className="text-2xl font-bold text-ink">{s.value}</p>
              <p className="text-xs text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Org list */}
      <div className="px-5 mt-5">
        <h3 className="text-sm font-semibold text-ink mb-3">All organizations</h3>
        <div className="space-y-2">
          {orgs.map(org => (
            <div key={org.id} className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-ink">{org.name}</p>
                  <p className="text-xs text-muted">{org.team_count} members · {org.sites} sites</p>
                </div>
                <div className="text-right">
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    org.plan === 'Pro' ? 'bg-purple-100 text-purple-700' :
                    org.plan === 'Enterprise' ? 'bg-gold-100 text-gold-700' :
                    'bg-gray-100 text-gray-700'
                  }`}>{org.plan}</span>
                  <p className="text-xs text-muted mt-1">{org.status}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  WHATSAPP SETTINGS
// ═══════════════════════════════════════════════════════════
function WhatsAppSettings({ onBack }) {
  const [connected, setConnected] = useState(true)

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <h2 className="text-lg font-bold text-ink">WhatsApp</h2>
        </div>
      </div>

      <div className="px-5 pt-5 space-y-3">
        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: WHATSAPP_GREEN }}>
              <span className="text-white text-xl">💬</span>
            </div>
            <div>
              <p className="text-sm font-semibold text-ink">Kavya Builders</p>
              <p className="text-xs text-muted">+91 98765 43210</p>
            </div>
            <span className="ml-auto text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700 font-medium">Connected</span>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-sm text-ink">Business verification</span>
              <span className="text-xs text-yellow-600 font-medium">In review</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <span className="text-sm text-ink">Messages sent today</span>
              <span className="text-sm font-medium text-ink">12</span>
            </div>
            <div className="flex items-center justify-between py-2">
              <span className="text-sm text-ink">Auto-replies</span>
              <span className="text-xs text-green-600 font-medium">Active</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-ink mb-3">Message templates</h3>
          <div className="space-y-2">
            {['Attendance request', 'Delivery confirmation', 'Daily report', 'Labour bill', 'Payment receipt'].map(t => (
              <div key={t} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <span className="text-sm text-ink">{t}</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-green-100 text-green-700">Active</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  ESCALATION ENGINE — Auto-reminders
// ═══════════════════════════════════════════════════════════
function EscalationScreen({ onBack }) {
  const { translate, lang } = useTranslation()
  const [escalations, setEscalations] = useState([
    {
      id: 'att-today',
      type: 'attendance',
      title: 'Attendance not yet logged',
      message: '⏰ Reminder: Attendance for Lakeview Heights · Tower B not yet sent. Please log now.',
      time: new Date(),
      sent: false,
    },
    {
      id: 'rpt-today',
      type: 'daily_report',
      title: 'Daily report not submitted',
      message: '📷 Daily report for Lakeview Heights · Tower B is pending. Please submit before 7 PM.',
      time: new Date(Date.now() - 3600000),
      sent: false,
    },
    {
      id: 'bills-today',
      type: 'bills',
      title: '3 bills awaiting approval',
      message: '🧾 3 labour bills pending approval. Please review and approve.',
      time: new Date(Date.now() - 7200000),
      sent: false,
    },
  ])
  const [sending, setSending] = useState(false)

  const sendReminder = async (esc) => {
    setSending(true)
    try {
      await sendApprovalWA('+919876543210', esc.title, esc.message)
      setEscalations(es => es.map(e => e.id === esc.id ? { ...e, sent: true } : e))
    } catch (err) {
      console.error(err)
    } finally {
      setSending(false)
    }
  }

  const sendAll = async () => {
    setSending(true)
    for (const esc of escalations.filter(e => !e.sent)) {
      await sendReminder(esc)
    }
    setSending(false)
  }

  const typeIcons = { attendance: '⏰', daily_report: '📷', bills: '🧾', material_request: '🧱' }
  const unsentCount = escalations.filter(e => !e.sent).length

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-2">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <div>
            <h2 className="text-lg font-bold text-ink">Smart Reminders</h2>
            <p className="text-xs text-muted">Auto-follow-ups for pending items</p>
          </div>
        </div>

        {/* Status bar */}
        <div className="bg-white rounded-2xl p-3 shadow-sm mt-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted">Pending reminders</p>
              <p className="text-lg font-bold text-ink">{unsentCount} <span className="text-sm font-normal text-muted">need attention</span></p>
            </div>
            {unsentCount > 0 && (
              <button onClick={sendAll} disabled={sending}
                className="px-4 py-2 rounded-xl text-white text-xs font-medium disabled:opacity-50"
                style={{ backgroundColor: WHATSAPP_GREEN }}>
                {sending ? 'Sending...' : `Send all (${unsentCount})`}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="px-5 pt-5 space-y-3">
        {escalations.length === 0 ? (
          <div className="text-center py-10">
            <span className="text-4xl block mb-2">✅</span>
            <p className="text-sm text-muted">All caught up!</p>
            <p className="text-xs text-muted mt-1">No pending items needing reminders</p>
          </div>
        ) : (
          escalations.map(esc => (
            <div key={esc.id} className={`bg-white rounded-2xl p-4 shadow-sm ${!esc.sent ? 'border-l-4 border-terracotta' : 'opacity-60'}`}>
              <div className="flex items-start gap-3">
                <span className="text-2xl flex-shrink-0">{typeIcons[esc.type] || '⏰'}</span>
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-ink">{esc.title}</p>
                      <p className="text-xs text-muted mt-1">{esc.message}</p>
                      <p className="text-xs text-muted mt-1">
                        {new Date(esc.time).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                    {!esc.sent && (
                      <button onClick={() => sendReminder(esc)} disabled={sending}
                        className="px-3 py-1.5 rounded-lg text-white text-xs font-medium flex-shrink-0 disabled:opacity-50"
                        style={{ backgroundColor: WHATSAPP_GREEN }}>
                        Send
                      </button>
                    )}
                    {esc.sent && (
                      <span className="text-xs text-green-600 font-medium flex-shrink-0">✓ Sent</span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}

        {/* How it works */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mt-4">
          <h3 className="text-xs font-semibold text-blue-900 mb-2">⚡ How it works</h3>
          <div className="space-y-1.5">
            {[
              { time: '10:00 AM', rule: 'No attendance logged? → Reminder to supervisor' },
              { time: '6:00 PM', rule: 'No daily report? → Reminder to storekeeper' },
              { time: 'Every 4 hours', rule: 'Material request pending? → Reminder to owner' },
              { time: 'Every Saturday', rule: '3+ bills pending? → Reminder to approve' },
            ].map((item, i) => (
              <div key={i} className="flex gap-2 text-xs">
                <span className="text-blue-600 font-medium flex-shrink-0">{item.time}</span>
                <span className="text-blue-800">{item.rule}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  WORKER SELF-SERVICE — WhatsApp bot for workers
// ═══════════════════════════════════════════════════════════
function WorkerSelfServiceScreen({ onBack }) {
  const [worker, setWorker] = useState({
    id: 'WRK-001',
    name: 'Ravi Kumar',
    type: 'Mason',
    total: 14400,
    paid: 9800,
    pending: 4600,
  })

  return <WorkerSelfService worker={worker} onCommand={(cmd, w) => console.log('Command:', cmd, w)} />
}

// ═══════════════════════════════════════════════════════════
//  WHATSAPP THREAD — Site conversation view
// ═══════════════════════════════════════════════════════════
function WhatsAppThreadScreen({ onBack }) {
  const [messages, setMessages] = useState([
    { id: 1, type: 'system', text: 'Lakeview Heights · Tower B · Group created', time: '9:00 AM', sender: 'system' },
    { id: 2, type: 'attendance', sender: 'supervisor', senderName: 'Ravi Kumar', time: '9:30 AM',
      title: 'Attendance sent', body: '36 workers on site today',
      detail: 'Mason: 12 · Helper: 20 · Carpenter: 4 · Bar Bender: 0',
      allowReply: false },
    { id: 3, type: 'delivery', sender: 'storekeeper', senderName: 'Manjunath', time: '10:30 AM',
      title: 'OPC 53 Cement delivered', body: '196 good bags · 4 torn/wet',
      detail: 'Challan: CH-2025/0129 · Vehicle: KA-53-B-4418',
      shortage: 4, allowReply: true, replied: false,
      actions: { approve: true, reject: true } },
    { id: 4, type: 'approval', sender: 'owner', senderName: 'Suresh', time: '10:35 AM',
      title: 'Cement delivery approved', body: 'Shortage of 4 bags noted. Vendor will adjust in next delivery.',
      allowReply: false },
    { id: 5, type: 'report', sender: 'storekeeper', senderName: 'Manjunath', time: '7:05 PM',
      title: 'Daily Report — Wed 2 Dec', body: '5th floor slab poured. Reinforcement complete.',
      progressPercent: 65, allowReply: true, replied: false },
    { id: 6, type: 'bill', sender: 'system', senderName: 'System', time: 'Sat 6:00 AM',
      title: 'Weekly labour bills ready', body: '4 bills generated for Nov 24-30 · Total: ₹34,800',
      billTotal: 34800, allowReply: false },
    { id: 7, type: 'payment', sender: 'owner', senderName: 'Suresh', time: 'Sat 10:00 AM',
      title: 'Payment sent to 4 workers', body: '₹34,800 paid via UPI',
      allowReply: false },
  ])

  const handleApprove = (msgId) => {
    setMessages(m => m.map(x => x.id === msgId ? { ...x, actions: { ...x.actions, approve: false, reject: false, viewPO: true }, replied: true } : x))
  }
  const handleReject = (msgId) => {
    setMessages(m => m.map(x => x.id === msgId ? { ...x, replied: true } : x))
  }
  const handleSend = (msgId, text) => {
    setMessages(m => m.map(x => x.id === msgId ? {
      ...x, replied: true,
      replies: [...(x.replies || []), { from: 'You', text }]
    } : x))
  }

  return (
    <WhatsAppThread messages={messages} onApprove={handleApprove} onReject={handleReject} onSend={handleSend} />
  )
}

// ═══════════════════════════════════════════════════════════════
//  FIELD SIMULATOR — "what the field is typing on WhatsApp right now"
//  Everything typed here goes through the same shared pipeline as
//  the real webhook (parser → whatsapp_messages → realtime → LivePulse)
// ═══════════════════════════════════════════════════════════════
function FieldSimScreen({ onBack }) {
  const [role, setRole] = useState('supervisor')

  return (
    <div className="min-h-screen bg-cream">
      <div className="sticky top-0 z-10 bg-cream/95 backdrop-blur-sm px-4 pt-4 pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <button onClick={onBack} className="p-2 rounded-lg bg-white border border-gray-100 shadow-sm active:scale-95 transition-transform">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-ink"><polyline points="15 18 9 12 15 6" /></svg>
            </button>
            <div>
              <h1 className="font-bold text-ink text-sm leading-tight">Field Simulator</h1>
              <p className="text-[10px] text-muted">Messages go live to the dashboard ticker</p>
            </div>
          </div>
          <div className="flex gap-1">
            {['supervisor', 'storekeeper', 'worker'].map(r => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`px-2.5 py-1 rounded-full text-[10px] font-medium capitalize transition-colors ${
                  role === r ? 'text-white' : 'bg-white text-muted border border-gray-200'
                }`}
                style={role === r ? { backgroundColor: TERRACOTTA } : undefined}
              >
                {r}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="px-4 mt-3">
        <WhatsAppBot senderRole={role} />
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  LANDING PAGE
// ═══════════════════════════════════════════════════════════
function LandingPage({ onStart }) {
  const { translate, lang, changeLanguage } = useTranslation()

  return (
    <div className="min-h-screen bg-cream">
      {/* Language picker - top right */}
      <div className="absolute top-4 right-4 z-10">
        <LanguageSwitcher currentLang={lang} onChange={changeLanguage} compact />
      </div>

      {/* Hero */}
      <div className="px-5 pt-16 pb-10 text-center">
        <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ backgroundColor: TERRACOTTA }}>
          <span className="text-white font-bold text-2xl">क</span>
        </div>
        <h1 className="text-3xl font-bold text-ink mb-3">{translate('appName') || 'SiteSathi'}</h1>
        <p className="text-muted text-sm leading-relaxed max-w-xs mx-auto mb-2">
          {translate('tagline') || 'Your construction site, on WhatsApp.'}<br />
          {translate('tagline2') || 'No download. No training. No Excel.'}
        </p>
        <p className="text-xs text-muted">₹999/month per company · Unlimited workers</p>
      </div>

      {/* Problem → Solution */}
      <div className="px-5 space-y-3 mb-6">
        {[
          { emoji: '📱', problem: translate('problem_whatsapp') || 'WhatsApp groups with 800+ messages', solution: translate('solution_whatsapp') || 'Structured logs, searchable forever' },
          { emoji: '📊', problem: translate('problem_excel') || 'Excel files with 17 versions', solution: translate('solution_excel') || 'One live database, everyone sees the same numbers' },
          { emoji: '🎤', problem: translate('problem_voice') || 'Voice notes nobody can find', solution: translate('solution_voice') || 'Voice to structured data automatically' },
          { emoji: '🧾', problem: translate('problem_billing') || 'Saturday arguments about attendance', solution: translate('solution_billing') || 'GPS and photo proof, auto-generated bills' },
        ].map((item, i) => (
          <div key={i} className="bg-white rounded-2xl p-4 shadow-sm flex gap-3">
            <span className="text-2xl flex-shrink-0">{item.emoji}</span>
            <div>
              <p className="text-xs text-red-600 font-medium line-through mb-0.5">{item.problem}</p>
              <p className="text-sm text-ink font-medium">{item.solution}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Pricing */}
      <div className="px-5 mb-6">
        <div className="bg-white rounded-3xl p-5 shadow-sm">
          <h3 className="text-sm font-semibold text-ink mb-3 text-center">{translate('pricing_pro') || 'Simple pricing'}</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-2 border-b border-gray-100">
              <div>
                <p className="text-sm font-medium text-ink">{translate('pricing_free') || 'Free'}</p>
                <p className="text-xs text-muted">{translate('pricing_free_desc') || '1 site, 5 team members'}</p>
              </div>
              <span className="text-sm font-bold text-ink">₹0</span>
            </div>
            <div className="flex items-center justify-between py-2 border-b border-gray-100 bg-terracotta/5 -mx-2 px-2 rounded-xl">
              <div>
                <p className="text-sm font-semibold text-ink">{translate('pricing_pro') || 'Pro'}</p>
                <p className="text-xs text-muted">{translate('pricing_pro_desc') || 'Unlimited sites and workers'}</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold" style={{ color: TERRACOTTA }}>₹999</span>
                <p className="text-xs text-muted">{translate('pricing_per_month') || '/month'}</p>
              </div>
            </div>
            <div className="flex items-center justify-between py-2">
              <div>
                <p className="text-sm font-medium text-ink">{translate('pricing_enterprise') || 'Enterprise'}</p>
                <p className="text-xs text-muted">{translate('pricing_enterprise_desc') || 'White-label + API'}</p>
              </div>
              <div className="text-right">
                <span className="text-sm font-bold text-ink">₹2,999</span>
                <p className="text-xs text-muted">{translate('pricing_per_month') || '/month'}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="px-5 pb-10">
        <button
          onClick={onStart}
          className="w-full py-4 rounded-2xl text-white font-semibold text-base shadow-lg active:scale-95 transition-transform"
          style={{ backgroundColor: TERRACOTTA }}
        >
          {translate('pricing_start_free') || 'Start free — no credit card'}
        </button>
        <p className="text-xs text-muted text-center mt-3">
          {translate('pricing_works_on') || 'Works on WhatsApp'} · {translate('onboarding_existing_desc') || 'Your existing chats stay untouched'}
        </p>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  QUICK ADD SCREEN
// ═══════════════════════════════════════════════════════════
function QuickAddScreen({ onNavigate, onBack }) {
  const actions = [
    { icon: '📋', label: 'Attendance', screen: 'attendance', color: '#C85A3E' },
    { icon: '🧱', label: 'Material', screen: 'materials', color: '#D97706' },
    { icon: '🚚', label: 'Delivery', screen: 'delivery', color: '#059669' },
    { icon: '📷', label: 'Daily Report', screen: 'reports', color: '#2563EB' },
    { icon: '🧾', label: 'Bill', screen: 'bills', color: '#7C3AED' },
    { icon: '👷', label: 'Workers', screen: 'workers', color: '#DC2626' },
    { icon: '💰', label: 'Expense', screen: 'financials', color: '#059669' },
    { icon: '📐', label: 'Measurement', screen: 'measurement_book', color: '#0891B2' },
    { icon: '📥', label: 'Import Plan', screen: 'architect_import', color: '#8B5CF6' },
    { icon: '🧮', label: 'Materials Calc', screen: 'material_calc', color: '#F59E0B' },
    { icon: '📊', label: 'Weekly Report', screen: 'weekly_report', color: '#10B981' },
    { icon: '💵', label: 'Cost Tracker', screen: 'cost_tracker', color: '#EF4444' },
    { icon: '🔨', label: 'Trade View', screen: 'trade_dashboard', color: '#6366F1' },
    { icon: '🔍', label: 'Data Audit', screen: 'data_audit', color: '#EC4899' },
    { icon: '📷', label: 'Site Photos', screen: 'geo_photo', color: '#8B5CF6' },
    { icon: '📈', label: 'Progress Plan', screen: 'progress_tracker', color: '#10B981' },
    { icon: '🎤', label: 'Voice Entry', screen: 'voice_input', color: '#C85A3E' },
    { icon: '📷', label: 'Scan Bill', screen: 'bill_scanner', color: '#D97706' },
    { icon: '🤖', label: 'AI Check-in', screen: 'ai_checkin', color: '#6366F1' },
    { icon: '📊', label: 'Gantt Plan', screen: 'linked_gantt', color: '#0891B2' },
    { icon: '📐', label: 'Drawings', screen: 'drawing_manager', color: '#7C3AED' },
    { icon: '💳', label: 'Plans & Pricing', screen: 'subscription_plans', color: '#059669' },
    { icon: '🌍', label: 'NRI View', screen: 'nri_tracker', color: '#2563EB' },
  ]

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <h2 className="text-lg font-bold text-ink">Quick Add</h2>
        </div>
        <p className="text-xs text-muted ml-11">What do you want to log?</p>
      </div>
      <div className="px-5 pt-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {actions.map(a => (
            <button key={a.screen} onClick={() => onNavigate(a.screen)}
              className="bg-white rounded-2xl p-5 shadow-sm flex flex-col items-center gap-2 active:scale-95 transition-transform">
              <span className="text-2xl">{a.icon}</span>
              <span className="text-sm font-medium text-ink">{a.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  PROFILE SCREEN
// ═══════════════════════════════════════════════════════════
function ProfileScreen({ onBack, authUser, onSignOut, onManageAuth }) {
  const menuItems = [
    { icon: '👤', label: 'Account', desc: authUser ? `${authUser.email || authUser.phone} · signed in` : 'Not signed in — use demo mode' },
    { icon: '🏗️', label: 'My Sites', desc: '3 active sites' },
    { icon: '👥', label: 'Team', desc: 'Manage members & roles' },
    { icon: '🔔', label: 'Notifications', desc: 'Alerts & reminders' },
    { icon: '🌐', label: 'Language', desc: 'English, Hindi, Tamil, Kannada, Telugu' },
    { icon: '🌙', label: 'Dark Mode', desc: 'Toggle theme' },
    { icon: '💳', label: 'Subscription', desc: 'Pro plan — ₹999/month' },
    { icon: '❓', label: 'Help & Support', desc: 'WhatsApp, call, email' },
    { icon: '📋', label: 'Privacy Policy', desc: '' },
  ]

  return (
    <div className="min-h-screen bg-cream">
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center gap-3 mb-1">
          <button onClick={onBack} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
          <h2 className="text-lg font-bold text-ink">Profile</h2>
        </div>
      </div>
      <div className="px-5 pt-5 space-y-2">
        {menuItems.map((item, i) => (
          <button key={i}
            onClick={i === 0 && onManageAuth ? onManageAuth : undefined}
            className="w-full bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3 active:scale-[0.98] transition-transform text-left">
            <span className="text-lg">{item.icon}</span>
            <div className="flex-1">
              <p className="text-sm font-medium text-ink">{item.label}</p>
              {item.desc && <p className="text-[11px] text-muted">{item.desc}</p>}
            </div>
            {i === 0 && <span className="text-muted text-sm">›</span>}
          </button>
        ))}

        {authUser && onSignOut && (
          <button onClick={onSignOut}
            className="w-full bg-white rounded-2xl p-4 shadow-sm flex items-center gap-3 active:scale-[0.98] transition-transform text-left mt-4">
            <span className="text-lg">🚪</span>
            <div className="flex-1">
              <p className="text-sm font-medium text-red-600">Sign out</p>
              <p className="text-[11px] text-muted">Switch account or return to demo</p>
            </div>
          </button>
        )}
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════
//  MAIN APP
// ═══════════════════════════════════════════════════════════
const ROLE_SCREENS = {
  super_admin: ['dashboard', 'sites', 'attendance', 'materials', 'delivery', 'stock', 'reports', 'bills', 'workers', 'subcontract', 'team', 'notifications', 'admin', 'whatsapp', 'whatsapp_thread', 'escalation', 'material_catalog', 'photo_gallery', 'site_import', 'vendor_management', 'safety_logbook', 'quality_checklist', 'measurement_book', 'ra_bills', 'financials', 'statutory', 'pour_cards', 'boq', 'work_orders', 'site_diary', 'worker_register', 'material_transfer', 'client_invoices', 'payment_tracker', 'budget_alerts', 'field_sim'],
  owner: ['dashboard', 'sites', 'attendance', 'materials', 'delivery', 'stock', 'reports', 'bills', 'workers', 'subcontract', 'team', 'notifications', 'whatsapp', 'whatsapp_thread', 'escalation', 'material_catalog', 'photo_gallery', 'site_import', 'vendor_management', 'safety_logbook', 'quality_checklist', 'measurement_book', 'ra_bills', 'financials', 'statutory', 'pour_cards', 'boq', 'work_orders', 'site_diary', 'worker_register', 'material_transfer', 'client_invoices', 'payment_tracker', 'budget_alerts', 'profile', 'quickAdd', 'architect_import', 'material_calc', 'weekly_report', 'cost_tracker', 'trade_dashboard', 'data_audit', 'geo_photo', 'progress_tracker', 'voice_input', 'bill_scanner', 'ai_checkin', 'linked_gantt', 'drawing_manager', 'subscription_plans', 'nri_tracker', 'field_sim'],
  supervisor: ['dashboard', 'sites', 'attendance', 'delivery', 'reports', 'whatsapp_thread', 'field_sim'],
  storekeeper: ['dashboard', 'sites', 'delivery', 'stock', 'reports', 'whatsapp_thread', 'field_sim'],
  contractor: ['dashboard', 'materials', 'bills', 'whatsapp_thread', 'field_sim'],
}

function App() {
  const [screen, setScreen] = useState('landing')
  const [orgId, setOrgId] = useState(null)
  const [userRole, setUserRole] = useState('owner')
  const [savedSites, setSavedSites] = useState(() => loadSites())
  const [authUser, setAuthUser] = useState(null)
  const [authReady, setAuthReady] = useState(false)
  // Live DB identifiers (Supabase UUIDs) threaded into screens so they can
  // query real data. dbAuthed=false → screens stay on their demo data.
  const [db, setDb] = useState({ orgId: null, siteId: null, siteName: null, dbAuthed: false })
  const { isDark, toggle } = useDarkMode()
  const { lang, changeLanguage } = useTranslation()

  // Derive the current user's role from their team_members record.
  // Falls back to 'owner' when the user has no org membership yet
  // (e.g. just signed up, hasn't created/joined an org).
  const resolveRole = async () => {
    try {
      const org = await getCurrentOrg()
      return org?.role || 'owner'
    } catch {
      return 'owner'
    }
  }

  // Resolve the Supabase DB identifiers (real org_id + active site_id) for
  // the signed-in user, and match the active local registry site to a DB site
  // by name so screens can query real data.
  const loadDb = async (activeLocalSiteId) => {
    try {
      // ensureOrg() creates the user's org (Free plan, owner membership) on
      // first run, so a freshly signed-in user has real data to query.
      const org = await ensureOrg()
      if (!org) {
        setDb({ orgId: null, siteId: null, siteName: null, dbAuthed: false })
        return
      }
      const sites = await getSites()
      const active = loadSites().find(s => s.id === activeLocalSiteId)
      const target = sites.find(s => s.name === active?.name) || sites[0]
      // Org details: name + team WhatsApp line for the desk console side panel
      const orgDetails = await getOrgDetails(org.org_id)
      setDb({
        orgId: org.org_id,
        siteId: target?.id || null,
        siteName: target?.name || null,
        orgName: orgDetails?.name || null,
        orgPhone: orgDetails?.phone || null,
        memberId: org.memberId || null, // user's team_members row — FK for approvals
        dbAuthed: true,
      })
    } catch {
      setDb({ orgId: null, siteId: null, siteName: null, dbAuthed: false })
    }
  }

  // Shared sign-in handler: grab the fresh session, load the real role + db,
  // then land on the requested screen.
  const handleAuthSignedIn = async (next = 'dashboard') => {
    const res = await restoreSession()
    const user = res && !res.restored ? res : null
    setAuthUser(user)
    if (user) {
      setUserRole(await resolveRole())
      loadDb(orgId)
    }
    setScreen(next)
  }

  // On first mount, try to restore a Supabase auth session (email or phone).
  // Resolve the real role from the DB (team_members) instead of assuming 'owner'.
  useEffect(() => {
    restoreSession().then(async (res) => {
      const user = res && !res.restored ? res : null
      setAuthUser(user)
      if (user) {
        setUserRole(await resolveRole())
        loadDb(null)
      }
      setAuthReady(true)
    })
  }, [])

  // Reload the saved-sites list whenever we land on the onboarding screen,
  // so freshly created/imported sites appear immediately
  useEffect(() => {
    if (screen === 'onboarding') setSavedSites(loadSites())
  }, [screen])

  // Landing page
  if (screen === 'landing') {
    return <LandingPage onStart={() => setScreen('onboarding')} />
  }

  // Auth screen (email + phone/WhatsApp OTP)
  if (screen === 'auth') {
    return <AuthScreen
      onBack={() => setScreen('onboarding')}
      onSignedIn={() => handleAuthSignedIn('onboarding')}
    />
  }

  // Onboarding — now the post-sign-in hub (or the demo entry point).
  // "Explore the demo" : view a pre-loaded demo dashboard without touching
  // the user's saved sites — marketing-friendly, non-destructive
  if (screen === 'onboarding') {
    const handleDemo = () => {
      setOrgId('demo')
      setScreen('dashboard')
    }
    return <SiteOnboarding
      onBack={() => setScreen('landing')}
      onAuth={authUser ? null : () => setScreen('auth')}
      onDemo={handleDemo}
      existingSites={savedSites}
      onStart={(result) => {
        if (!result) return
        // Hard gate: a real site requires a signed-in user (not demo).
        if (!authUser) {
          setScreen('auth')
          return
        }
        if (result.mode === 'resume') {
          // Open a previously saved site directly
          touchSite(result.siteId)
          setOrgId(result.siteId)
          loadDb(result.siteId)
          setScreen('dashboard')
        } else if (result.mode === 'existing') {
          setScreen('site_import')
        } else {
          // New site — persist it so it shows up on next launch
          const id = saveSite({ name: result.siteName, floors: result.floors, mode: 'new' })
          setOrgId(id)
          loadDb(id)
          setScreen('dashboard')
        }
      }} />
  }

  // Site data import
  if (screen === 'site_import') {
    return <SiteDataImport onComplete={(result) => {
      // Import complete — persist the imported site profile
      const profile = result?.profile
      if (profile) {
        const name = profile.siteName?.trim()
          || `Imported site · ${new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}`
        const floors = profile.floors instanceof Set ? [...profile.floors] : undefined
        saveSite({ name, floors, mode: 'import', details: { address: profile.address } })
      }
      setScreen('dashboard')
    }} onBack={() => setScreen('onboarding')} />
  }

  const backTo = () => setScreen('dashboard')
  const allowedScreens = ROLE_SCREENS[userRole] || ROLE_SCREENS.owner

  const navigate = (target) => {
    if (allowedScreens.includes(target)) {
      setScreen(target)
    }
  }

  // Phase B (BRAVO): on desktop, owner surfaces get the side-nav console,
  // field surfaces stay in a phone-width column with a WhatsApp card.
  const screens = (
    <>
      {/* Dashboard: SiteCommandCenter for owner, RoleDashboard for other roles */}
      {screen === 'dashboard' && userRole === 'owner' && <SiteCommandCenter onNavigate={navigate} db={db} />}
      {screen === 'dashboard' && userRole !== 'owner' && <RoleDashboard role={userRole} userName={''} siteName={'Site'} onNavigate={navigate} />}
      {/* Field Simulator — type field messages, they flow through the live pipeline */}
      {allowedScreens.includes('field_sim') && screen === 'field_sim' && <FieldSimScreen onBack={backTo} />}
      {allowedScreens.includes('sites') && screen === 'sites' && (
        <SitesScreen
          onBack={backTo}
          onSwitchSite={(siteId) => {
            touchSite(siteId)
            setOrgId(siteId)
            loadDb(siteId)
            setScreen('dashboard')
          }}
          activeOrgId={orgId}
        />
      )}
      {allowedScreens.includes('attendance') && screen === 'attendance' && <AttendanceScreen onBack={backTo} />}
      {allowedScreens.includes('materials') && screen === 'materials' && <MaterialsScreen onBack={backTo} db={db} />}
      {allowedScreens.includes('delivery') && screen === 'delivery' && <DeliveryScreen onBack={backTo} />}
      {allowedScreens.includes('stock') && screen === 'stock' && <StockScreen onBack={backTo} db={db} />}
      {allowedScreens.includes('reports') && screen === 'reports' && <ReportsScreen onBack={backTo} navigate={navigate} />}
      {allowedScreens.includes('bills') && screen === 'bills' && <BillsScreen onBack={backTo} />}
      {allowedScreens.includes('workers') && screen === 'workers' && <WorkersScreen onBack={backTo} db={db} />}
      {allowedScreens.includes('subcontract') && screen === 'subcontract' && <SubcontractScreen onBack={backTo} />}
      {allowedScreens.includes('team') && screen === 'team' && <TeamScreen onBack={backTo} orgId={orgId} db={db} />}
      {allowedScreens.includes('notifications') && screen === 'notifications' && <NotificationsScreen onBack={backTo} db={db} />}
      {allowedScreens.includes('admin') && screen === 'admin' && <AdminScreen onBack={backTo} />}
      {screen === 'whatsapp' && <WhatsAppSettings onBack={backTo} />}
      {screen === 'whatsapp_thread' && <WhatsAppThreadScreen onBack={backTo} />}
      {screen === 'escalation' && <EscalationScreen onBack={backTo} />}
      {screen === 'workerSelfService' && <WorkerSelfServiceScreen onBack={backTo} />}
      {screen === 'site_import' && <SiteDataImport onBack={backTo} onComplete={(result) => setScreen('dashboard')} />}
      {screen === 'vendor_management' && <VendorManagement onBack={backTo} />}
      {screen === 'safety_logbook' && <SafetyLogbook onBack={backTo} />}
      {screen === 'quality_checklist' && <QualityChecklist onBack={backTo} />}
      {screen === 'measurement_book' && <MeasurementBook onBack={backTo} />}
      {screen === 'ra_bills' && <RABillGenerator onBack={backTo} />}
      {screen === 'financials' && <SiteFinancials onBack={backTo} />}
      {screen === 'statutory' && <StatutoryCompliance onBack={backTo} />}
      {screen === 'pour_cards' && <ConcretePourCard onBack={backTo} />}
      {screen === 'boq' && <BOQTracker onBack={backTo} />}
      {screen === 'work_orders' && <WorkOrderManager onBack={backTo} />}
      {screen === 'site_diary' && <SiteDiary onBack={backTo} />}
      {screen === 'worker_register' && <WorkerAttendanceRegister onBack={backTo} />}
      {screen === 'material_transfer' && <MaterialTransfer onBack={backTo} />}
      {screen === 'client_invoices' && <ClientInvoices onBack={backTo} />}
      {screen === 'payment_tracker' && <PaymentTracker onBack={backTo} />}
      {screen === 'budget_alerts' && <BudgetAlerts onBack={backTo} />}
      {screen === 'weekly_report' && <WeeklyReporter />}
      {screen === 'cost_tracker' && <CostTracker />}
      {screen === 'material_catalog' && <MaterialCatalog onBack={backTo} />}
      {screen === 'photo_gallery' && <PhotoGallery onBack={backTo} />}
      {screen === 'quickAdd' && <QuickAddScreen onNavigate={navigate} onBack={backTo} />}
      {screen === 'profile' && (
        <ProfileScreen
          onBack={backTo}
          authUser={authUser}
          onManageAuth={() => setScreen('auth')}
          onSignOut={async () => {
            const { signOut: doSignOut } = await import('./lib/supabase')
            await doSignOut()
            setAuthUser(null)
            setDb({ orgId: null, siteId: null, siteName: null, dbAuthed: false })
            setScreen('onboarding')
          }}
        />
      )}
      {screen === 'architect_import' && <ArchitectImporter onBack={backTo} />}
      {screen === 'material_calc' && <MaterialCalculator onBack={backTo} />}
      {screen === 'weekly_report' && <WeeklyReporter onBack={backTo} />}
      {screen === 'cost_tracker' && <CostTracker onBack={backTo} />}
      {screen === 'trade_dashboard' && <TradeDashboard onBack={backTo} />}
      {screen === 'data_audit' && <DataAudit onBack={backTo} />}
      {screen === 'geo_photo' && <GeoPhotoCapture onBack={backTo} />}
      {screen === 'progress_tracker' && <ProgressTracker onBack={backTo} />}
      {screen === 'voice_input' && <VoiceInput onBack={backTo} />}
      {screen === 'bill_scanner' && <BillScanner onBack={backTo} />}
      {screen === 'ai_checkin' && <AICheckin onBack={backTo} />}
      {screen === 'linked_gantt' && <LinkedGantt onBack={backTo} />}
      {screen === 'drawing_manager' && <DrawingManager onBack={backTo} />}
      {screen === 'subscription_plans' && <SubscriptionPlans onBack={backTo} />}
      {screen === 'nri_tracker' && <NRITracker onBack={backTo} />}
    </>
  )

  return (
    <>
      {/* Offline banner — shows on every screen when offline */}
      <OfflineBanner pendingCount={0} />

      {isFieldScreen(screen) || (screen === 'dashboard' && userRole !== 'owner') ? (
        <FieldColumn screen={screen} navigate={navigate} waPhone={db?.orgPhone}>
          {screens}
        </FieldColumn>
      ) : isConsoleScreen(screen, userRole) ? (
        <DeskConsole screen={screen} navigate={navigate} orgName={db?.orgName} waPhone={db?.orgPhone} allowed={allowedScreens}>
          {screens}
        </DeskConsole>
      ) : (
        screens
      )}
    </>
  )
}

export default App
