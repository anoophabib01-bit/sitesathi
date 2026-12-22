// ═══════════════════════════════════════════════════════════
//  SiteSathi — Site Registry
//  Persists saved sites in localStorage so users can resume
//  their work across app restarts (web + Android WebView).
//  Systematic: one key, versioned shape, safe JSON parsing.
// ═══════════════════════════════════════════════════════════

const KEY = 'sitesathi_sites'
const VERSION = 1

// ── Shape of one registry entry ─────────────────────────────
// {
//   id: 'site_xxxxx',
//   name: 'Lakeview Apartments, Tower B',
//   floors: ['Ground Floor', '1st Floor'],
//   mode: 'new' | 'import',
//   createdAt: '2026-12-20T09:30:00.000Z',
//   lastActive: '2026-12-21T08:15:00.000Z',
//   details: { address?, budgetTotal?, client?, floorsCount? }  // optional
// }

function readAll() {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    if (!Array.isArray(parsed)) return []
    // Defensively keep only entries that have the required fields
    return parsed.filter(s => s && s.id && s.name && s.lastActive !== undefined)
  } catch {
    return []
  }
}

function writeAll(sites) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ version: VERSION, sites }))
  } catch {
    // Storage full / unavailable — fail silently, app still works in-memory
  }
}

/**
 * Load all saved sites, most recently active first.
 * @returns {Array} registry entries
 */
export function loadSites() {
  return readAll().sort((a, b) => new Date(b.lastActive) - new Date(a.lastActive))
}

/**
 * Save (or upsert) a site and return its id.
 * @param {{ name: string, floors?: string[], mode?: string, details?: object }} site
 * @returns {string} the site id
 */
export function saveSite(site) {
  const sites = readAll()
  const now = new Date().toISOString()
  let entry = sites.find(s => s.id === site.id)

  if (!entry) {
    entry = {
      id: `site_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      createdAt: now,
    }
    sites.push(entry)
  }

  entry.name = site.name || entry.name
  if (site.floors) entry.floors = site.floors
  if (site.mode) entry.mode = site.mode
  if (site.details) entry.details = { ...entry.details, ...site.details }
  entry.lastActive = now

  writeAll(sites)
  return entry.id
}

/**
 * Mark a site as opened "now" — drives the "Last active" ordering.
 * @param {string} siteId
 */
export function touchSite(siteId) {
  const sites = readAll()
  const entry = sites.find(s => s.id === siteId)
  if (entry) {
    entry.lastActive = new Date().toISOString()
    writeAll(sites)
  }
}

/**
 * Remove a site from the registry.
 * @param {string} siteId
 */
export function removeSite(siteId) {
  writeAll(readAll().filter(s => s.id !== siteId))
}

/**
 * Human-friendly "last active" label.
 * @param {string} isoDate
 * @returns {string}
 */
export function timeAgo(isoDate) {
  if (!isoDate) return 'recently'
  const diffMs = Date.now() - new Date(isoDate).getTime()
  const mins = Math.floor(diffMs / 60_000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins} min ago`
  const hours = Math.floor(mins / 60)
  if (hours < 24) return `${hours} hr ago`
  const days = Math.floor(hours / 24)
  if (days < 30) return `${days} day${days > 1 ? 's' : ''} ago`
  return new Date(isoDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })
}

export default { loadSites, saveSite, touchSite, removeSite, timeAgo }
