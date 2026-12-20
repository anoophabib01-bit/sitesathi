import { useState, useRef, useEffect, useCallback } from 'react'

const SPEECH_LANG = {
  en: 'en-IN', hi: 'hi-IN', ta: 'ta-IN', te: 'te-IN',
  kn: 'kn-IN', bn: 'bn-IN', ml: 'ml-IN', or: 'or-IN',
}

const LANGUAGES = [
  { code: 'en', name: 'English', nativeName: 'English', flag: '🇬🇧' },
  { code: 'hi', name: 'Hindi', nativeName: 'हिंदी', flag: '🇮🇳' },
  { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
  { code: 'te', name: 'Telugu', nativeName: 'తెలుగు', flag: '🇮🇳' },
  { code: 'kn', name: 'Kannada', nativeName: 'ಕನ್ನಡ', flag: '🇮🇳' },
  { code: 'bn', name: 'Bengali', nativeName: 'বাংলা', flag: '🇮🇳' },
  { code: 'ml', name: 'Malayalam', nativeName: 'മലയാളം', flag: '🇮🇳' },
  { code: 'or', name: 'Odia', nativeName: 'ଓଡ଼ିଆ', flag: '🇮🇳' },
]

const ITEM_KEYWORDS = {
  'OPC 53 Cement': ['cement', 'simant', 'siment', 'simemnt', 'semen', 'sit'],
  'TMT Fe500 Steel': ['steel', 'stiil', 'stil'],
  'Red Bricks': ['bricks', 'brik', 'brics', 'brick', 'briks'],
  'Sand': ['sand', 'sond', 'snd'],
  'Aggregate': ['aggregate', 'agrget', '20mm', '40mm', 'stone'],
  Waterproofing: ['waterproofing', 'wp', 'water proof', 'leak', 'leakage'],
}

const CATEGORY_KEYWORDS = {
  Labour: ['mason', 'meson', 'majdur', 'helper', 'carpenter', 'electrician', 'plumber', 'bar bender', 'painter', 'majdur'],
  Attendance: ['present', 'absent', 'half day', 'attendance', 'report'],
  Progress: ['percent', 'done', 'complete', 'progress', 'brickwork', 'plumbing', 'electrical', 'painting'],
  'Material Request': ['need', 'required', 'request', 'urgent', 'tomorrow'],
  Materials: ['cement', 'steel', 'bricks', 'sand', 'aggregate', 'waterproofing'],
}

const UNITS = ['bag', 'bags', 'kg', 'kilo', 'tonne', 'tons', 'cft', 'cum', 'sqm', 'sq ft', 'sqft',
  'metre', 'meters', 'm', 'days', 'day', 'workers', 'loads', 'pieces', 'pcs', 'units', 'nos', 'bricks']

const DEFAULT_RATES = {
  'OPC 53 Cement': 430,
  'TMT Fe500 Steel': 62,
  'Red Bricks': 8,
  'Sand': 55,
  'Aggregate': 70,
  Waterproofing: 120,
}

export default function VoiceInput({ onSave, lang = 'en', disabled = false }) {
  const [listening, setListening] = useState(false)
  const [transcript, setTranscript] = useState('')
  const [interim, setInterim] = useState('')
  const [selectedLang, setSelectedLang] = useState(lang)
  const [parsedResult, setParsedResult] = useState(null)
  const [recentEntries, setRecentEntries] = useState([])
  const [mode, setMode] = useState('voice')

  const recognitionRef = useRef(null)
  const waveformRef = useRef(null)

  useEffect(() => {
    setSelectedLang(lang)
  }, [lang])

  useEffect(() => {
    return () => recognitionRef.current?.stop()
  }, [])

  const addRecentEntry = useCallback((entry) => {
    setRecentEntries((prev) => {
      const updated = [{ ...entry, id: Date.now(), time: new Date() }, ...prev]
      return updated.slice(0, 10)
    })
  }, [])

  const removeRecentEntry = useCallback((id) => {
    setRecentEntries((prev) => prev.filter((e) => e.id !== id))
  }, [])

  const parseSpeechText = useCallback((text) => {
    const lower = text.toLowerCase()
    const result = {
      category: 'Materials',
      item: '',
      qty: null,
      unit: '',
      rate: null,
      amount: null,
      percent: null,
      neededBy: null,
    }

    // Detect category
    for (const [cat, words] of Object.entries(CATEGORY_KEYWORDS)) {
      if (words.some((w) => lower.includes(w))) {
        result.category = cat
        break
      }
    }

    // Detect item
    for (const [item, words] of Object.entries(ITEM_KEYWORDS)) {
      if (words.some((w) => lower.includes(w))) {
        result.item = item
        break
      }
    }

    // Fallback item from category
    if (!result.item) {
      const fallbacks = {
        Labour: ['mason', 'meson', 'majdur', 'helper', 'carpenter', 'electrician', 'plumber', 'painter', 'bar bender'],
        Materials: ['cement', 'steel', 'brick', 'sand', 'aggregate', 'waterproofing'],
        Attendance: ['worker', 'labour'],
        Progress: ['work'],
        'Material Request': ['material'],
      }
      for (const w of fallbacks[result.category] || []) {
        if (lower.includes(w)) {
          result.item = w.charAt(0).toUpperCase() + w.slice(1)
          break
        }
      }
      if (!result.item) {
        result.item = result.category === 'Labour' ? 'Worker'
          : result.category === 'Materials' ? 'Material'
          : result.category
      }
    }

    // Extract numbers
    const numbers = text.match(/\b(\d+(?:\.\d+)?)\b/g)
    if (numbers && numbers.length > 0) {
      result.qty = parseInt(numbers[0], 10)
      if (numbers.length >= 2) {
        const second = parseFloat(numbers[1])
        if (/\b(percent|%|done|complete)\b/.test(lower)) {
          result.percent = second
        } else if (/\b(at|per|@|₹|rupees|rs)\b/.test(lower)) {
          result.rate = second
        } else {
          result.rate = second
        }
      }
    }

    // Detect rate patterns
    const rateMatch = text.match(/(?:at|per|@|₹|rupees|rs\.?)\s*(?:the\s+)?(?:rate\s+of\s+)?(\d+(?:\.\d+)?)/i)
    if (rateMatch) result.rate = parseInt(rateMatch[1], 10)

    // Detect unit
    const unitMap = {
      'bag|bags': 'bag',
      'kg|kilo|kilograms': 'kg',
      'tonne|tons': 'tonne',
      'cft': 'cft',
      'cum|cubic': 'cum',
      'sqm|sq\\s*ft|sqft|square': 'sqm',
      'metre|meters|m\\b': 'm',
      'days|day': 'days',
      'workers': 'workers',
      'loads': 'loads',
      'pieces|pcs|nos': 'nos',
    }
    for (const [pattern, unit] of Object.entries(unitMap)) {
      if (new RegExp(pattern, 'i').test(lower)) {
        result.unit = unit
        break
      }
    }
    if (!result.unit) {
      result.unit = result.category === 'Labour' ? 'days'
        : result.category === 'Attendance' ? 'workers'
        : 'bag'
    }

    // Default rate
    if (!result.rate && DEFAULT_RATES[result.item]) result.rate = DEFAULT_RATES[result.item]

    // Calculate amount
    if (result.qty && result.rate) result.amount = result.qty * result.rate

    // Detect urgency
    if (/\btomorrow\b/.test(lower)) result.neededBy = 'Tomorrow'
    if (/\btoday\b/.test(lower)) result.neededBy = 'Today'

    // Progress percent
    if (/\b\d+\s*percent\b|\b\d+%\b/.test(lower)) {
      const pctMatch = lower.match(/(\d+)\s*(?:percent|%)/)
      if (pctMatch) result.percent = parseInt(pctMatch[1], 10)
    }

    return result
  }, [])

  const toggleVoice = useCallback(() => {
    if (disabled) return
    if (listening) {
      recognitionRef.current?.stop()
      setListening(false)
      return
    }

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition
    if (!SpeechRecognition) {
      alert('Voice input not supported. Please use Chrome browser.')
      return
    }

    const recognition = new SpeechRecognition()
    recognition.continuous = false
    recognition.interimResults = true
    recognition.lang = SPEECH_LANG[selectedLang] || 'en-IN'

    recognition.onresult = (event) => {
      let finalTranscript = ''
      let interimTranscript = ''
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const t = event.results[i][0].transcript
        if (event.results[i].isFinal) {
          finalTranscript += t
        } else {
          interimTranscript += t
        }
      }
      setTranscript(finalTranscript)
      setInterim(interimTranscript)
    }

    recognition.onspeechend = () => {
      recognition.stop()
    }

    recognition.onend = () => {
      setListening(false)
      const text = transcript
      if (text && text.trim()) {
        const parsed = parseSpeechText(text)
        if (parsed) {
          setParsedResult(parsed)
          setMode('confirm')
        }
      }
    }

    recognition.onerror = (event) => {
      if (event.error !== 'no-speech') {
        console.error('Speech error:', event.error)
      }
      setListening(false)
    }

    recognition.start()
    recognitionRef.current = recognition
    setListening(true)
    setTranscript('')
    setInterim('')
    setParsedResult(null)
    setMode('voice')
  }, [disabled, listening, selectedLang, transcript, parseSpeechText])

  const handleSave = useCallback(() => {
    if (!parsedResult) return
    const entry = { ...parsedResult, timestamp: new Date().toISOString() }
    addRecentEntry(entry)
    onSave?.(entry)
    setParsedResult(null)
    setTranscript('')
    setInterim('')
    setMode('voice')
  }, [parsedResult, addRecentEntry, onSave])

  const resetListening = useCallback(() => {
    setParsedResult(null)
    setTranscript('')
    setInterim('')
    setMode('voice')
  }, [])

  const formatAmount = useCallback((amount) => {
    if (!amount) return '—'
    return `₹${amount.toLocaleString('en-IN')}`
  }, [])

  const formatTime = useCallback((date) => {
    return new Date(date).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })
  }, [])

  const getCategoryColor = useCallback((cat) => {
    const colors = {
      Materials: 'bg-amber-100 text-amber-800',
      Labour: 'bg-blue-100 text-blue-800',
      Attendance: 'bg-green-100 text-green-800',
      Progress: 'bg-purple-100 text-purple-800',
      'Material Request': 'bg-red-100 text-red-800',
    }
    return colors[cat] || 'bg-gray-100 text-gray-800'
  }, [])

  return (
    <div className="relative w-full">
      {/* Language Picker */}
      <div className="flex items-center gap-2 mb-4 overflow-x-auto pb-2 -mx-1 px-1">
        {LANGUAGES.map((l) => (
          <button
            key={l.code}
            onClick={() => {
              setSelectedLang(l.code)
            }}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all whitespace-nowrap ${
              selectedLang === l.code
                ? 'bg-terracotta text-white shadow-md'
                : 'bg-cream-dark text-ink hover:bg-terracotta/10'
            }`}
          >
            {l.flag} {l.nativeName}
          </button>
        ))}
      </div>

      {/* Voice Mode */}
      {mode === 'voice' && (
        <div className="bg-paper rounded-2xl shadow-sm border border-gray-100 p-6">
          <div className="flex flex-col items-center gap-4">
            <button
              onClick={toggleVoice}
              disabled={disabled}
              className={`relative w-20 h-20 rounded-full flex items-center justify-center text-3xl transition-all duration-300 flex-shrink-0 ${
                listening
                  ? 'bg-whatsapp text-white animate-pulse scale-110 shadow-lg shadow-whatsapp/30'
                  : 'bg-whatsapp text-white hover:bg-whatsapp-dark hover:scale-105 shadow-md'
              } disabled:opacity-50 disabled:cursor-not-allowed`}
              aria-label={listening ? 'Stop listening' : 'Start voice input'}
            >
              🎤
              {listening && (
                <span className="absolute inset-0 rounded-full border-4 border-whatsapp/30 animate-ping" />
              )}
            </button>

            {listening && (
              <div className="flex items-center gap-1 h-8" ref={waveformRef}>
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="w-1 bg-whatsapp rounded-full animate-pulse"
                    style={{
                      height: `${10 + Math.random() * 22}px`,
                      animationDelay: `${i * 0.08}s`,
                      animationDuration: `${0.3 + Math.random() * 0.5}s`,
                    }}
                  />
                ))}
              </div>
            )}

            <p className={`text-sm font-medium ${listening ? 'text-whatsapp' : 'text-muted'}`}>
              {listening ? 'Listening...' : 'Tap the mic to speak'}
            </p>

            {(transcript || interim) && (
              <div className="w-full bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
                <p className="text-xs text-muted mb-1">Transcription:</p>
                <p className="text-sm text-ink">
                  "{transcript}"
                  {interim && <span className="text-muted/60 italic"> {interim}</span>}
                </p>
              </div>
            )}

            <div className="text-xs text-muted text-center space-y-1">
              <p>Try saying:</p>
              <p className="italic">"50 bags cement at 430"</p>
              <p className="italic">"3 masons for 4 days"</p>
              <p className="italic">"brickwork 80 percent done"</p>
            </div>

            <button
              onClick={() => setMode('manual')}
              className="text-xs text-muted hover:text-ink px-4 py-2 rounded-lg hover:bg-cream-dark transition-colors"
            >
              Type instead
            </button>
          </div>
        </div>
      )}

      {/* Confirm Mode */}
      {mode === 'confirm' && parsedResult && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-ink">Confirm Entry</h3>
            <button
              onClick={resetListening}
              className="text-xs text-muted hover:text-ink px-3 py-1 rounded-lg hover:bg-cream-dark transition-colors"
            >
              Cancel
            </button>
          </div>

          <div className={`rounded-xl p-4 ${getCategoryColor(parsedResult.category)}`}>
            <div className="flex items-start justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider opacity-75">
                {parsedResult.category}
              </span>
              {parsedResult.amount && (
                <span className="text-lg font-bold">{formatAmount(parsedResult.amount)}</span>
              )}
            </div>
            <div className="space-y-2 text-sm">
              {parsedResult.item && (
                <div className="flex justify-between">
                  <span className="opacity-75">Item:</span>
                  <span className="font-medium">{parsedResult.item}</span>
                </div>
              )}
              {parsedResult.qty && (
                <div className="flex justify-between">
                  <span className="opacity-75">Quantity:</span>
                  <span className="font-medium">{parsedResult.qty} {parsedResult.unit}</span>
                </div>
              )}
              {parsedResult.rate && (
                <div className="flex justify-between">
                  <span className="opacity-75">Rate:</span>
                  <span className="font-medium">₹{parsedResult.rate}/{parsedResult.unit}</span>
                </div>
              )}
              {parsedResult.percent !== null && (
                <div className="flex justify-between">
                  <span className="opacity-75">Progress:</span>
                  <span className="font-medium">{parsedResult.percent}%</span>
                </div>
              )}
              {parsedResult.neededBy && (
                <div className="flex justify-between">
                  <span className="opacity-75">Needed By:</span>
                  <span className="font-medium">{parsedResult.neededBy}</span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Category</label>
              <select
                value={parsedResult.category}
                onChange={(e) => setParsedResult({ ...parsedResult, category: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-ink bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/20"
              >
                {Object.keys(CATEGORY_KEYWORDS).map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-muted mb-1">Item</label>
              <input
                type="text"
                value={parsedResult.item}
                onChange={(e) => setParsedResult({ ...parsedResult, item: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-ink bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/20"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Quantity</label>
                <input
                  type="number"
                  value={parsedResult.qty || ''}
                  onChange={(e) => {
                    const qty = parseInt(e.target.value) || 0
                    const rate = parsedResult.rate || 0
                    setParsedResult({ ...parsedResult, qty, amount: qty * rate })
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-ink bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Unit</label>
                <select
                  value={parsedResult.unit}
                  onChange={(e) => setParsedResult({ ...parsedResult, unit: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-ink bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                >
                  {UNITS.map((u) => (
                    <option key={u} value={u}>{u}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Rate (₹)</label>
                <input
                  type="number"
                  value={parsedResult.rate || ''}
                  onChange={(e) => {
                    const rate = parseFloat(e.target.value) || 0
                    const qty = parsedResult.qty || 0
                    setParsedResult({ ...parsedResult, rate, amount: qty * rate })
                  }}
                  className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-ink bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/20"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-muted mb-1">Amount (₹)</label>
                <div className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm text-ink bg-cream font-medium">
                  {formatAmount(parsedResult.amount)}
                </div>
              </div>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={handleSave}
              className="flex-1 bg-whatsapp text-white py-3 rounded-xl font-medium hover:bg-whatsapp-dark transition-colors shadow-sm"
            >
              Save Entry
            </button>
            <button
              onClick={resetListening}
              className="px-4 py-3 bg-cream-dark text-ink rounded-xl font-medium hover:bg-cream transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      )}

      {/* Manual Input Mode */}
      {mode === 'manual' && (
        <ManualInputForm
          onSave={(data) => {
            const entry = { ...data, timestamp: new Date().toISOString() }
            addRecentEntry(entry)
            onSave?.(entry)
            setMode('voice')
          }}
          onBack={() => setMode('voice')}
          onParse={(text) => {
            const parsed = parseSpeechText(text)
            if (parsed) {
              setParsedResult(parsed)
              setMode('confirm')
            }
          }}
        />
      )}

      {/* Recent Entries */}
      {mode === 'voice' && recentEntries.length > 0 && (
        <div className="mt-6">
          <h4 className="text-sm font-semibold text-ink mb-3">Recent Entries</h4>
          <div className="space-y-2">
            {recentEntries.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between bg-white rounded-lg p-3 border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span className={`flex-shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${getCategoryColor(entry.category)}`}>
                    {entry.category}
                  </span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-ink truncate">
                      {entry.item}{entry.qty ? ` — ${entry.qty} ${entry.unit}` : ''}
                    </p>
                    <p className="text-xs text-muted">
                      {entry.amount ? formatAmount(entry.amount) : entry.percent ? `${entry.percent}%` : '—'}
                      <span className="mx-1.5">•</span>
                      {formatTime(entry.time)}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => removeRecentEntry(entry.id)}
                  className="flex-shrink-0 p-1.5 text-muted hover:text-red-500 rounded-lg hover:bg-red-50 transition-colors"
                  aria-label="Delete entry"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

// --- Manual Input Form ---
function ManualInputForm({ onSave, onBack, onParse }) {
  const [form, setForm] = useState({
    category: 'Materials',
    item: '',
    qty: '',
    unit: 'bag',
    rate: '',
    amount: null,
    percent: null,
    neededBy: '',
  })

  const updateForm = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value }
      if (field === 'qty' || field === 'rate') {
        const qty = parseFloat(prev.qty) || 0
        const rate = parseFloat(prev.rate) || 0
        next.amount = qty * rate || null
      }
      return next
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.item || !form.qty) return
    onSave({
      ...form,
      qty: parseFloat(form.qty),
      rate: form.rate ? parseFloat(form.rate) : null,
    })
    setForm({
      category: 'Materials', item: '', qty: '', unit: 'bag',
      rate: '', amount: null, percent: null, neededBy: '',
    })
  }

  const categories = ['Materials', 'Labour', 'Attendance', 'Progress', 'Material Request']
  const units = ['bag', 'kg', 'tonne', 'cft', 'cum', 'sqm', 'm', 'days', 'workers', 'loads', 'nos', 'pcs']

  return (
    <form onSubmit={handleSubmit} className="bg-paper rounded-2xl shadow-sm border border-gray-100 p-6 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-ink">Manual Entry</h3>
        <button
          type="button"
          onClick={onBack}
          className="text-xs text-muted hover:text-ink px-3 py-1 rounded-lg hover:bg-cream-dark transition-colors"
        >
          Back to voice
        </button>
      </div>

      <div>
        <label className="block text-xs font-medium text-muted mb-1">Category</label>
        <select
          value={form.category}
          onChange={(e) => updateForm('category', e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-ink bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/20"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-xs font-medium text-muted mb-1">Item</label>
        <input
          type="text"
          value={form.item}
          onChange={(e) => updateForm('item', e.target.value)}
          placeholder="e.g. OPC 53 Cement, Mason"
          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-ink bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/20"
          required
        />
      </div>

      <div>
        <label className="block text-xs font-medium text-muted mb-1">Quick paste from voice transcript</label>
        <input
          type="text"
          placeholder='e.g. "50 cement at 430"'
          onBlur={(e) => {
            const text = e.target.value.trim()
            if (text) onParse(text)
          }}
          className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-ink bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/20"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-muted mb-1">Quantity</label>
          <input
            type="number"
            value={form.qty}
            onChange={(e) => updateForm('qty', e.target.value)}
            placeholder="0"
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-ink bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/20"
            required
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-muted mb-1">Unit</label>
          <select
            value={form.unit}
            onChange={(e) => updateForm('unit', e.target.value)}
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-ink bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/20"
          >
            {units.map((u) => (
              <option key={u} value={u}>{u}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-medium text-muted mb-1">Rate (₹ per {form.unit})</label>
          <input
            type="number"
            value={form.rate}
            onChange={(e) => updateForm('rate', e.target.value)}
            placeholder="0"
            className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-ink bg-white focus:outline-none focus:ring-2 focus:ring-terracotta/20"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-muted mb-1">Amount (₹)</label>
          <div className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm text-ink bg-cream font-medium flex items-center">
            {form.amount ? `₹${form.amount.toLocaleString('en-IN')}` : 'Auto-calculated'}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={!form.item || !form.qty}
        className="w-full bg-whatsapp text-white py-3 rounded-xl font-medium hover:bg-whatsapp-dark transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Save Entry
      </button>
    </form>
  )
}
