'use client'

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { defaultLocale, loadMessages, Messages, SupportedLocale } from '@/lib/i18n'

type I18nContextValue = {
  locale: SupportedLocale
  t: (key: string) => string
  setLocale: (locale: SupportedLocale) => void
}

const I18nContext = createContext<I18nContextValue | null>(null)

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<SupportedLocale>(defaultLocale)
  const [messages, setMessages] = useState<Messages>({})

  useEffect(() => {
    const stored = (typeof window !== 'undefined' && window.localStorage.getItem('locale')) as SupportedLocale | null
    const next = stored || (navigator?.language?.startsWith('en') ? 'en' : 'ko')
    setLocaleState(next)
  }, [])

  useEffect(() => {
    let cancelled = false
    loadMessages(locale).then((m) => {
      if (!cancelled) setMessages(m)
    })
    return () => {
      cancelled = true
    }
  }, [locale])

  const setLocale = (loc: SupportedLocale) => {
    setLocaleState(loc)
    try {
      window.localStorage.setItem('locale', loc)
    } catch {}
  }

  const t = useMemo(() => {
    return (key: string) => messages[key] ?? key
  }, [messages])

  const value = useMemo(() => ({ locale, t, setLocale }), [locale, t])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) {
    throw new Error('useI18n must be used within I18nProvider')
  }
  return ctx
}


