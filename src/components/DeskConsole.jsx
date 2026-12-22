// ═══════════════════════════════════════════════════════════
//  SiteSathi — Desktop Desk Console (OPERATION ALPHA · Phase B BRAVO)
//
//  The website is the owner's desk side; the phone is the field side.
//  Same data, different jobs — the console never replaces the app:
//
//   - Owner surfaces (Command Center, Gantt, Costs, Invoices…) get a
//     grouped side-nav on lg+ screens.
//   - Field surfaces (attendance, delivery, materials, stock, reports,
//     workers) stay mobile-first: on desktop they render in a phone-width
//     column with a "Do it on WhatsApp" card beside them.
//   - Below lg the sidebar disappears — the app stays phone-first.
// ═══════════════════════════════════════════════════════════

import { useEffect, useState } from 'react'

const TERRACOTTA = '#C85A3E'
const WA_GREEN = '#25D366'

// Field screens that stay mobile-first. On the desk they get a
// phone-width column, never a fake full-width form.
const FIELD_SCREENS = new Set(['attendance', 'delivery', 'materials', 'stock', 'reports', 'workers', 'field_sim'])

// ── Side-nav model (shown on lg+, owner console) ──────────

const NAV_GROUPS = [
  { label: 'Overview', items: [
    { id: 'dashboard', icon: '🏠', label: 'Command Center' },
    { id: 'notifications', icon: '🔔', label: 'Alerts' },
    { id: 'sites', icon: '🏗️', label: 'Sites' },
  ]},
  { label: 'Planning', items: [
    { id: 'linked_gantt', icon: '📅', label: 'Gantt' },
    { id: 'boq', icon: '📐', label: 'BOQ' },
    { id: 'work_orders', icon: '📋', label: 'Work Orders' },
  ]},
  { label: 'Money', items: [
    { id: 'cost_tracker', icon: '💰', label: 'Costs' },
    { id: 'client_invoices', icon: '🧾', label: 'Invoices' },
    { id: 'payment_tracker', icon: '💳', label: 'Payments' },
    { id: 'bills', icon: '🧮', label: 'Bills' },
  ]},
  { label: 'Site & Team', items: [
    { id: 'reports', icon: '📝', label: 'Reports' },
    { id: 'worker_register', icon: '👷', label: 'Workers' },
    { id: 'vendor_management', icon: '🚚', label: 'Vendors' },
    { id: 'team', icon: '🤝', label: 'Team' },
  ]},
  { label: 'Live', items: [
    { id: 'field_sim', icon: '💬', label: 'Field Simulator' },
    { id: 'whatsapp_thread', icon: '📱', label: 'WhatsApp Thread' },
  ]},
]

// Per-screen WhatsApp prompts for the field-column side panel.
// Each mirrors a real command the shared bot parser understands.
const WA_PROMPTS = {
  attendance: { title: 'Field does this on WhatsApp', cmd: '12 mason 20 helper 4 carpenter' },
  delivery: { title: 'Field does this on WhatsApp', cmd: 'Cement 196 bags delivered KA01AB1234' },
  materials: { title: 'Field does this on WhatsApp', cmd: 'Need 50 cement 5th floor' },
  stock: { title: 'Field checks status on WhatsApp', cmd: 'Status' },
  reports: { title: 'Supervisor checks status on WhatsApp', cmd: 'Status' },
  workers: { title: 'Field marks absences on WhatsApp', cmd: 'Rajesh absent today' },
  field_sim: { title: 'Try it for real on WhatsApp', cmd: 'Help' },
}

export function waLinkFor(waPhone, command) {
  const digits = String(waPhone || '').replace(/\D/g, '')
  if (!digits) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(command)}`
}

export function isFieldScreen(screen) {
  return FIELD_SCREENS.has(screen)
}

// Owner surfaces that get the side-nav console on desktop (≥1024px).
// Anything else (auth, onboarding, landing, modals) renders plain.
export const CONSOLE_SCREENS = new Set(NAV_GROUPS.flatMap((g) => g.items.map((i) => i.id)))

// A screen in both sets renders as a field column (mobile-first wins).
export function isConsoleScreen(screen, role) {
  if (FIELD_SCREENS.has(screen)) return false
  return (role === 'owner' || role === 'super_admin') && CONSOLE_SCREENS.has(screen)
}

// ── PWA install: native prompt when available, guidance otherwise ──

function usePwaInstall() {
  const [deferred, setDeferred] = useState(null)
  useEffect(() => {
    const onPrompt = (e) => { e.preventDefault(); setDeferred(e) }
    window.addEventListener('beforeinstallprompt', onPrompt)
    return () => window.removeEventListener('beforeinstallprompt', onPrompt)
  }, [])
  const install = async () => {
    if (!deferred) return
    deferred.prompt()
    const choice = await deferred.userChoice
    if (choice?.outcome === 'accepted') setDeferred(null)
  }
  return { canPrompt: !!deferred, install }
}

// ── Sidebar ───────────────────────────────────────────────

function SideNav({ screen, navigate, orgName, allowed }) {
  const activeGroup = NAV_GROUPS.find((g) => g.items.some((i) => i.id === screen))
  const groups = allowed
    ? NAV_GROUPS.map((g) => ({ ...g, items: g.items.filter((i) => allowed.includes(i.id)) }))
        .filter((g) => g.items.length > 0)
    : NAV_GROUPS
  return (
    <nav className="lg:w-56 shrink-0 flex lg:flex-col gap-1.5 lg:gap-2 overflow-x-auto lg:overflow-x-visible py-1 lg:py-0">
      {groups.map((g) => (
        <div key={g.label} className="min-w-max lg:min-w-0 lg:flex-1 lg:mb-4">
          <p className="lg:px-1.5 text-[10px] font-bold uppercase tracking-wider text-gray-400 mb-1">
            {g.label}
          </p>
          <div className="flex lg:block gap-1">
            {g.items.map((it) => {
              const active = screen === it.id
              return (
                <button
                  key={it.id}
                  onClick={() => navigate(it.id)}
                  className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs font-medium text-left transition-colors lg:w-full ${
                    active
                      ? 'text-white shadow-sm'
                      : 'text-muted hover:text-ink hover:bg-white/70'
                  }`}
                  style={active ? { backgroundColor: TERRACOTTA } : undefined}
                >
                  <span>{it.icon}</span>
                  <span className="whitespace-nowrap">{it.label}</span>
                </button>
              )
            })}
          </div>
        </div>
      ))}
      {activeGroup?.label && (
        <p className="hidden lg:block text-[10px] text-gray-400 mt-auto">{activeGroup.label}</p>
      )}
      <p className="hidden lg:block text-[10px] text-gray-400 px-1.5">
        {orgName ? <>{orgName} · </> : null}desk console
      </p>
    </nav>
  )
}

