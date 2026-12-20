// ═══════════════════════════════════════════════════════════
//  SiteSathi — useOfflineMode Hook
//  React wrapper around the offline store. Provides UI state,
//  auto-sync, and three ready-to-use visual components.
// ═══════════════════════════════════════════════════════════

import { useState, useEffect, useCallback, useRef } from 'react'
import {
  initDB,
  getPendingSync,
  attemptSync,
  checkNetworkStatus,
  startAutoSync,
  stopAutoSync,
  saveOffline,
} from '../lib/offlineStore'

// ═══════════════════════════════════════════════════════════
//  Hook
// ═══════════════════════════════════════════════════════════

/**
 * useOfflineMode
 *
 * Tracks connectivity, pending-sync count, and last sync time.
 * Auto-starts periodic sync when the component mounts.
 *
 * @returns {{
 *   isOnline:        boolean
 *   pendingCount:    number
 *   lastSyncTime:    string|null     ISO timestamp of last successful sync
 *   syncInProgress:  boolean
 *   saveOffline:     (store, data) => Promise<void>
 *   syncNow:         () => Promise<{ synced, failed, total }>
 *   clearQueue:      () => Promise<number>
 * }}
 */
export function useOfflineMode() {
  const [isOnline, setIsOnline] = useState(true)
  const [pendingCount, setPendingCount] = useState(0)
  const [lastSyncTime, setLastSyncTime] = useState(null)
  const [syncInProgress, setSyncInProgress] = useState(false)

  // Use a ref so the sync callback always reads the latest state
  // without causing effect re-runs.
  const syncInProgressRef = useRef(false)
  const pendingCountRef = useRef(0)

  // ── Refresh pending count from IndexedDB ──────────────────

  const refreshPendingCount = useCallback(async () => {
    try {
      const items = await getPendingSync()
      pendingCountRef.current = items.length
      setPendingCount(items.length)
    } catch {
      // Silently ignore — DB may not be initialised yet
    }
  }, [])

  // ── Run sync and update UI state ──────────────────────────

  const runSync = useCallback(async () => {
    if (syncInProgressRef.current) return

    syncInProgressRef.current = true
    setSyncInProgress(true)

    try {
      const result = await attemptSync()
      setLastSyncTime(new Date().toISOString())
      await refreshPendingCount()
      return result
    } finally {
      syncInProgressRef.current = false
      setSyncInProgress(false)
    }
  }, [refreshPendingCount])

  // ── Manual "Sync Now" ─────────────────────────────────────

  const syncNow = useCallback(async () => {
    return runSync()
  }, [runSync])

  // ── Clear all synced records from the queue ───────────────

  const clearQueue = useCallback(async () => {
    // Import lazily to avoid circular deps
    const { clearSynced } = await import('../lib/offlineStore.js')
    const cleared = await clearSynced()
    await refreshPendingCount()
    return cleared
  }, [refreshPendingCount])

  // ── Initialisation ────────────────────────────────────────

  useEffect(() => {
    let mounted = true

    async function initialise() {
      // Ensure DB is ready
      await initDB()

      // Check actual network status (not just navigator.onLine)
      const status = await checkNetworkStatus()
      if (mounted) {
        setOnlineStatus(status)
        setIsOnline(status.online)
      }

      // Count pending items
      await refreshPendingCount()

      // If we're online, try to push anything already queued
      if (status.online) {
        await runSync()
      }

      // Start periodic sync + event listeners
      startAutoSync()
    }

    initialise()

    // Listen for status changes (online → offline → online)
    const unsubStatus = onOnlineStatusChange((status) => {
      if (mounted) setIsOnline(status.online)
    })

    // Listen for sync results (e.g. from auto-sync or manual trigger)
    const unsubSync = onSyncResult((result) => {
      if (mounted) {
        setLastSyncTime(new Date().toISOString())
        refreshPendingCount()
      }
    })

    return () => {
      mounted = false
      unsubStatus()
      unsubSync()
      stopAutoSync()
    }
    // We intentionally run once on mount; the refs inside handle updates
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return {
    isOnline,
    pendingCount,
    lastSyncTime,
    syncInProgress,
    saveOffline,
    syncNow,
    clearQueue,
  }
}

// ═══════════════════════════════════════════════════════════
//  UI Components
// ═══════════════════════════════════════════════════════════

// ── OfflineBanner ──────────────────────────────────────────

/**
 * Banner displayed at the top of the screen when offline.
 *
 * Usage: place inside your layout's top-level div.
 */
export function OfflineBanner({ pendingCount }) {
  return (
    <div
      className="w-full bg-yellow-50 border-b border-yellow-200 px-4 py-2.5 flex items-center justify-between"
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-2 text-sm text-yellow-800">
        <svg
          className="w-4 h-4 flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18.364 5.636a9 9 0 010 12.728M5.636 18.364a9 9 0 010-12.728M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
        <span className="font-medium">
          You&apos;re offline — changes will sync when connected
        </span>
      </div>

      {pendingCount > 0 && (
        <span className="text-xs font-medium text-yellow-700 bg-yellow-100 rounded-full px-2.5 py-0.5">
          {pendingCount} pending
        </span>
      )}
    </div>
  )
}

// ── SyncStatus ─────────────────────────────────────────────

/**
 * Compact sync-status indicator for the app header.
 *
 * Props:
 *  - isOnline      boolean
 *  - syncInProgress boolean
 *  - pendingCount  number
 */
export function SyncStatus({ isOnline, syncInProgress, pendingCount }) {
  if (syncInProgress) {
    return (
      <div className="flex items-center gap-1.5 text-sm text-amber-600">
        <span
          className="inline-block w-2 h-2 rounded-full bg-amber-400 animate-pulse"
          aria-hidden="true"
        />
        <span>Syncing...</span>
      </div>
    )
  }

  if (!isOnline) {
    return (
      <div className="flex items-center gap-1.5 text-sm text-red-500">
        <span
          className="inline-block w-2 h-2 rounded-full bg-red-500"
          aria-hidden="true"
        />
        <span>Offline{pendingCount > 0 ? ` (${pendingCount} pending)` : ''}</span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-1.5 text-sm text-emerald-600">
      <span
        className="inline-block w-2 h-2 rounded-full bg-emerald-500"
        aria-hidden="true"
      />
      <span>Online</span>
    </div>
  )
}

// ── OfflineIndicator ───────────────────────────────────────

/**
 * Small pill-shaped badge that appears in a corner when offline.
 *
 * Props:
 *  - isOnline    boolean
 */
export function OfflineIndicator({ isOnline }) {
  if (isOnline) return null

  return (
    <div
      className="fixed top-3 right-3 z-50 flex items-center gap-1.5 bg-red-50 border border-red-200 text-red-700 text-xs font-medium px-3 py-1.5 rounded-full shadow-sm"
      role="status"
      aria-live="polite"
    >
      <span
        className="inline-block w-1.5 h-1.5 rounded-full bg-red-500"
        aria-hidden="true"
      />
      Offline
    </div>
  )
}
