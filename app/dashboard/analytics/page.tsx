'use client'

import { useEffect, useState } from 'react'
import AdvancedChart from '@/components/analytics/AdvancedChart'

type SummaryByType = { type: string; count: number }

export default function AnalyticsPage() {
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [totalEvents, setTotalEvents] = useState(0)
  const [byType, setByType] = useState<SummaryByType[]>([])
  const [days, setDays] = useState<string[]>([])
  const [types, setTypes] = useState<string[]>([])
  const [series, setSeries] = useState<Record<string, any>[]>([])

  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        const [summaryRes, tsRes] = await Promise.all([
          fetch('/api/analytics/summary'),
          fetch('/api/analytics/timeseries'),
        ])
        if (!summaryRes.ok || !tsRes.ok) throw new Error('네트워크 오류')
        const summary = await summaryRes.json()
        const ts = await tsRes.json()
        setTotalEvents(summary.totalEvents || 0)
        setByType(summary.byType || [])
        setDays(ts.days || [])
        setTypes(ts.types || [])
        setSeries(ts.series || [])
        setError(null)
      } catch (e: any) {
        setError(e?.message || '데이터를 불러오지 못했습니다')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const donutData = {
    labels: byType.map((b) => b.type),
    datasets: [
      {
        data: byType.map((b) => b.count),
        backgroundColor: ['#6366F1', '#22C55E', '#F59E0B', '#EF4444', '#06B6D4'],
      },
    ],
  }

  const lineData = {
    labels: days,
    datasets: [
      {
        label: '전체 이벤트',
        data: series.map((s) => s.total || 0),
        borderColor: '#6366F1',
        backgroundColor: 'rgba(99, 102, 241, 0.2)',
        fill: true,
        tension: 0.3,
      },
    ],
  }

  return (
    <div className="px-4 sm:px-6 lg:px-8 py-6">
      <div className="mb-6">
        <h1 className="text-xl sm:text-2xl font-semibold">분석 대시보드</h1>
        <p className="text-sm text-gray-500 mt-1">요약 통계와 시간대별 추이를 확인하세요.</p>
      </div>

      {loading && (
        <div className="text-gray-600">불러오는 중...</div>
      )}
      {error && (
        <div className="text-red-600">{error}</div>
      )}

      {!loading && !error && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            <div className="rounded-lg border p-4">
              <div className="text-sm text-gray-500">총 이벤트</div>
              <div className="mt-2 text-2xl font-semibold">{totalEvents.toLocaleString()}</div>
            </div>
            <div className="rounded-lg border p-4">
              <div className="text-sm text-gray-500">이벤트 타입 수</div>
              <div className="mt-2 text-2xl font-semibold">{byType.length}</div>
            </div>
            <div className="rounded-lg border p-4">
              <div className="text-sm text-gray-500">최근 30일 평균/일</div>
              <div className="mt-2 text-2xl font-semibold">{days.length ? Math.round((series.reduce((a, b) => a + (b.total || 0), 0) / days.length)) : 0}</div>
            </div>
            <div className="rounded-lg border p-4">
              <div className="text-sm text-gray-500">피크 데이</div>
              <div className="mt-2 text-2xl font-semibold">
                {(() => {
                  let max = -1
                  let idx = -1
                  series.forEach((s, i) => { const v = s.total || 0; if (v > max) { max = v; idx = i } })
                  return idx >= 0 ? days[idx] : '-'
                })()}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 rounded-lg border p-4">
              <h2 className="text-base font-medium mb-4">시간대별 추이 (최근 30일)</h2>
              <AdvancedChart type="line" data={lineData} height={320} />
            </div>
            <div className="rounded-lg border p-4">
              <h2 className="text-base font-medium mb-4">이벤트 타입 분포</h2>
              <AdvancedChart type="doughnut" data={donutData} height={320} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}


