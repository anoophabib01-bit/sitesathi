// ═══════════════════════════════════════════════════════════
//  SiteSathi — Offline Store
//  Client-side IndexedDB data layer for offline-first operation.
//  Raw IndexedDB API, no external libraries.
// ═══════════════════════════════════════════════════════════

const DB_NAME = 'sitesathi_offline'
const DB_VERSION = 1

// ── Object store definitions ────────────────────────────────

const STORES = {
  attendance:        { keyPath: 'id' },
  deliveries:        { keyPath: 'id' },
  reports:           { keyPath: 'id' },
  photos:            { keyPath: 'id' },
  material_requests: { keyPath: 'id' },
  pending_sync:      { keyPath: 'id', autoIncrement: true },
}

// ── Backoff schedule: 1 s, 2 s, 4 s, 8 s, 16 s (max 5 retries) ──

const BACKOFF_MS = [1_000, 2_000, 4_000, 8_000, 16_000]
const MAX_RETRIES = 5

// ── Batch size for queue processing ────────────────────────

const BATCH_SIZE = 5

// ── Network-status state ───────────────────────────────────

let _onlineStatus = { online: null, type: 'unknown' }
const _statusListeners = new Set()

function setOnlineStatus(status) {
  _onlineStatus = status
  _statusListeners.forEach(fn => fn(status))
}

function onOnlineStatusChange(fn) {
  _statusListeners.add(fn)
  return () => _statusListeners.delete(fn)
}

// ═══════════════════════════════════════════════════════════
//  Core IndexedDB helpers
// ═══════════════════════════════════════════════════════════

/**
 * Opens (or creates) the sitesathi_offline database and ensures all
 * required object stores exist.
 */
