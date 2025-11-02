import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Link from 'next/link'
import { ArrowRightIcon, CheckIcon, StarIcon } from '@heroicons/react/24/outline'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary-50 to-secondary-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              광고대행사와 인플루언서를
              <span className="text-primary-600"> 스마트하게</span> 연결하세요
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-600 max-w-3xl mx-auto">
              AI 기반 매칭 알고리즘으로 최적의 파트너를 찾고, 성공적인 캠페인을 만들어보세요. 
              간편한 프로젝트 관리와 실시간 소통으로 효율적인 협업을 경험하세요.
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Link href="/auth/register" className="btn-primary text-lg px-8 py-3">
                무료로 시작하기
                <ArrowRightIcon className="ml-2 h-5 w-5" />
              </Link>
              <Link href="/how-it-works" className="text-sm font-semibold leading-6 text-gray-900">
                자세히 알아보기 <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              왜 AdLinker를 선택해야 할까요?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              성공적인 인플루언서 마케팅을 위한 모든 것을 한 곳에서
            </p>
          </div>
          
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="card text-center">
              <div className="mx-auto h-12 w-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="h-6 w-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">스마트 매칭</h3>
              <p className="mt-2 text-gray-600">
                AI 알고리즘이 브랜드와 인플루언서의 특성을 분석하여 최적의 매칭을 제안합니다.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="mx-auto h-12 w-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="h-6 w-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">빠른 프로세스</h3>
              <p className="mt-2 text-gray-600">
                복잡한 절차 없이 몇 번의 클릭만으로 캠페인을 시작하고 인플루언서를 찾을 수 있습니다.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="mx-auto h-12 w-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="h-6 w-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">실시간 소통</h3>
              <p className="mt-2 text-gray-600">
                내장된 채팅 시스템으로 광고대행사와 인플루언서 간의 원활한 소통을 지원합니다.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="mx-auto h-12 w-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="h-6 w-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">데이터 분석</h3>
              <p className="mt-2 text-gray-600">
                캠페인 성과를 실시간으로 추적하고 상세한 분석 리포트를 제공합니다.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="mx-auto h-12 w-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="h-6 w-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">안전한 결제</h3>
              <p className="mt-2 text-gray-600">
                에스크로 시스템으로 안전한 거래를 보장하고 분쟁 발생 시 중재 서비스를 제공합니다.
              </p>
            </div>
            
            <div className="card text-center">
              <div className="mx-auto h-12 w-12 bg-primary-100 rounded-lg flex items-center justify-center">
                <svg className="h-6 w-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 2.25a9.75 9.75 0 100 19.5 9.75 9.75 0 000-19.5z" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900">24/7 지원</h3>
              <p className="mt-2 text-gray-600">
                언제든지 전문 상담사가 도움을 드립니다. 빠른 응답과 해결을 약속합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              AdLinker와 함께하는 성공 스토리
            </h2>
          </div>
          
          <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600">500+</div>
              <div className="mt-2 text-lg text-gray-600">등록된 광고대행사</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600">5,000+</div>
              <div className="mt-2 text-lg text-gray-600">활성 인플루언서</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600">10,000+</div>
              <div className="mt-2 text-lg text-gray-600">성공한 캠페인</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-primary-600">98%</div>
              <div className="mt-2 text-lg text-gray-600">고객 만족도</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary-600">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              지금 바로 시작하세요
            </h2>
            <p className="mt-4 text-lg text-primary-100">
              무료로 가입하고 첫 번째 캠페인을 만들어보세요
            </p>
            <div className="mt-8">
              <Link href="/auth/register" className="bg-white text-primary-600 hover:bg-gray-50 font-medium py-3 px-8 rounded-lg text-lg transition-colors duration-200">
                무료 가입하기
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

