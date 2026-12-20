import { useState } from 'react'

const PHOTOS = [
  // Deliveries
  { id: 1, type: 'Delivery', date: '2026-12-18', thumbnail: '🚚', description: 'Cement delivery — 200 bags OPC 53 unloaded at site gate', color: 'bg-blue-50 border-blue-200' },
  { id: 2, type: 'Delivery', date: '2026-12-17', thumbnail: '🚛', description: 'TMT Steel rods — 16mm & 20mm, 50 rods total', color: 'bg-blue-50 border-blue-200' },
  { id: 3, type: 'Delivery', date: '2026-12-15', thumbnail: '🚚', description: 'Bulk sand & aggregate — 120 cft river sand delivered', color: 'bg-blue-50 border-blue-200' },
  { id: 4, type: 'Delivery', date: '2026-12-12', thumbnail: '🚛', description: 'AAC blocks delivery — 300 blocks for 5th floor partition', color: 'bg-blue-50 border-blue-200' },

  // Reports
  { id: 5, type: 'Report', date: '2026-12-18', thumbnail: '📋', description: 'Daily progress report — 5th floor slab shuttering complete', color: 'bg-green-50 border-green-200' },
  { id: 6, type: 'Report', date: '2026-12-17', thumbnail: '📸', description: 'Column reinforcement check — 4th floor, all bars in position', color: 'bg-green-50 border-green-200' },
  { id: 7, type: 'Report', date: '2026-12-16', thumbnail: '📋', description: 'Daily report — slab pouring on 4th floor completed', color: 'bg-green-50 border-green-200' },
  { id: 8, type: 'Report', date: '2026-12-15', thumbnail: '📸', description: 'Electrical conduit laying — 3rd floor, progress 80%', color: 'bg-green-50 border-green-200' },
  { id: 9, type: 'Report', date: '2026-12-14', thumbnail: '📋', description: 'Plumbing rough-in complete for bathrooms 3F and 4F', color: 'bg-green-50 border-green-200' },

  // Progress
  { id: 10, type: 'Progress', date: '2026-12-18', thumbnail: '🏗️', description: '5th floor slab — 60% shuttering work done', color: 'bg-purple-50 border-purple-200' },
  { id: 11, type: 'Progress', date: '2026-12-16', thumbnail: '🏢', description: '4th floor slab poured — curing started', color: 'bg-purple-50 border-purple-200' },
  { id: 12, type: 'Progress', date: '2026-12-13', thumbnail: '🏗️', description: '3rd floor brick work — 70% complete', color: 'bg-purple-50 border-purple-200' },
  { id: 13, type: 'Progress', date: '2026-12-10', thumbnail: '🏗️', description: '2nd floor slab fully cured — ready for brickwork', color: 'bg-purple-50 border-purple-200' },

  // Shortages
  { id: 14, type: 'Shortage', date: '2026-12-17', thumbnail: '⚠️', description: 'TMT 12mm shortage — 8 rods needed, only 3 in stock', color: 'bg-red-50 border-red-200' },
  { id: 15, type: 'Shortage', date: '2026-12-15', thumbnail: '⚠️', description: 'Cement shortage flagged — 15 bags below threshold for next pour', color: 'bg-red-50 border-red-200' },
]

const FILTERS = ['All', 'Deliveries', 'Reports', 'Progress']

function getFilterKey(type) {
  if (type === 'All') return null
  if (type === 'Deliveries') return 'Delivery'
  if (type === 'Reports') return 'Report'
  if (type === 'Progress') return 'Progress'
  return null
}

const TYPE_BADGE = {
  Delivery: { label: 'Delivery', emoji: '🚚', bg: 'bg-blue-100', text: 'text-blue-700' },
  Report: { label: 'Report', emoji: '📋', bg: 'bg-green-100', text: 'text-green-700' },
  Progress: { label: 'Progress', emoji: '🏗️', bg: 'bg-purple-100', text: 'text-purple-700' },
  Shortage: { label: 'Shortage', emoji: '⚠️', bg: 'bg-red-100', text: 'text-red-700' },
}