export function initDB() {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = (event) => {
      const db = event.target.result

      for (const [storeName, config] of Object.entries(STORES)) {
        if (!db.objectStoreNames.contains(storeName)) {
          const store = db.createObjectStore(storeName, config)
          // Index for fast pending-sync lookups
          if (storeName === 'pending_sync') {
            store.createIndex('store_name', 'storeName', { unique: false })
            store.createIndex('synced', 'synced', { unique: false })
          }
        }
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

/**
 * Generic helper: run a transaction against a single store.
 */
function transaction(db, storeName, mode) {
  const tx = db.transaction(storeName, mode)
  return tx.objectStore(storeName)
}

// ═══════════════════════════════════════════════════════════
//  CRUD operations
// ═══════════════════════════════════════════════════════════

/**
 * Saves a record to the given store with synced=false and enqueues
 * it in pending_sync for later upload.
 *
 * @param {string} storeName  One of the STORES keys
 * @param {object} data       Record payload (id will be generated if missing)
 * @returns {Promise<void>}
 */
export async function saveOffline(storeName, data) {
  const db = await initDB()

  const record = {
    ...data,
    id: data.id || `off_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    timestamp: data.timestamp || new Date().toISOString(),
    synced: false,
    retry_count: 0,
  }

  // Save to domain store
  await new Promise((resolve, reject) => {
    const store = transaction(db, storeName, 'readwrite')
    const req = store.put(record)
    req.onsuccess = resolve
    req.onerror = () => reject(req.error)
  })

  // Enqueue for sync
  await new Promise((resolve, reject) => {
    const store = transaction(db, 'pending_sync', 'readwrite')
    const req = store.add({
      storeName,
      recordId: record.id,
      data: record,
      timestamp: record.timestamp,
      synced: false,
      retry_count: 0,
    })
    req.onsuccess = resolve
    req.onerror = () => reject(req.error)
  })
}

/**
 * Returns every record in the given store.
 *
 * @param {string} storeName
 * @returns {Promise<Array>}
 */
export async function getOffline(storeName) {
  const db = await initDB()
  return new Promise((resolve, reject) => {
    const store = transaction(db, storeName, 'readonly')
    const req = store.getAll()
    req.onsuccess = () => resolve(req.result || [])
    req.onerror = () => reject(req.error)
  })
}

/**
 * Returns all pending-sync items sorted by timestamp (oldest first).
 *
 * @returns {Promise<Array>}
 */
export async function getPendingSync() {
  const db = await initDB()
  return new Promise((resolve, reject) => {
    const store = transaction(db, 'pending_sync', 'readonly')
    const req = store.getAll()
    req.onsuccess = () => {
      const items = (req.result || [])
        .filter(item => !item.synced && item.status !== 'failed_permanently')
        .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp))
      resolve(items)
    }
    req.onerror = () => reject(req.error)
  })
}

/**
 * Marks a pending_sync entry (by its auto-increment id) as synced.
 *
 * @param {number} id  The pending_sync key (auto-increment)
 * @returns {Promise<void>}
 */
export async function markSynced(id) {
  const db = await initDB()
  await new Promise((resolve, reject) => {
    const store = transaction(db, 'pending_sync', 'readwrite')
    const getReq = store.get(id)
    getReq.onsuccess = () => {
      const record = getReq.result
      if (!record) return resolve()
      record.synced = true
      record.status = 'synced'
      record.syncedAt = new Date().toISOString()
      const putReq = store.put(record)
      putReq.onsuccess = resolve
      putReq.onerror = () => reject(putReq.error)
    }
    getReq.onerror = () => reject(getReq.error)
  })
}

/**
 * Removes every record whose synced flag is true. Call after a
 * successful batch sync to keep the queue lean.
 *
 * @returns {Promise<number>}  Number of records cleared
 */
export async function clearSynced() {
  const db = await initDB()
  const items = await getPendingSync()

  let cleared = 0
  for (const item of items) {
    if (item.synced) {
      await new Promise((resolve, reject) => {
        const store = transaction(db, 'pending_sync', 'readwrite')
        const req = store.delete(item.id)
        req.onsuccess = () => { cleared++ ; resolve() }
        req.onerror = () => reject(req.error)
      })
    }
  }
  return cleared
}

// ═══════════════════════════════════════════════════════════
//  Sync queue processor
// ═══════════════════════════════════════════════════════════

/**
 * Attempts to push all pending items to the server.
 *
 * Each item is posted to the appropriate Supabase endpoint based on
 * its storeName. On success it is marked synced; on failure the
 * retry_count increments and it stays in the queue. After 5 failures
 * the item is flagged 'failed_permanently' and the user is notified.
 *
 * Processes up to BATCH_SIZE items at a time to avoid overwhelming
 * the server.
 *
 * @returns {{ synced: number, failed: number, total: number }}
 */
export async function syncQueue() {
  const db = await initDB()
  const items = await getPendingSync()

  if (items.length === 0) {
    return { synced: 0, failed: 0, total: 0 }
  }

  const batch = items.slice(0, BATCH_SIZE)
  let synced = 0
  let failed = 0

  for (const item of batch) {
    try {
      const ok = await attemptPost(item)
      if (ok) {
        await markSynced(item.id)
        synced++
      } else {
        await incrementRetry(db, item)
        failed++
      }
    } catch (err) {
      console.error('[OfflineStore] Sync error for item', item.id, err)
      await incrementRetry(db, item)
      failed++
    }
  }

  // Cleanup synced records so the queue stays small
  if (synced > 0) {
    await clearSynced()
  }

  return { synced, failed, total: items.length }
}

/**
 * Performs a single POST to the app's API for one queue item.
 * Maps the storeName to the correct Supabase table + helper.
 *
 * @param  {object} item  A pending_sync record
 * @returns {Promise<boolean>}  true if server accepted, false on error
 */
async function attemptPost(item) {
  const { storeName, data } = item

  // Import Supabase lazily to avoid circular deps at module load
  const { supabase } = await import('./supabase.js')

  let result
  switch (storeName) {
    // Map each domain store to its Supabase table
    case 'attendance': {
      const { saveAttendance } = await import('./supabase.js')
      const { site_id, floor_id, records, date } = data
      result = await saveAttendance(site_id, floor_id, records || [data])
      break
    }
    case 'deliveries': {
      const { submitDelivery } = await import('./supabase.js')
      result = await submitDelivery(data)
      break
    }
    case 'reports': {
      const { submitDailyReport } = await import('./supabase.js')
      result = await submitDailyReport(data)
      break
    }
    case 'material_requests': {
      const { submitMaterialRequest } = await import('./supabase.js')
      result = await submitMaterialRequest(data)
      break
    }
    case 'photos':
      // Photos are uploaded separately via Supabase Storage
      result = await uploadPhoto(data)
      break
    default: {
      // Generic insert fallback
      const table = storeName.replace(/_/g, '').replace(/s$/, '') + 's'
      const res = await supabase.from(table).insert(data)
      result = res.data
      if (res.error) throw res.error
      break
    }
  }

  return !!result
}

/**
 * Uploads a photo to Supabase Storage (placeholder — wire to your
 * storage bucket in production).
 */
async function uploadPhoto(data) {
  const { supabase } = await import('./supabase.js')

  // If the data contains a base64 data URL, convert to blob and upload
  if (data.base64 && data.path) {
    const [header, body] = data.base64.split(',')
    const mime = header.match(/:(.*?);/)?.[1] || 'image/jpeg'
    const bytes = Uint8Array.from(atob(body), c => c.charCodeAt(0))
    const blob = new Blob([bytes], { type: mime })

    const { error } = await supabase.storage
      .from('site-photos')
      .upload(data.path, blob, { contentType: mime, upsert: true })

    if (error) throw error
    return true
  }

  // If already has a URL, treat as success
  if (data.url) return true

  return false
}

/**
 * Increments the retry_count for a queue item and flags it if the
 * max is exceeded.
 */
async function incrementRetry(db, item) {
  const store = transaction(db, 'pending_sync', 'readwrite')
  const newCount = (item.retry_count || 0) + 1

  await new Promise((resolve, reject) => {
    const getReq = store.get(item.id)
    getReq.onsuccess = () => {
      const record = getReq.result
      if (!record) return resolve()
      record.retry_count = newCount
      record.status = newCount >= MAX_RETRIES ? 'failed_permanently' : 'pending'
      const putReq = store.put(record)
      putReq.onsuccess = resolve
      putReq.onerror = () => reject(putReq.error)
    }
    getReq.onerror = () => reject(getReq.error)
  })
}

// ═══════════════════════════════════════════════════════════
//  Network detection
// ═══════════════════════════════════════════════════════════

/**
 * Checks whether the device has real internet connectivity.
 * navigator.onLine only tells us if we're connected to a network,
 * not whether the internet is reachable.
 *
 * @returns {{ online: boolean, type: 'wifi'|'cellular'|'unknown' }}
 */
export async function checkNetworkStatus() {
  // Start with the browser's best guess
  if (!navigator.onLine) {
    return { online: false, type: 'unknown' }
  }

  // Attempt a lightweight fetch to confirm actual connectivity
  // Using a HEAD request to a fast CDN endpoint with a short timeout
  try {
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 3_000)

    const res = await fetch('https://www.gstatic.com/generate_204', {
      method: 'HEAD',
      mode: 'no-cors',
      cache: 'no-store',
      signal: controller.signal,
    })

    clearTimeout(timeout)

    // If we reach here, we have internet access
    // Determine connection type (experimental API, not supported everywhere)
    const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection
    const type = conn?.effectiveType === 'cellular' ? 'cellular'
      : conn?.type === 'cellular' ? 'cellular'
      : 'wifi'

    return { online: true, type }
  } catch {
    // Fetch failed — we're likely offline or behind a captive portal
    return { online: false, type: 'unknown' }
  }
}

// ═══════════════════════════════════════════════════════════
//  Auto-sync orchestration
// ═══════════════════════════════════════════════════════════

let _syncIntervalId = null
const _syncCallbacks = new Set()

function onSyncResult(fn) {
  _syncCallbacks.add(fn)
  return () => _syncCallbacks.delete(fn)
}

function _emitSyncResult(result) {
  _syncCallbacks.forEach(fn => fn(result))
}

/**
 * Attempts to sync the queue. Called automatically when the device
 * comes online and periodically every 30 seconds while online.
 */
export async function attemptSync() {
  const result = await syncQueue()
  _emitSyncResult(result)
  return result
}

/**
 * Starts listening for browser online/offline events and triggers
 * a sync when connectivity is restored. Also starts a 30-second
 * periodic sync while online.
 */
export function startAutoSync() {
  // Sync when coming online
  window.addEventListener('online', async () => {
    const status = await checkNetworkStatus()
    setOnlineStatus(status)
    await attemptSync()
  })

  // Update status when going offline
  window.addEventListener('offline', async () => {
    setOnlineStatus({ online: false, type: 'unknown' })
  })

  // Periodic sync every 30 seconds while online
  _syncIntervalId = setInterval(async () => {
    if (navigator.onLine) {
      await attemptSync()
    }
  }, 30_000)
}

/**
 * Stops the periodic sync interval.
 */
export function stopAutoSync() {
  if (_syncIntervalId) {
    clearInterval(_syncIntervalId)
    _syncIntervalId = null
  }
}

// ═══════════════════════════════════════════════════════════
//  Exports summary
// ═══════════════════════════════════════════════════════════

export { setOnlineStatus, onOnlineStatusChange, onSyncResult }

export default {
  initDB,
  saveOffline,
  getOffline,
  getPendingSync,
  markSynced,
  clearSynced,
  syncQueue,
  attemptSync,
  checkNetworkStatus,
  startAutoSync,
  stopAutoSync,
}
