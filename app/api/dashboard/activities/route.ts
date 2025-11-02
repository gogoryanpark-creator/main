import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const role = searchParams.get('role');
    const limit = parseInt(searchParams.get('limit') || '10');

    if (!userId || !role) {
      return NextResponse.json({ error: '사용자 ID와 역할이 필요합니다' }, { status: 400 });
    }

    const activities = [];

    if (role === 'AGENCY') {
      // 대행사 활동
      const [campaigns, applications, payments, reviews] = await Promise.all([
        // 최근 캠페인
        prisma.campaign.findMany({
          where: { agency: { userId } },
          orderBy: { createdAt: 'desc' },
          take: limit,
          select: {
            id: true,
            title: true,
            status: true,
            createdAt: true
          }
        }),
        // 최근 지원서
        prisma.campaignApplication.findMany({
          where: { campaign: { agency: { userId } } },
          orderBy: { createdAt: 'desc' },
          take: limit,
          select: {
            id: true,
            status: true,
            createdAt: true,
            influencer: {
              select: { name: true }
            },
            campaign: {
              select: { title: true }
            }
          }
        }),
        // 최근 결제
        prisma.payment.findMany({
          where: { payerId: userId },
          orderBy: { createdAt: 'desc' },
          take: limit,
          select: {
            id: true,
            amount: true,
            status: true,
            createdAt: true
          }
        }),
        // 최근 리뷰
        prisma.review.findMany({
          where: { campaign: { agency: { userId } } },
          orderBy: { createdAt: 'desc' },
          take: limit,
          select: {
            id: true,
            rating: true,
            comment: true,
            createdAt: true,
            campaign: {
              select: { title: true }
            }
          }
        })
      ]);

      // 캠페인 활동
      campaigns.forEach(campaign => {
        activities.push({
          id: `campaign-${campaign.id}`,
          type: 'campaign',
          title: `캠페인 "${campaign.title}" ${getStatusText(campaign.status)}`,
          description: `캠페인이 ${getStatusText(campaign.status).toLowerCase()}되었습니다`,
          timestamp: campaign.createdAt,
          status: getActivityStatus(campaign.status)
        });
      });

      // 지원서 활동
      applications.forEach(application => {
        activities.push({
          id: `application-${application.id}`,
          type: 'application',
          title: `${application.influencer.name}님이 지원했습니다`,
          description: `"${application.campaign.title}" 캠페인에 대한 지원서가 ${getStatusText(application.status).toLowerCase()}되었습니다`,
          timestamp: application.createdAt,
          status: getActivityStatus(application.status)
        });
      });

      // 결제 활동
      payments.forEach(payment => {
        activities.push({
          id: `payment-${payment.id}`,
          type: 'payment',
          title: `결제 ${getStatusText(payment.status)}`,
          description: `${formatCurrency(payment.amount)} 결제가 ${getStatusText(payment.status).toLowerCase()}되었습니다`,
          timestamp: payment.createdAt,
          status: getActivityStatus(payment.status)
        });
      });

      // 리뷰 활동
      reviews.forEach(review => {
        activities.push({
          id: `review-${review.id}`,
          type: 'review',
          title: `새로운 리뷰`,
          description: `"${review.campaign.title}" 캠페인에 ${review.rating}점 리뷰가 작성되었습니다`,
          timestamp: review.createdAt,
          status: 'success'
        });
      });

    } else if (role === 'INFLUENCER') {
      // 인플루언서 활동
      const [applications, payments, reviews] = await Promise.all([
        // 최근 지원서
        prisma.campaignApplication.findMany({
          where: { influencer: { userId } },
          orderBy: { createdAt: 'desc' },
          take: limit,
          select: {
            id: true,
            status: true,
            createdAt: true,
            campaign: {
              select: { title: true }
            }
          }
        }),
        // 최근 수익
        prisma.payment.findMany({
          where: { payeeId: userId },
          orderBy: { createdAt: 'desc' },
          take: limit,
          select: {
            id: true,
            amount: true,
            status: true,
            createdAt: true
          }
        }),
        // 받은 리뷰
        prisma.review.findMany({
          where: { revieweeId: userId },
          orderBy: { createdAt: 'desc' },
          take: limit,
          select: {
            id: true,
            rating: true,
            comment: true,
            createdAt: true,
            campaign: {
              select: { title: true }
            }
          }
        })
      ]);

      // 지원서 활동
      applications.forEach(application => {
        activities.push({
          id: `application-${application.id}`,
          type: 'application',
          title: `지원서 ${getStatusText(application.status)}`,
          description: `"${application.campaign.title}" 캠페인 지원이 ${getStatusText(application.status).toLowerCase()}되었습니다`,
          timestamp: application.createdAt,
          status: getActivityStatus(application.status)
        });
      });

      // 수익 활동
      payments.forEach(payment => {
        activities.push({
          id: `payment-${payment.id}`,
          type: 'payment',
          title: `수익 ${getStatusText(payment.status)}`,
          description: `${formatCurrency(payment.amount)} 수익이 ${getStatusText(payment.status).toLowerCase()}되었습니다`,
          timestamp: payment.createdAt,
          status: getActivityStatus(payment.status)
        });
      });

      // 리뷰 활동
      reviews.forEach(review => {
        activities.push({
          id: `review-${review.id}`,
          type: 'review',
          title: `새로운 리뷰`,
          description: `"${review.campaign.title}" 캠페인에서 ${review.rating}점 리뷰를 받았습니다`,
          timestamp: review.createdAt,
          status: 'success'
        });
      });
    }

    // 시간순으로 정렬하고 최신순으로 반환
    activities.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

    return NextResponse.json(activities.slice(0, limit));
  } catch (error) {
    console.error('활동 내역 조회 오류:', error);
    return NextResponse.json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
  }
}

function getStatusText(status: string): string {
  const statusMap: { [key: string]: string } = {
    'DRAFT': '초안',
    'ACTIVE': '활성',
    'COMPLETED': '완료',
    'CANCELLED': '취소',
    'PENDING': '대기중',
    'ACCEPTED': '승인',
    'REJECTED': '거절',
    'COMPLETED': '완료',
    'PENDING': '대기중',
    'COMPLETED': '완료',
    'FAILED': '실패',
    'REFUNDED': '환불'
  };
  return statusMap[status] || status;
}

function getActivityStatus(status: string): 'success' | 'warning' | 'error' {
  if (['ACTIVE', 'ACCEPTED', 'COMPLETED'].includes(status)) return 'success';
  if (['PENDING', 'DRAFT'].includes(status)) return 'warning';
  if (['CANCELLED', 'REJECTED', 'FAILED'].includes(status)) return 'error';
  return 'warning';
}

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('ko-KR', {
    style: 'currency',
    currency: 'KRW'
  }).format(amount);
}
