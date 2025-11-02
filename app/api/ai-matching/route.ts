import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { AIMatchingEngine } from '@/lib/ai-matching';

const prisma = new PrismaClient();
const matchingEngine = AIMatchingEngine.getInstance();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { campaignId, limit = 10, preferences = {} } = body;

    if (!campaignId) {
      return NextResponse.json({ error: '캠페인 ID가 필요합니다' }, { status: 400 });
    }

    // 캠페인 정보 조회
    const campaign = await prisma.campaign.findUnique({
      where: { id: campaignId },
      select: {
        id: true,
        title: true,
        description: true,
        budget: true,
        categories: true,
        tags: true,
        startDate: true,
        endDate: true,
        requirements: true,
        deliverables: true
      }
    });

    if (!campaign) {
      return NextResponse.json({ error: '캠페인을 찾을 수 없습니다' }, { status: 404 });
    }

    // 캠페인 요구사항 구성
    const campaignRequirements = {
      id: campaign.id,
      title: campaign.title,
      description: campaign.description,
      budget: campaign.budget,
      categories: JSON.parse(campaign.categories || '[]'),
      tags: JSON.parse(campaign.tags || '[]'),
      targetAudience: {
        ageGroups: preferences.ageGroups || [],
        genders: preferences.genders || [],
        locations: preferences.locations || []
      },
      contentRequirements: {
        minQuality: preferences.minQuality || 7,
        platforms: preferences.platforms || ['Instagram', 'YouTube'],
        contentTypes: preferences.contentTypes || ['post', 'story', 'video']
      },
      timeline: {
        startDate: campaign.startDate,
        endDate: campaign.endDate,
        urgency: preferences.urgency || 'medium'
      },
      preferences: {
        minFollowers: preferences.minFollowers || 1000,
        maxFollowers: preferences.maxFollowers || 10000000,
        minEngagement: preferences.minEngagement || 2.0,
        minRating: preferences.minRating || 3.0,
        maxPrice: preferences.maxPrice || campaign.budget
      }
    };

    // 인플루언서 데이터 조회 및 변환
    const influencers = await prisma.influencer.findMany({
      where: {
        followers: {
          gte: campaignRequirements.preferences.minFollowers,
          lte: campaignRequirements.preferences.maxFollowers
        }
      },
      include: {
        reviews: {
          select: {
            rating: true
          }
        },
        applications: {
          select: {
            status: true,
            createdAt: true
          }
        }
      },
      take: 100 // 성능을 위해 제한
    });

    // 인플루언서 프로필 변환
    const influencerProfiles = influencers.map(influencer => {
      const reviews = influencer.reviews;
      const applications = influencer.applications;
      
      const averageRating = reviews.length > 0 
        ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length 
        : 0;

      const acceptedApplications = applications.filter(app => app.status === 'ACCEPTED').length;
      const acceptanceRate = applications.length > 0 ? acceptedApplications / applications.length : 0;

      const completedCampaigns = applications.filter(app => app.status === 'COMPLETED').length;

      // 평균 응답 시간 계산 (실제로는 더 정교한 계산 필요)
      const responseTime = Math.random() * 12 + 2; // 2-14시간 랜덤

      // 콘텐츠 품질 점수 (실제로는 AI 분석 결과)
      const contentQuality = Math.min(10, Math.max(1, averageRating * 2 + Math.random() * 2));

      return {
        id: influencer.id,
        name: influencer.name,
        followers: influencer.followers,
        engagement: influencer.engagement,
        platform: influencer.platform,
        categories: JSON.parse(influencer.categories || '[]'),
        tags: JSON.parse(influencer.tags || '[]'),
        location: influencer.location,
        priceRange: influencer.priceRange,
        averageRating,
        totalReviews: reviews.length,
        completedCampaigns,
        responseTime,
        acceptanceRate,
        contentQuality,
        audienceDemographics: {
          ageGroups: {
            '18-24': Math.floor(Math.random() * 40) + 20,
            '25-34': Math.floor(Math.random() * 30) + 30,
            '35-44': Math.floor(Math.random() * 20) + 10,
            '45+': Math.floor(Math.random() * 10) + 5
          },
          genders: {
            'female': Math.floor(Math.random() * 40) + 30,
            'male': Math.floor(Math.random() * 40) + 30,
            'other': Math.floor(Math.random() * 10) + 5
          },
          locations: {
            '서울': Math.floor(Math.random() * 30) + 20,
            '경기': Math.floor(Math.random() * 20) + 10,
            '부산': Math.floor(Math.random() * 15) + 5,
            '기타': Math.floor(Math.random() * 20) + 10
          }
        }
      };
    });

    // AI 매칭 실행
    const matches = await matchingEngine.findBestMatches(
      campaignRequirements,
      influencerProfiles,
      limit
    );

    // 결과에 상세 정보 추가
    const enrichedMatches = matches.map(match => {
      const influencer = influencerProfiles.find(inf => inf.id === match.influencerId);
      if (!influencer) return match;

      return {
        ...match,
        influencer: {
          id: influencer.id,
          name: influencer.name,
          followers: influencer.followers,
          engagement: influencer.engagement,
          platform: influencer.platform,
          averageRating: influencer.averageRating,
          location: influencer.location,
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(influencer.name)}&background=3B82F6&color=fff`
        },
        explanation: matchingEngine.generateRecommendationExplanation(match)
      };
    });

    return NextResponse.json({
      campaign: {
        id: campaign.id,
        title: campaign.title,
        budget: campaign.budget
      },
      matches: enrichedMatches,
      totalCandidates: influencerProfiles.length,
      matchingCriteria: campaignRequirements
    });
  } catch (error) {
    console.error('AI 매칭 오류:', error);
    return NextResponse.json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
  }
}
