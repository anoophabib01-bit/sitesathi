import { useState } from 'react'
import { timeAgo } from '../lib/siteRegistry'

const TERRACOTTA = '#C85A3E'
const WHATSAPP_GREEN = '#25D366'

export default function SiteOnboarding({ onStart, existingSites = [], onBack = null, onDemo = null, onAuth = null }) {
  const [choice, setChoice] = useState(null) // 'new' | 'existing'
  const [siteName, setSiteName] = useState('')
  const [floors, setFloors] = useState(['Ground Floor', '1st Floor', '2nd Floor', '3rd Floor'])
  const [newFloor, setNewFloor] = useState('')

  const handleNewSite = () => {
    if (!siteName.trim()) return
    onStart({ mode: 'new', siteName: siteName.trim(), floors })
  }

  const handleExistingSite = () => {
    onStart({ mode: 'existing' })
  }

  const handleResumeSite = (site) => {
    onStart({ mode: 'resume', siteId: site.id, siteName: site.name, floors: site.floors, details: site.details })
  }

  const addFloor = () => {
    if (!newFloor.trim()) return
    setFloors(f => [...f, newFloor.trim()])
    setNewFloor('')
  }

  const removeFloor = (idx) => {
    if (floors.length <= 1) return
    setFloors(f => f.filter((_, i) => i !== idx))
  }

  // ── Main choice screen ────────────────────────────────────────────
  if (!choice) {
    return (
      <div className="min-h-screen bg-cream flex flex-col">
        {/* Header */}
        <div className="bg-paper px-5 pt-12 pb-8 rounded-b-[2.5rem] text-center relative">
          {onBack && (
            <button onClick={onBack} aria-label="Back"
              className="absolute left-4 top-4 w-9 h-9 flex items-center justify-center rounded-full bg-cream text-ink text-lg active:scale-95 transition-transform">
              ←
            </button>
          )}
          <span className="text-5xl block mb-4">🏗️</span>
          <h1 className="text-2xl font-bold text-ink mb-2">Welcome to SiteSathi</h1>
          <p className="text-sm text-muted max-w-xs mx-auto">Manage your construction site — materials, workers, bills, and more</p>
        </div>

        <div className="px-5 pt-8 pb-8 flex-1">
          {onAuth && (
            <div className="max-w-sm mx-auto mb-6">
              <button onClick={onAuth}
                className="w-full py-4 rounded-2xl text-white text-sm font-semibold shadow-lg active:scale-[0.98] transition-transform"
                style={{ backgroundColor: TERRACOTTA }}>
                Sign in to manage your sites
              </button>
              <p className="text-[11px] text-muted text-center mt-2">Real data requires a sign-in. Or browse without one below.</p>
            </div>
          )}

          <p className="text-base font-semibold text-ink text-center mb-1">Are you starting a new project or continuing an existing one?</p>
          <p className="text-xs text-muted text-center mb-6">We'll help you set up in seconds</p>

          <div className="space-y-4 max-w-sm mx-auto">
            {/* New site option */}
            <button onClick={() => setChoice('new')}
              className="w-full bg-white rounded-3xl p-6 shadow-sm text-left active:scale-[0.98] transition-transform hover:shadow-md">
              <div className="flex items-start gap-4">
                <span className="text-4xl flex-shrink-0">🆕</span>
                <div>
                  <p className="text-base font-bold text-ink mb-1">Starting a new site</p>
                  <p className="text-xs text-muted leading-relaxed">Set up your project from scratch. Add floors, workers, and start tracking fresh.</p>
                  <span className="inline-block mt-3 text-xs font-medium px-3 py-1.5 rounded-full text-white" style={{ backgroundColor: TERRACOTTA }}>
                    Get Started
                  </span>
                </div>
              </div>
            </button>

            {/* Existing site option */}
            <button onClick={() => setChoice('existing')}
              className="w-full bg-white rounded-3xl p-6 shadow-sm text-left active:scale-[0.98] transition-transform hover:shadow-md">
              <div className="flex items-start gap-4">
                <span className="text-4xl flex-shrink-0">📦</span>
                <div>
                  <p className="text-base font-bold text-ink mb-1">I have an ongoing site</p>
                  <p className="text-xs text-muted leading-relaxed">Import your existing data — Excel, WhatsApp chat, receipts, bills, attendance records.</p>
                  <span className="inline-block mt-3 text-xs font-medium px-3 py-1.5 rounded-full text-white" style={{ backgroundColor: WHATSAPP_GREEN }}>
                    Import Data
                  </span>
                </div>
              </div>
            </button>
          </div>

          {existingSites.length > 0 && (
            <div className="mt-8 max-w-sm mx-auto">
              <p className="text-xs text-muted text-center mb-3">Continue where you left off</p>
              <div className="space-y-2">
                {existingSites.map((site, i) => (
                  <button key={site.id || i} onClick={() => handleResumeSite(site)}
                    className="w-full bg-white rounded-2xl p-4 shadow-sm text-left flex items-center gap-3 active:scale-[0.98] transition-transform hover:shadow-md">
                    <span className="text-2xl">🏗️</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-ink truncate">{site.name}</p>
                      <p className="text-xs text-muted">
                        {site.floors?.length ? `${site.floors.length} floors · ` : ''}Last active {timeAgo(site.lastActive)}
                      </p>
                      {site.details?.address && (
                        <p className="text-xs text-muted truncate mt-0.5">📍 {site.details.address}</p>
                      )}
                    </div>
                    <span className="text-muted text-sm flex-shrink-0">›</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {onDemo && (
            <div className="mt-8 max-w-sm mx-auto">
              <button onClick={onDemo}
                className="w-full py-3.5 rounded-2xl border-2 border-dashed border-gray-300 text-sm font-medium text-muted active:scale-[0.98] transition-transform">
                Explore the demo site (your saved sites stay)
              </button>
            </div>
          )}
        </div>
      </div>
    )
  }

  // ── New site setup ────────────────────────────────────────────────
  if (choice === 'new') {
    return (
      <div className="min-h-screen bg-cream">
        <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
          <div className="flex items-center gap-3 mb-1">
            <button onClick={() => setChoice(null)} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
            <h2 className="text-lg font-bold text-ink">New Site Setup</h2>
          </div>
          <p className="text-xs text-muted ml-11">Tell us about your project</p>
        </div>

        <div className="px-5 pt-5 space-y-5">
          {/* Site name */}
          <div>
            <label className="text-sm font-medium text-ink block mb-2">Site / Project Name</label>
            <input type="text" value={siteName} onChange={e => setSiteName(e.target.value)} placeholder="e.g., Lakeview Apartments, Tower B"
              className="w-full bg-white border-0 rounded-2xl px-5 py-4 text-sm text-ink placeholder:text-gray-400 shadow-sm" />
          </div>

          {/* Floors */}
          <div>
            <label className="text-sm font-medium text-ink block mb-2">Floors / Levels</label>
            <div className="space-y-2">
              {floors.map((floor, idx) => (
                <div key={idx} className="bg-white rounded-xl px-4 py-3 flex items-center gap-3 shadow-sm">
                  <span className="text-lg">🏢</span>
                  <span className="text-sm text-ink flex-1">{floor}</span>
                  {floors.length > 1 && (
                    <button onClick={() => removeFloor(idx)} className="text-xs text-red-500 w-6 h-6 flex items-center justify-center rounded-full hover:bg-red-50">
                      ✕
                    </button>
                  )}
                </div>
              ))}
              <div className="flex gap-2">
                <input type="text" value={newFloor} onChange={e => setNewFloor(e.target.value)} placeholder="Add floor..."
                  className="flex-1 bg-white border-0 rounded-xl px-4 py-3 text-xs text-ink placeholder:text-gray-400 shadow-sm"
                  onKeyDown={e => e.key === 'Enter' && addFloor()} />
                <button onClick={addFloor} className="px-4 py-3 rounded-xl text-white text-xs font-medium" style={{ backgroundColor: TERRACOTTA }}>
                  + Add
                </button>
              </div>
            </div>
          </div>

          {/* Quick settings */}
          <div className="bg-white rounded-2xl p-5 shadow-sm space-y-3">
            <p className="text-sm font-medium text-ink">Quick Settings</p>
            <label className="flex items-center justify-between">
              <span className="text-xs text-muted">Enable WhatsApp notifications</span>
              <div className="w-10 h-6 bg-green-500 rounded-full relative">
                <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
              </div>
            </label>
            <label className="flex items-center justify-between">
              <span className="text-xs text-muted">Auto-approve low-value requests</span>
              <div className="w-10 h-6 bg-gray-200 rounded-full relative">
                <span className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full" />
              </div>
            </label>
            <label className="flex items-center justify-between">
              <span className="text-xs text-muted">Weekly bill reminders</span>
              <div className="w-10 h-6 bg-green-500 rounded-full relative">
                <span className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
              </div>
            </label>
          </div>

          <button onClick={handleNewSite} disabled={!siteName.trim()}
            className="w-full py-4 rounded-2xl text-white text-sm font-semibold active:scale-[0.98] transition-transform disabled:opacity-40"
            style={{ backgroundColor: TERRACOTTA }}>
            Create Site →
          </button>
        </div>
      </div>
    )
  }

  // ── Existing site ─────────────────────────────────────────────────
  if (choice === 'existing') {
    return (
      <div className="min-h-screen bg-cream">
        <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
          <div className="flex items-center gap-3 mb-1">
            <button onClick={() => setChoice(null)} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream"><span>←</span></button>
            <h2 className="text-lg font-bold text-ink">Import Your Data</h2>
          </div>
          <p className="text-xs text-muted ml-11">Bring your existing site records</p>
        </div>

        <div className="px-5 pt-6 space-y-4">
          {/* Site name */}
          <div>
            <label className="text-sm font-medium text-ink block mb-2">Site Name</label>
            <input type="text" value={siteName} onChange={e => setSiteName(e.target.value)} placeholder="e.g., Lakeview Apartments, Tower B"
              className="w-full bg-white border-0 rounded-2xl px-5 py-4 text-sm text-ink placeholder:text-gray-400 shadow-sm" />
          </div>

          {/* What they'll get */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <p className="text-sm font-medium text-ink mb-3">What gets imported</p>
            <div className="space-y-2.5">
              {[
                { icon: '🧱', text: 'All materials — quantities, rates, vendors' },
                { icon: '👷', text: 'Worker list with attendance history' },
                { icon: '🧾', text: 'Bills and payment records' },
                { icon: '🚚', text: 'Delivery records with vehicle numbers' },
                { icon: '📊', text: 'Stock levels and consumption patterns' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-lg">{item.icon}</span>
                  <span className="text-xs text-ink">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Supported formats */}
          <div className="bg-white rounded-2xl p-5 shadow-sm">
            <p className="text-sm font-medium text-ink mb-3">Supported formats</p>
            <div className="flex flex-wrap gap-2">
              {['Excel', 'CSV', 'WhatsApp Chat', 'Challan Photos', 'Manual Entry', 'TXT Export'].map(f => (
                <span key={f} className="text-xs px-3 py-1.5 rounded-full bg-cream text-ink font-medium">{f}</span>
              ))}
            </div>
          </div>

          <button onClick={handleExistingSite} disabled={!siteName.trim()}
            className="w-full py-4 rounded-2xl text-white text-sm font-semibold active:scale-[0.98] transition-transform disabled:opacity-40"
            style={{ backgroundColor: WHATSAPP_GREEN }}>
            Continue to Import →
          </button>

          <button onClick={() => { setChoice(null); setSiteName('') }}
            className="w-full py-3 rounded-2xl border-2 border-gray-200 bg-white text-sm font-medium text-ink">
            Skip — I'll add data later
          </button>
        </div>
      </div>
    )
  }

  return null
}
