'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import StatsCard from '@/components/dashboard/StatsCard';
import Chart from '@/components/dashboard/Chart';
import RecentActivity from '@/components/dashboard/RecentActivity';
import { 
  DollarSign, 
  Users, 
  TrendingUp, 
  Eye, 
  CheckCircle, 
  Clock,
  Star,
  MessageSquare
} from 'lucide-react';

interface DashboardStats {
  // 대행사 통계
  totalCampaigns?: number;
  activeCampaigns?: number;
  completedCampaigns?: number;
  totalApplications?: number;
  recentApplications?: number;
  totalSpent?: number;
  recentSpent?: number;
  campaignViews?: number;
  recentViews?: number;
  conversionRate?: number;

  // 인플루언서 통계
  totalApplications?: number;
  acceptedApplications?: number;
  completedApplications?: number;
  totalEarnings?: number;
  recentEarnings?: number;
  profileViews?: number;
  recentViews?: number;
  averageRating?: number;
  acceptanceRate?: number;
}

interface Activity {
  id: string;
  type: 'campaign' | 'application' | 'message' | 'payment' | 'review';
  title: string;
  description: string;
  timestamp: Date;
  status?: 'success' | 'warning' | 'error';
}

export default function Dashboard() {
  const router = useRouter();
  const [stats, setStats] = useState<DashboardStats>({});
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [userRole, setUserRole] = useState<string>('');

  useEffect(() => {
    // 실제 구현에서는 인증된 사용자 정보를 가져와야 합니다
    const mockUserId = 'user123';
    const mockRole = 'AGENCY'; // 또는 'INFLUENCER'

    setUserRole(mockRole);
    fetchDashboardData(mockUserId, mockRole);
  }, []);

  const fetchDashboardData = async (userId: string, role: string) => {
    try {
      const [statsResponse, activitiesResponse] = await Promise.all([
        fetch(`/api/dashboard/stats?userId=${userId}&role=${role}`),
        fetch(`/api/dashboard/activities?userId=${userId}&role=${role}&limit=5`)
      ]);

      if (statsResponse.ok) {
        const statsData = await statsResponse.json();
        setStats(statsData);
      }

      if (activitiesResponse.ok) {
        const activitiesData = await activitiesResponse.json();
        setActivities(activitiesData.map((activity: any) => ({
          ...activity,
          timestamp: new Date(activity.timestamp)
        })));
      }
    } catch (error) {
      console.error('대시보드 데이터 로딩 오류:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW'
    }).format(amount);
  };

  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('ko-KR').format(num);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">대시보드를 불러오는 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* 헤더 */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
            {userRole === 'AGENCY' ? '대행사 대시보드' : '인플루언서 대시보드'}
          </h1>
          <p className="mt-2 text-sm sm:text-base text-gray-600">
            {userRole === 'AGENCY' 
              ? '캠페인 관리와 성과를 한눈에 확인하세요'
              : '지원 현황과 수익을 모니터링하세요'
            }
          </p>
        </div>

        {/* 통계 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-6 sm:mb-8">
          {userRole === 'AGENCY' ? (
            <>
              <StatsCard
                title="총 캠페인"
                value={formatNumber(stats.totalCampaigns || 0)}
                change={stats.conversionRate ? Math.round(stats.conversionRate) : undefined}
                changeType="increase"
                icon={<DollarSign />}
                color="blue"
              />
              <StatsCard
                title="활성 캠페인"
                value={formatNumber(stats.activeCampaigns || 0)}
                icon={<TrendingUp />}
                color="green"
              />
              <StatsCard
                title="총 지원서"
                value={formatNumber(stats.totalApplications || 0)}
                change={stats.recentApplications ? Math.round((stats.recentApplications / Math.max(stats.totalApplications || 1, 1)) * 100) : undefined}
                changeType="increase"
                icon={<Users />}
                color="purple"
              />
              <StatsCard
                title="총 지출"
                value={formatCurrency(stats.totalSpent || 0)}
                change={stats.recentSpent ? Math.round((stats.recentSpent / Math.max(stats.totalSpent || 1, 1)) * 100) : undefined}
                changeType="increase"
                icon={<DollarSign />}
                color="yellow"
              />
            </>
          ) : (
            <>
              <StatsCard
                title="총 지원"
                value={formatNumber(stats.totalApplications || 0)}
                change={stats.acceptanceRate ? Math.round(stats.acceptanceRate) : undefined}
                changeType="increase"
                icon={<Users />}
                color="blue"
              />
              <StatsCard
                title="승인된 지원"
                value={formatNumber(stats.acceptedApplications || 0)}
                icon={<CheckCircle />}
                color="green"
              />
              <StatsCard
                title="총 수익"
                value={formatCurrency(stats.totalEarnings || 0)}
                change={stats.recentEarnings ? Math.round((stats.recentEarnings / Math.max(stats.totalEarnings || 1, 1)) * 100) : undefined}
                changeType="increase"
                icon={<DollarSign />}
                color="purple"
              />
              <StatsCard
                title="평균 평점"
                value={stats.averageRating ? stats.averageRating.toFixed(1) : '0.0'}
                icon={<Star />}
                color="yellow"
              />
            </>
          )}
        </div>

        {/* 차트와 활동 */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
          {/* 차트 */}
          <div className="lg:col-span-2">
            <Chart
              data={userRole === 'AGENCY' ? [
                { label: '1월', value: 12, color: '#3B82F6' },
                { label: '2월', value: 19, color: '#10B981' },
                { label: '3월', value: 15, color: '#F59E0B' },
                { label: '4월', value: 25, color: '#EF4444' },
                { label: '5월', value: 22, color: '#8B5CF6' },
                { label: '6월', value: 30, color: '#06B6D4' }
              ] : [
                { label: '1월', value: 5, color: '#3B82F6' },
                { label: '2월', value: 8, color: '#10B981' },
                { label: '3월', value: 6, color: '#F59E0B' },
                { label: '4월', value: 12, color: '#EF4444' },
                { label: '5월', value: 10, color: '#8B5CF6' },
                { label: '6월', value: 15, color: '#06B6D4' }
              ]}
              type="line"
              height={260}
            />
          </div>

          {/* 최근 활동 */}
          <div>
            <RecentActivity activities={activities} maxItems={5} />
          </div>
        </div>

        {/* 추가 통계 카드 */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-6 sm:mt-8">
          <StatsCard
            title={userRole === 'AGENCY' ? '캠페인 조회수' : '프로필 조회수'}
            value={formatNumber(stats.campaignViews || stats.profileViews || 0)}
            change={stats.recentViews ? Math.round((stats.recentViews / Math.max(stats.campaignViews || stats.profileViews || 1, 1)) * 100) : undefined}
            changeType="increase"
            icon={<Eye />}
            color="blue"
          />
          <StatsCard
            title={userRole === 'AGENCY' ? '완료된 캠페인' : '완료된 지원'}
            value={formatNumber(stats.completedCampaigns || stats.completedApplications || 0)}
            icon={<CheckCircle />}
            color="green"
          />
          <StatsCard
            title="최근 7일 활동"
            value={formatNumber(stats.recentApplications || stats.recentViews || 0)}
            icon={<Clock />}
            color="purple"
          />
        </div>
      </div>
    </div>
  );
}
