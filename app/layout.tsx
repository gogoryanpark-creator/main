import './globals.css'
import { Inter } from 'next/font/google'
import { I18nProvider } from '@/components/providers/I18nProvider'

const inter = Inter({ subsets: ['latin'] })

export const metadata = {
  title: 'AdLinker - 광고대행사와 인플루언서 매칭 플랫폼',
  description: '스마트한 광고 캠페인 매칭으로 성공적인 협업을 만들어보세요',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ko">
      <body className={inter.className}>
        <I18nProvider>
          {children}
        </I18nProvider>
      </body>
    </html>
  )
}