export default function PhotoGallery({ onUpload }) {
  const [activeFilter, setActiveFilter] = useState('All')
  const [lightboxPhoto, setLightboxPhoto] = useState(null)

  const filteredPhotos = activeFilter === 'All'
    ? PHOTOS
    : PHOTOS.filter(p => p.type === getFilterKey(activeFilter))

  const counts = {
    All: PHOTOS.length,
    Deliveries: PHOTOS.filter(p => p.type === 'Delivery').length,
    Reports: PHOTOS.filter(p => p.type === 'Report').length,
    Progress: PHOTOS.filter(p => p.type === 'Progress').length,
  }

  return (
    <div className="min-h-screen bg-cream pb-8">
      {/* Header */}
      <div className="bg-paper px-5 pt-6 pb-4 rounded-b-[2rem]">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-ink">📷 Site Photos</h1>
            <p className="text-xs text-muted mt-0.5">{PHOTOS.length} photos · Lakeview Heights</p>
          </div>
          <button
            onClick={onUpload}
            className="text-white text-xs font-medium px-4 py-2 rounded-xl flex items-center gap-1.5 active:scale-95 transition-transform"
            style={{ backgroundColor: '#C85A3E' }}
          >
            <span>📤</span>
            <span>Upload</span>
          </button>
        </div>

        {/* Filter tabs */}
        <div className="mt-4 flex gap-2">
          {FILTERS.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`flex-1 py-2 rounded-xl text-xs font-medium transition-colors ${
                activeFilter === filter ? 'text-white shadow-sm' : 'bg-white text-ink'
              }`}
              style={activeFilter === filter ? { backgroundColor: '#C85A3E' } : {}}
            >
              {filter}
              {counts[filter] > 0 && (
                <span className={`ml-1 text-[10px] ${
                  activeFilter === filter ? 'text-white/70' : 'text-muted'
                }`}>
                  ({counts[filter]})
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 mt-4">
        {/* Photo grid */}
        <div className="grid grid-cols-2 gap-3">
          {filteredPhotos.map(photo => {
            const badge = TYPE_BADGE[photo.type] || TYPE_BADGE.Delivery
            return (
              <div
                key={photo.id}
                onClick={() => setLightboxPhoto(photo)}
                className={`bg-white rounded-2xl overflow-hidden shadow-sm active:scale-[0.97] transition-transform cursor-pointer border ${photo.color}`}
              >
                {/* Thumbnail area */}
                <div className="aspect-[4/3] flex items-center justify-center bg-cream/50 relative">
                  <span className="text-5xl">{photo.thumbnail}</span>
                  {/* Type badge */}
                  <span className={`absolute top-2 left-2 text-[10px] font-medium px-2 py-0.5 rounded-full ${badge.bg} ${badge.text}`}>
                    {badge.emoji} {badge.label}
                  </span>
                </div>

                {/* Info */}
                <div className="p-3">
                  <p className="text-xs text-muted mb-1">{photo.date}</p>
                  <p className="text-xs text-ink leading-relaxed line-clamp-2">{photo.description}</p>
                </div>
              </div>
            )
          })}
        </div>

        {filteredPhotos.length === 0 && (
          <div className="text-center py-12">
            <span className="text-4xl">📭</span>
            <p className="text-sm text-muted mt-2">No photos in this category</p>
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxPhoto && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60" onClick={() => setLightboxPhoto(null)} />
          <div className="relative bg-paper rounded-2xl w-full max-w-sm overflow-hidden shadow-2xl">
            {/* Image area */}
            <div className="aspect-[4/3] bg-cream flex items-center justify-center">
              <span className="text-8xl">{lightboxPhoto.thumbnail}</span>
            </div>

            {/* Info */}
            <div className="p-5">
              <div className="flex items-center justify-between mb-3">
                {(() => {
                  const badge = TYPE_BADGE[lightboxPhoto.type] || TYPE_BADGE.Delivery
                  return (
                    <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${badge.bg} ${badge.text}`}>
                      {badge.emoji} {badge.label}
                    </span>
                  )
                })()}
                <span className="text-xs text-muted">{lightboxPhoto.date}</span>
              </div>
              <p className="text-sm text-ink leading-relaxed">{lightboxPhoto.description}</p>

              {/* Actions */}
              <div className="flex gap-2 mt-4">
                <button className="flex-1 py-2.5 rounded-xl bg-cream text-ink text-xs font-medium flex items-center justify-center gap-1.5">
                  💬 Comment
                </button>
                <button className="flex-1 py-2.5 rounded-xl text-white text-xs font-medium flex items-center justify-center gap-1.5"
                  style={{ backgroundColor: '#C85A3E' }}>
                  📤 Share
                </button>
              </div>
            </div>

            {/* Close */}
            <button
              onClick={() => setLightboxPhoto(null)}
              className="absolute top-3 right-3 w-8 h-8 bg-black/30 hover:bg-black/50 rounded-full flex items-center justify-center text-white text-sm transition-colors"
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
