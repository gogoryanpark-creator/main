'use client'

import { useI18n } from '@/components/providers/I18nProvider'

export default function LanguageSwitcher() {
  const { locale, setLocale } = useI18n()
  const toggle = () => setLocale(locale === 'ko' ? 'en' : 'ko')
  return (
    <button
      type="button"
      onClick={toggle}
      className="text-gray-600 hover:text-gray-900 text-sm border px-2 py-1 rounded-md"
      aria-label="Change language"
    >
      {locale === 'ko' ? 'EN' : 'KO'}
    </button>
  )
}


