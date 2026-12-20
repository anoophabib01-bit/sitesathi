import { useState, useEffect, useCallback } from 'react'

const LANG_STORAGE_KEY = 'sitesathi-lang'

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

const LANG_IMPORTS = {
  en: () => import('../locales/en.json').then(m => m.default || m),
  hi: () => import('../locales/hi.json').then(m => m.default || m),
  ta: () => import('../locales/ta.json').then(m => m.default || m),
  te: () => import('../locales/te.json').then(m => m.default || m),
  kn: () => import('../locales/kn.json').then(m => m.default || m),
  bn: () => import('../locales/bn.json').then(m => m.default || m),
  ml: () => import('../locales/ml.json').then(m => m.default || m),
  or: () => import('../locales/or.json').then(m => m.default || m),
}

export function useTranslations() {
  const [lang, setLang] = useState(() => localStorage.getItem(LANG_STORAGE_KEY) || 'en')
  const [strings, setStrings] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)

    const loadLang = async () => {
      try {
        const mod = await LANG_IMPORTS[lang]?.()
        if (!cancelled) {
          if (mod && typeof mod === 'object') {
            setStrings(mod)
          }
          setLoading(false)
          localStorage.setItem(LANG_STORAGE_KEY, lang)
        }
      } catch {
        if (lang !== 'en') {
          try {
            const enMod = await LANG_IMPORTS.en?.()
            if (!cancelled) {
              if (enMod && typeof enMod === 'object') setStrings(enMod)
              setLoading(false)
              localStorage.setItem(LANG_STORAGE_KEY, 'en')
            }
          } catch {
            if (!cancelled) {
              setStrings({})
              setLoading(false)
            }
          }
        } else {
          if (!cancelled) {
            setStrings({})
            setLoading(false)
          }
        }
      }
    }

    loadLang()
    return () => { cancelled = true }
  }, [lang])

  const t = useCallback(
    (key, fallback = '') => {
      if (loading) return fallback || key
      return strings[key] || fallback || key
    },
    [strings, loading]
  )

  const changeLanguage = useCallback((newLang) => {
    if (LANGUAGES.some((l) => l.code === newLang)) {
      setLang(newLang)
    }
  }, [])

  const translate = t
  const isRTL = useCallback(() => {
    return ['ar', 'he', 'fa', 'ur'].includes(lang)
  }, [lang])

  return {
    translate,
    lang,
    changeLanguage,
    availableLanguages: LANGUAGES,
    isRTL,
    loading,
  }
}

// Backward compatibility alias
export { useTranslations as useTranslation }
