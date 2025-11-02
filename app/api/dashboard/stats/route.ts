import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const role = searchParams.get('role');

    if (!userId || !role) {
      return NextResponse.json({ error: '사용자 ID와 역할이 필요합니다' }, { status: 400 });
    }

    const now = new Date();
    const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
    const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);

    if (role === 'AGENCY') {
      // 대행사 통계
      const [
        totalCampaigns,
        activeCampaigns,
        completedCampaigns,
        totalApplications,
        recentApplications,
        totalSpent,
        recentSpent,
        campaignViews,
        recentViews
      ] = await Promise.all([
        // 총 캠페인 수
        prisma.campaign.count({
          where: { agency: { userId } }
        }),
        // 활성 캠페인 수
        prisma.campaign.count({
          where: { 
            agency: { userId },
            status: 'ACTIVE'
          }
        }),
        // 완료된 캠페인 수
        prisma.campaign.count({
          where: { 
            agency: { userId },
            status: 'COMPLETED'
          }
        }),
        // 총 지원서 수
        prisma.campaignApplication.count({
          where: {
            campaign: { agency: { userId } }
          }
        }),
        // 최근 7일 지원서 수
        prisma.campaignApplication.count({
          where: {
            campaign: { agency: { userId } },
            createdAt: { gte: sevenDaysAgo }
          }
        }),
        // 총 지출
        prisma.payment.aggregate({
          where: {
            payerId: userId,
            status: 'COMPLETED'
          },
          _sum: { amount: true }
        }),
        // 최근 7일 지출
        prisma.payment.aggregate({
          where: {
            payerId: userId,
            status: 'COMPLETED',
            createdAt: { gte: sevenDaysAgo }
          },
          _sum: { amount: true }
        }),
        // 캠페인 조회수
        prisma.analytics.count({
          where: {
            userId,
            type: 'CAMPAIGN_VIEW'
          }
        }),
        // 최근 7일 조회수
        prisma.analytics.count({
          where: {
            userId,
            type: 'CAMPAIGN_VIEW',
            createdAt: { gte: sevenDaysAgo }
          }
        })
      ]);

      return NextResponse.json({
        totalCampaigns,
        activeCampaigns,
        completedCampaigns,
        totalApplications,
        recentApplications,
        totalSpent: totalSpent._sum.amount || 0,
        recentSpent: recentSpent._sum.amount || 0,
        campaignViews,
        recentViews,
        conversionRate: totalApplications > 0 ? (completedCampaigns / totalCampaigns) * 100 : 0
      });
    } else if (role === 'INFLUENCER') {
      // 인플루언서 통계
      const [
        totalApplications,
        acceptedApplications,
        completedApplications,
        totalEarnings,
        recentEarnings,
        profileViews,
        recentViews,
        averageRating
      ] = await Promise.all([
        // 총 지원 수
        prisma.campaignApplication.count({
          where: { influencer: { userId } }
        }),
        // 승인된 지원 수
        prisma.campaignApplication.count({
          where: { 
            influencer: { userId },
            status: 'ACCEPTED'
          }
        }),
        // 완료된 지원 수
        prisma.campaignApplication.count({
          where: { 
            influencer: { userId },
            status: 'COMPLETED'
          }
        }),
        // 총 수익
        prisma.payment.aggregate({
          where: {
            payeeId: userId,
            status: 'COMPLETED'
          },
          _sum: { amount: true }
        }),
        // 최근 7일 수익
        prisma.payment.aggregate({
          where: {
            payeeId: userId,
            status: 'COMPLETED',
            createdAt: { gte: sevenDaysAgo }
          },
          _sum: { amount: true }
        }),
        // 프로필 조회수
        prisma.analytics.count({
          where: {
            userId,
            type: 'PROFILE_VIEW'
          }
        }),
        // 최근 7일 조회수
        prisma.analytics.count({
          where: {
            userId,
            type: 'PROFILE_VIEW',
            createdAt: { gte: sevenDaysAgo }
          }
        }),
        // 평균 평점
        prisma.review.aggregate({
          where: { revieweeId: userId },
          _avg: { rating: true }
        })
      ]);

      return NextResponse.json({
        totalApplications,
        acceptedApplications,
        completedApplications,
        totalEarnings: totalEarnings._sum.amount || 0,
        recentEarnings: recentEarnings._sum.amount || 0,
        profileViews,
        recentViews,
        averageRating: averageRating._avg.rating || 0,
        acceptanceRate: totalApplications > 0 ? (acceptedApplications / totalApplications) * 100 : 0
      });
    }

    return NextResponse.json({ error: '유효하지 않은 역할입니다' }, { status: 400 });
  } catch (error) {
    console.error('대시보드 통계 조회 오류:', error);
    return NextResponse.json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
  }
}
