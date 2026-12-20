import { useState, useRef, useEffect } from 'react'

export default function LanguageSwitcher({ currentLang, onChange, compact = false }) {
  const [open, setOpen] = useState(false)
  const langOrder = ['en', 'hi', 'kn', 'ta', 'te']
  const names = { en: 'English', hi: 'हिंदी', kn: 'ಕನ್ನಡ', ta: 'தமிழ்', te: 'తెలుగు' }
  const flags = { en: '🇬🇧', hi: '🇮🇳', kn: '🇮🇳', ta: '🇮🇳', te: '🇮🇳' }

  if (compact) {
    return (
      <div className="relative">
        <button onClick={() => setOpen(!open)} className="flex items-center gap-1.5 text-xs text-muted hover:text-ink px-2 py-1 rounded-lg hover:bg-cream transition-colors">
          <span>{flags[currentLang]}</span>
          <span>{names[currentLang]}</span>
          <span className="text-xs">▼</span>
        </button>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <div className="absolute right-0 top-8 bg-white rounded-xl shadow-lg border border-gray-100 py-1 z-50 w-36">
              {langOrder.map(l => (
                <button key={l} onClick={() => { onChange(l); setOpen(false) }}
                  className={`w-full text-left px-3 py-2 text-sm flex items-center gap-2 ${l === currentLang ? 'bg-terracotta/10 text-terracotta font-medium' : 'text-ink hover:bg-cream'}`}>
                  <span>{flags[l]}</span>
                  <span>{names[l]}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    )
  }

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm">
      <h3 className="text-sm font-semibold text-ink mb-3">Language / भाषा / ಭಾಷೆ / மொழి / భాష</h3>
      <div className="grid grid-cols-2 gap-2">
        {langOrder.map(l => (
          <button key={l} onClick={() => onChange(l)}
            className={`p-3 rounded-xl border-2 text-left transition-all ${l === currentLang ? 'border-terracotta bg-terracotta/5' : 'border-gray-100 hover:border-gray-200'}`}>
            <span className="text-lg block mb-1">{flags[l]}</span>
            <span className={`text-sm font-medium ${l === currentLang ? 'text-terracotta' : 'text-ink'}`}>{names[l]}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