function InstallPrompt() {
  const { canPrompt, install } = usePwaInstall()
  if (canPrompt) {
    return (
      <button onClick={install}
        className="w-full py-2.5 rounded-xl text-xs font-semibold text-white shadow-sm"
        style={{ backgroundColor: TERRACOTTA }}>
        ⬇ Install SiteSathi
      </button>
    )
  }
  return (
    <div className="bg-cream rounded-xl p-3 space-y-1.5">
      <p className="text-[11px] font-semibold text-ink">Install on this device</p>
      <p className="text-[10px] text-muted leading-snug">
        Browser menu → <span className="font-medium text-ink">"Install SiteSathi"</span> (desktop) or
        <span className="font-medium text-ink"> share → Add to home screen</span> (phone).
      </p>
    </div>
  )
}

// ── DeskConsole: grouped side-nav wrapper for owner surfaces ──

export function DeskConsole({ screen, navigate, orgName, waPhone, allowed, children }) {
  return (
    <div className="min-h-screen bg-cream lg:pl-[16.5rem] flex flex-col">
      <aside className="hidden lg:flex flex-col fixed inset-y-0 left-0 w-64 z-40 bg-cream/95 backdrop-blur-sm border-r border-gray-100 px-4 py-5 space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: TERRACOTTA }}>
            <span className="text-white font-bold text-base">क</span>
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-ink leading-tight">SiteSathi</p>
            <p className="text-[10px] text-muted truncate">{orgName || 'Desk console'}</p>
          </div>
        </div>
        <SideNav screen={screen} navigate={navigate} orgName={orgName} allowed={allowed} />
        <div className="mt-auto space-y-3">
          <InstallPrompt />
          {waPhone && (
            <p className="text-[10px] text-muted px-1">
              Team line: <span className="font-medium text-ink">{waPhone}</span>
            </p>
          )}
        </div>
      </aside>
      {/* Mobile/tablet: compact horizontal nav, phone-first.
          Not sticky — each screen owns its own sticky header.
          Hidden below sm: the Capacitor app loads this same URL and
          must keep its pure phone shell (bottom nav, no top strip). */}
      <div className="hidden sm:block lg:hidden px-3 pt-2 bg-cream">
        <SideNav screen={screen} navigate={navigate} allowed={allowed} />
      </div>
      <main className="flex-1 min-w-0">
        <div className="mx-auto w-full lg:max-w-6xl">{children}</div>
      </main>
    </div>
  )
}

// ── FieldColumn: phone-width column + WhatsApp side panel ──

export function FieldColumn({ screen, navigate, waPhone, children }) {
  const prompt = WA_PROMPTS[screen]
  const link = prompt ? waLinkFor(waPhone, prompt.cmd) : null

  return (
    <div className="min-h-screen bg-cream">
      <div className="flex items-start justify-center gap-6 xl:px-10 xl:py-8 lg:px-6">
        <div className="w-full max-w-md min-w-0 flex-shrink-0 lg:mx-auto lg:border-x lg:border-gray-100 lg:px-5 xl:rounded-3xl xl:border xl:border-gray-100 xl:shadow-sm xl:bg-white">
          {children}
        </div>

        {prompt && (
          <aside className="hidden xl:block w-72 shrink-0 sticky top-8">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-8 h-8 rounded-lg flex items-center justify-center text-base" style={{ backgroundColor: `${WA_GREEN}1A` }}>📱</span>
                <p className="text-xs font-bold text-ink">{prompt.title}</p>
              </div>
              <p className="text-[11px] text-muted leading-relaxed">
                The field never installs anything. They text one command to your
                team number — SiteSathi parses it, saves it, and the live feed
                updates right here.
              </p>
              <div className="bg-cream rounded-xl px-3 py-2.5">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-gray-400 mb-1">Command</p>
                <p className="text-xs font-mono text-ink break-words">{prompt.cmd}</p>
              </div>
              {link ? (
                <a href={link} target="_blank" rel="noreferrer"
                  className="flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-white shadow-sm hover:opacity-95 transition-opacity"
                  style={{ backgroundColor: WA_GREEN }}>
                  Do it on WhatsApp
                </a>
              ) : (
                <button onClick={() => navigate('whatsapp')}
                  className="w-full py-2.5 rounded-xl text-xs font-bold text-white shadow-sm transition-opacity hover:opacity-90"
                  style={{ backgroundColor: TERRACOTTA }}>
                  Set your team WhatsApp number
                </button>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  )
}

export default DeskConsole
