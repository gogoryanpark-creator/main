import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { NotificationService } from '@/lib/notification-service';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { campaignId, revieweeId, rating, comment } = body;

    if (!campaignId || !revieweeId || !rating || rating < 1 || rating > 5) {
      return NextResponse.json({ error: '필수 필드가 누락되었거나 잘못된 평점입니다' }, { status: 400 });
    }

    // 캠페인 정보 조회
    const campaign = await prisma.campaign.findUnique({
      where: { id: campaignId },
      select: {
        id: true,
        title: true,
        agencyId: true,
        agency: {
          select: { userId: true }
        }
      }
    });

    if (!campaign) {
      return NextResponse.json({ error: '캠페인을 찾을 수 없습니다' }, { status: 404 });
    }

    // 리뷰 작성자 ID (실제 구현에서는 인증된 사용자 ID 사용)
    const reviewerId = campaign.agency.userId;

    // 중복 리뷰 확인
    const existingReview = await prisma.review.findUnique({
      where: {
        campaignId_reviewerId: {
          campaignId,
          reviewerId
        }
      }
    });

    if (existingReview) {
      return NextResponse.json({ error: '이미 리뷰를 작성하셨습니다' }, { status: 400 });
    }

    // 리뷰 생성
    const review = await prisma.review.create({
      data: {
        campaignId,
        reviewerId,
        revieweeId,
        rating,
        comment: comment || null
      },
      include: {
        campaign: {
          select: {
            title: true
          }
        }
      }
    });

    // 리뷰 알림 전송
    await NotificationService.createReviewNotification(review.id, revieweeId);

    return NextResponse.json(review);
  } catch (error) {
    console.error('리뷰 생성 오류:', error);
    return NextResponse.json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const revieweeId = searchParams.get('revieweeId');
    const campaignId = searchParams.get('campaignId');
    const limit = parseInt(searchParams.get('limit') || '20');

    if (!revieweeId && !campaignId) {
      return NextResponse.json({ error: 'revieweeId 또는 campaignId가 필요합니다' }, { status: 400 });
    }

    const where: any = {};
    
    if (revieweeId) {
      where.revieweeId = revieweeId;
    }
    
    if (campaignId) {
      where.campaignId = campaignId;
    }

    const reviews = await prisma.review.findMany({
      where,
      include: {
        campaign: {
          select: {
            title: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: limit
    });

    // 리뷰어 정보 추가 (실제 구현에서는 User 테이블과 조인)
    const reviewsWithReviewer = reviews.map(review => ({
      ...review,
      reviewer: {
        id: review.reviewerId,
        name: '리뷰어', // 실제로는 User 테이블에서 조회
        avatar: null
      }
    }));

    return NextResponse.json(reviewsWithReviewer);
  } catch (error) {
    console.error('리뷰 조회 오류:', error);
    return NextResponse.json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
  }
}
