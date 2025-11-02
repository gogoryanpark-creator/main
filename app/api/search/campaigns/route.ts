import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query') || '';
    const category = searchParams.get('category') || '';
    const minBudget = parseInt(searchParams.get('minBudget') || '0');
    const maxBudget = parseInt(searchParams.get('maxBudget') || '100000000');
    const status = searchParams.get('status') || '';
    const sortBy = searchParams.get('sortBy') || 'relevance';
    const sortOrder = searchParams.get('sortOrder') || 'desc';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    // 기본 where 조건
    const where: any = {
      budget: {
        gte: minBudget,
        lte: maxBudget
      }
    };

    // 텍스트 검색
    if (query) {
      where.OR = [
        { title: { contains: query, mode: 'insensitive' } },
        { description: { contains: query, mode: 'insensitive' } },
        { tags: { contains: query, mode: 'insensitive' } }
      ];
    }

    // 카테고리 필터
    if (category) {
      where.categories = { contains: category, mode: 'insensitive' };
    }

    // 상태 필터
    if (status) {
      where.status = status;
    }

    // 정렬 옵션
    let orderBy: any = {};
    switch (sortBy) {
      case 'budget':
        orderBy = { budget: sortOrder };
        break;
      case 'date':
        orderBy = { createdAt: sortOrder };
        break;
      case 'startDate':
        orderBy = { startDate: sortOrder };
        break;
      case 'relevance':
      default:
        orderBy = { createdAt: 'desc' };
        break;
    }

    // 캠페인 검색
    const campaigns = await prisma.campaign.findMany({
      where,
      include: {
        agency: {
          select: {
            id: true,
            companyName: true,
            user: {
              select: {
                id: true,
                email: true
              }
            }
          }
        },
        applications: {
          select: {
            id: true,
            status: true,
            influencer: {
              select: {
                name: true,
                followers: true
              }
            }
          }
        },
        reviews: {
          select: {
            rating: true
          }
        }
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit
    });

    // 통계 계산
    const campaignsWithStats = campaigns.map(campaign => {
      const applications = campaign.applications;
      const reviews = campaign.reviews;
      
      const averageRating = reviews.length > 0 
        ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
        : 0;

      const totalApplications = applications.length;
      const acceptedApplications = applications.filter(app => app.status === 'ACCEPTED').length;
      const averageFollowers = applications.length > 0
        ? applications.reduce((sum, app) => sum + app.influencer.followers, 0) / applications.length
        : 0;

      return {
        ...campaign,
        averageRating: Math.round(averageRating * 10) / 10,
        totalReviews: reviews.length,
        totalApplications,
        acceptedApplications,
        averageFollowers: Math.round(averageFollowers)
      };
    });

    // 총 개수 조회
    const totalCount = await prisma.campaign.count({ where });

    return NextResponse.json({
      campaigns: campaignsWithStats,
      pagination: {
        page,
        limit,
        totalCount,
        totalPages: Math.ceil(totalCount / limit),
        hasNext: page < Math.ceil(totalCount / limit),
        hasPrev: page > 1
      }
    });
  } catch (error) {
    console.error('캠페인 검색 오류:', error);
    return NextResponse.json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
  }
}
