import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('query') || '';
    const category = searchParams.get('category') || '';
    const platform = searchParams.get('platform') || '';
    const minFollowers = parseInt(searchParams.get('minFollowers') || '0');
    const maxFollowers = parseInt(searchParams.get('maxFollowers') || '10000000');
    const minRating = parseFloat(searchParams.get('minRating') || '0');
    const location = searchParams.get('location') || '';
    const sortBy = searchParams.get('sortBy') || 'relevance';
    const sortOrder = searchParams.get('sortOrder') || 'desc';
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '20');

    // 기본 where 조건
    const where: any = {
      followers: {
        gte: minFollowers,
        lte: maxFollowers
      }
    };

    // 텍스트 검색
    if (query) {
      where.OR = [
        { name: { contains: query, mode: 'insensitive' } },
        { bio: { contains: query, mode: 'insensitive' } },
        { tags: { contains: query, mode: 'insensitive' } }
      ];
    }

    // 카테고리 필터
    if (category) {
      where.categories = { contains: category, mode: 'insensitive' };
    }

    // 플랫폼 필터
    if (platform) {
      where.platform = platform;
    }

    // 위치 필터
    if (location) {
      where.location = { contains: location, mode: 'insensitive' };
    }

    // 평점 필터 (리뷰 테이블과 조인)
    if (minRating > 0) {
      where.reviews = {
        some: {
          rating: { gte: minRating }
        }
      };
    }

    // 정렬 옵션
    let orderBy: any = {};
    switch (sortBy) {
      case 'followers':
        orderBy = { followers: sortOrder };
        break;
      case 'rating':
        orderBy = { reviews: { _count: sortOrder } };
        break;
      case 'date':
        orderBy = { createdAt: sortOrder };
        break;
      case 'relevance':
      default:
        // 관련성 정렬은 복잡한 알고리즘이 필요하므로 기본적으로 팔로워 수로 정렬
        orderBy = { followers: 'desc' };
        break;
    }

    // 인플루언서 검색
    const influencers = await prisma.influencer.findMany({
      where,
      include: {
        user: {
          select: {
            id: true,
            email: true
          }
        },
        reviews: {
          select: {
            rating: true
          }
        },
        applications: {
          select: {
            id: true,
            status: true
          }
        }
      },
      orderBy,
      skip: (page - 1) * limit,
      take: limit
    });

    // 평균 평점 계산
    const influencersWithStats = influencers.map(influencer => {
      const reviews = influencer.reviews;
      const averageRating = reviews.length > 0 
        ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
        : 0;

      return {
        ...influencer,
        averageRating: Math.round(averageRating * 10) / 10,
        totalReviews: reviews.length,
        acceptedApplications: influencer.applications.filter(app => app.status === 'ACCEPTED').length
      };
    });

    // 총 개수 조회
    const totalCount = await prisma.influencer.count({ where });

    return NextResponse.json({
      influencers: influencersWithStats,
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
    console.error('인플루언서 검색 오류:', error);
    return NextResponse.json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
  }
}
