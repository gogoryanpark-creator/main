'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import NotificationCenter from './notifications/NotificationCenter'
import { useI18n } from '@/components/providers/I18nProvider'
import LanguageSwitcher from '@/components/common/LanguageSwitcher'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { t } = useI18n()

  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Top">
        <div className="flex w-full items-center justify-between py-4 sm:py-6">
          <div className="flex items-center">
            <Link href="/" className="flex items-center space-x-2">
              <div className="h-8 w-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">A</span>
              </div>
              <span className="text-xl font-bold text-gray-900">AdLinker</span>
            </Link>
          </div>
          
          <div className="ml-4 sm:ml-10 flex items-center space-x-3 sm:space-x-4">
            <div className="hidden lg:flex lg:items-center lg:space-x-8">
              <Link href="/campaigns" className="text-gray-600 hover:text-gray-900 font-medium">
                {t('header.menu.campaigns')}
              </Link>
              <Link href="/influencers" className="text-gray-600 hover:text-gray-900 font-medium">
                {t('header.menu.influencers')}
              </Link>
              <Link href="/how-it-works" className="text-gray-600 hover:text-gray-900 font-medium">
                {t('header.menu.howItWorks')}
              </Link>
            </div>
            
            <div className="flex items-center space-x-3 sm:space-x-4">
              {/* 알림 센터 - 로그인된 사용자에게만 표시 */}
              <NotificationCenter userId="user123" />
              
              <Link href="/auth/login" className="text-gray-600 hover:text-gray-900 font-medium text-sm sm:text-base">
                {t('header.login')}
              </Link>
              <Link href="/auth/register" className="btn-primary text-sm sm:text-base">
                {t('header.signup')}
              </Link>
              <LanguageSwitcher />
            </div>
            
            <div className="lg:hidden">
              <button
                type="button"
                className="-m-2.5 inline-flex items-center justify-center rounded-md p-2.5 text-gray-700"
                onClick={() => setMobileMenuOpen(true)}
              >
                <span className="sr-only">메뉴 열기</span>
                <Bars3Icon className="h-6 w-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
        
        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden">
            <div className="fixed inset-0 z-50" />
            <div className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
              <div className="flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-2">
                  <div className="h-8 w-8 bg-primary-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-lg">A</span>
                  </div>
                  <span className="text-xl font-bold text-gray-900">{t('header.brand')}</span>
                </Link>
                <button
                  type="button"
                  className="-m-2.5 rounded-md p-2.5 text-gray-700"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="sr-only">메뉴 닫기</span>
                  <XMarkIcon className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-6 flow-root">
                <div className="-my-6 divide-y divide-gray-500/10">
                  <div className="space-y-2 py-6">
                    <Link href="/campaigns" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                      {t('header.menu.campaigns')}
                    </Link>
                    <Link href="/influencers" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                      {t('header.menu.influencers')}
                    </Link>
                    <Link href="/how-it-works" className="-mx-3 block rounded-lg px-3 py-2 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                      {t('header.menu.howItWorks')}
                    </Link>
                  </div>
                  <div className="py-6">
                    <Link href="/auth/login" className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-gray-900 hover:bg-gray-50">
                      {t('header.login')}
                    </Link>
                    <Link href="/auth/register" className="-mx-3 block rounded-lg px-3 py-2.5 text-base font-semibold leading-7 text-primary-600 hover:bg-gray-50">
                      {t('header.signup')}
                    </Link>
                    <div className="mt-2 px-3"><LanguageSwitcher /></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

