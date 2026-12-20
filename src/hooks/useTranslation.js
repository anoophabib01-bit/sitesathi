import { useState, useEffect, useCallback } from 'react'

const LANG_STORAGE_KEY = 'sitesathi-lang'

const translations = {
  en: () => import('../locales/en.json').then(m => m.default || m),
  hi: () => import('../locales/hi.json').then(m => m.default || m),
  kn: () => import('../locales/kn.json').then(m => m.default || m),
  ta: () => import('../locales/ta.json').then(m => m.default || m),
  te: () => import('../locales/te.json').then(m => m.default || m),
}

const LANG_NAMES = {
  en: 'English',
  hi: 'हिंदी',
  kn: 'ಕನ್ನಡ',
  ta: 'தமிழ்',
  te: 'తెలుగు',
}

export function useTranslation() {
  const [lang, setLang] = useState(() => localStorage.getItem(LANG_STORAGE_KEY) || 'en')
  const [t, setT] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let cancelled = false
    setLoading(true)
    translations[lang]?.().then(mod => {
      if (!cancelled) {
        setT(mod)
        setLoading(false)
        localStorage.setItem(LANG_STORAGE_KEY, lang)
      }
    }).catch(() => {
      if (!cancelled) {
        setT({})
        setLoading(false)
      }
    })
    return () => { cancelled = true }
  }, [lang])

  const changeLanguage = useCallback((newLang) => {
    if (translations[newLang]) setLang(newLang)
  }, [])

  const translate = useCallback((key, fallback = '') => {
    if (loading) return fallback || key
    return t[key] || fallback || key
  }, [t, loading])

  return {
    lang,
    changeLanguage,
    translate,
    t,
    loading,
    availableLanguages: Object.keys(LANG_NAMES),
    LANG_NAMES,
  }
}
