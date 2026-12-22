// ═══════════════════════════════════════════════════════════
//  SiteSathi — minimal toast
//  Call `toast('Saved ✓')` or `toast('Failed', 'error')` from
//  anywhere in the app. Renders a small auto-dismissing card.
//  No dependency, no state management — just an event + a DOM mount.
// ═══════════════════════════════════════════════════════════

export function toast(message, kind = 'success', ms = 3000) {
  const host = document.getElementById('sitesathi-toast')
  const el = document.createElement('div')
  el.className = `fixed bottom-24 left-5 right-5 z-50 rounded-2xl px-4 py-3 text-xs font-medium shadow-lg ${
    kind === 'error' ? 'bg-red-50 text-red-700' : kind === 'warn' ? 'bg-yellow-50 text-yellow-800' : 'bg-white text-ink'
  }`
  el.textContent = message
  el.style.border = kind === 'error' ? '1px solid #fecaca' : kind === 'warn' ? '1px solid #fde68a' : '1px solid #e5e7eb'
  if (host) host.appendChild(el)
  requestAnimationFrame(() => el.style.opacity = '1')
  setTimeout(() => {
    el.style.opacity = '0'
    el.style.transition = 'opacity 300ms'
    setTimeout(() => el.remove(), 320)
  }, ms)
}

export function mountToastHost() {
  if (document.getElementById('sitesathi-toast')) return
  const host = document.createElement('div')
  host.id = 'sitesathi-toast'
  host.style.cssText =
    'position:fixed;bottom:0;left:0;right:0;display:flex;flex-direction:column;gap:8px;z-index:50;pointer-events:none;padding:0 20px'
  document.body.appendChild(host)
}
