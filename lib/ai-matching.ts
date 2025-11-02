// AI 기반 스마트 매칭 알고리즘

interface InfluencerProfile {
  id: string;
  name: string;
  followers: number;
  engagement: number;
  platform: string;
  categories: string[];
  tags: string[];
  location?: string;
  priceRange?: string;
  averageRating: number;
  totalReviews: number;
  completedCampaigns: number;
  responseTime: number; // 평균 응답 시간 (시간)
  acceptanceRate: number; // 지원 승인률
  contentQuality: number; // 콘텐츠 품질 점수 (1-10)
  audienceDemographics: {
    ageGroups: { [key: string]: number };
    genders: { [key: string]: number };
    locations: { [key: string]: number };
  };
}

interface CampaignRequirements {
  id: string;
  title: string;
  description: string;
  budget: number;
  categories: string[];
  tags: string[];
  targetAudience: {
    ageGroups?: string[];
    genders?: string[];
    locations?: string[];
  };
  contentRequirements: {
    minQuality: number;
    platforms: string[];
    contentTypes: string[];
  };
  timeline: {
    startDate: Date;
    endDate: Date;
    urgency: 'low' | 'medium' | 'high';
  };
  preferences: {
    minFollowers: number;
    maxFollowers: number;
    minEngagement: number;
    minRating: number;
    maxPrice: number;
  };
}

interface MatchingScore {
  influencerId: string;
  totalScore: number;
  breakdown: {
    categoryMatch: number;
    audienceMatch: number;
    budgetMatch: number;
    qualityMatch: number;
    availabilityMatch: number;
    engagementMatch: number;
    ratingMatch: number;
    locationMatch: number;
  };
  reasons: string[];
  confidence: number; // 0-1
}

export class AIMatchingEngine {
  private static instance: AIMatchingEngine;

  public static getInstance(): AIMatchingEngine {
    if (!AIMatchingEngine.instance) {
      AIMatchingEngine.instance = new AIMatchingEngine();
    }
    return AIMatchingEngine.instance;
  }

  /**
   * AI 기반 스마트 매칭
   */
  public async findBestMatches(
    campaign: CampaignRequirements,
    influencers: InfluencerProfile[],
    limit: number = 10
  ): Promise<MatchingScore[]> {
    const scores: MatchingScore[] = [];

    for (const influencer of influencers) {
      const score = await this.calculateMatchingScore(campaign, influencer);
      if (score.totalScore > 0.3) { // 최소 30% 매칭도
        scores.push(score);
      }
    }

    // 점수순으로 정렬하고 상위 N개 반환
    return scores
      .sort((a, b) => b.totalScore - a.totalScore)
      .slice(0, limit);
  }

  /**
   * 개별 인플루언서와 캠페인의 매칭 점수 계산
   */
  private async calculateMatchingScore(
    campaign: CampaignRequirements,
    influencer: InfluencerProfile
  ): Promise<MatchingScore> {
    const breakdown = {
      categoryMatch: this.calculateCategoryMatch(campaign.categories, influencer.categories),
      audienceMatch: this.calculateAudienceMatch(campaign.targetAudience, influencer.audienceDemographics),
      budgetMatch: this.calculateBudgetMatch(campaign.budget, influencer.priceRange),
      qualityMatch: this.calculateQualityMatch(campaign.contentRequirements, influencer),
      availabilityMatch: this.calculateAvailabilityMatch(campaign.timeline, influencer),
      engagementMatch: this.calculateEngagementMatch(campaign.preferences, influencer),
      ratingMatch: this.calculateRatingMatch(campaign.preferences, influencer),
      locationMatch: this.calculateLocationMatch(campaign.targetAudience, influencer.location)
    };

    // 가중치 적용
    const weights = {
      categoryMatch: 0.25,
      audienceMatch: 0.20,
      budgetMatch: 0.15,
      qualityMatch: 0.15,
      availabilityMatch: 0.10,
      engagementMatch: 0.08,
      ratingMatch: 0.05,
      locationMatch: 0.02
    };

    const totalScore = Object.keys(breakdown).reduce((sum, key) => {
      return sum + (breakdown[key as keyof typeof breakdown] * weights[key as keyof typeof weights]);
    }, 0);

    const reasons = this.generateMatchReasons(breakdown, campaign, influencer);
    const confidence = this.calculateConfidence(breakdown, influencer);

    return {
      influencerId: influencer.id,
      totalScore: Math.min(totalScore, 1), // 최대 1로 제한
      breakdown,
      reasons,
      confidence
    };
  }

  /**
   * 카테고리 매칭 점수 계산
   */
  private calculateCategoryMatch(campaignCategories: string[], influencerCategories: string[]): number {
    if (campaignCategories.length === 0 || influencerCategories.length === 0) {
      return 0;
    }

    const intersection = campaignCategories.filter(cat => influencerCategories.includes(cat));
    return intersection.length / Math.max(campaignCategories.length, influencerCategories.length);
  }

  /**
   * 타겟 오디언스 매칭 점수 계산
   */
  private calculateAudienceMatch(
    campaignAudience: CampaignRequirements['targetAudience'],
    influencerDemographics: InfluencerProfile['audienceDemographics']
  ): number {
    let score = 0;
    let factors = 0;

    // 연령대 매칭
    if (campaignAudience.ageGroups && campaignAudience.ageGroups.length > 0) {
      const ageMatch = this.calculateDemographicMatch(
        campaignAudience.ageGroups,
        Object.keys(influencerDemographics.ageGroups)
      );
      score += ageMatch;
      factors++;
    }

    // 성별 매칭
    if (campaignAudience.genders && campaignAudience.genders.length > 0) {
      const genderMatch = this.calculateDemographicMatch(
        campaignAudience.genders,
        Object.keys(influencerDemographics.genders)
      );
      score += genderMatch;
      factors++;
    }

    // 지역 매칭
    if (campaignAudience.locations && campaignAudience.locations.length > 0) {
      const locationMatch = this.calculateDemographicMatch(
        campaignAudience.locations,
        Object.keys(influencerDemographics.locations)
      );
      score += locationMatch;
      factors++;
    }

    return factors > 0 ? score / factors : 0.5; // 기본값 0.5
  }

  /**
   * 인구통계학적 매칭 계산
   */
  private calculateDemographicMatch(target: string[], available: string[]): number {
    const intersection = target.filter(item => available.includes(item));
    return intersection.length / target.length;
  }

  /**
   * 예산 매칭 점수 계산
   */
  private calculateBudgetMatch(campaignBudget: number, influencerPriceRange?: string): number {
    if (!influencerPriceRange) return 0.5; // 가격 정보 없으면 중간값

    // 가격 범위 파싱 (예: "100000-500000" 또는 "500000+")
    const priceMatch = influencerPriceRange.match(/(\d+)-?(\d+)?/);
    if (!priceMatch) return 0.5;

    const minPrice = parseInt(priceMatch[1]);
    const maxPrice = priceMatch[2] ? parseInt(priceMatch[2]) : minPrice * 2;

    if (campaignBudget >= minPrice && campaignBudget <= maxPrice) {
      return 1.0; // 예산 범위 내
    } else if (campaignBudget < minPrice) {
      return Math.max(0, 1 - (minPrice - campaignBudget) / campaignBudget); // 예산 부족
    } else {
      return Math.max(0, 1 - (campaignBudget - maxPrice) / campaignBudget); // 예산 초과
    }
  }

  /**
   * 콘텐츠 품질 매칭 점수 계산
   */
  private calculateQualityMatch(
    contentRequirements: CampaignRequirements['contentRequirements'],
    influencer: InfluencerProfile
  ): number {
    const qualityScore = influencer.contentQuality / 10; // 1-10을 0-1로 변환
    const minQuality = contentRequirements.minQuality / 10;

    if (qualityScore >= minQuality) {
      return 1.0;
    } else {
      return qualityScore / minQuality;
    }
  }

  /**
   * 가용성 매칭 점수 계산
   */
  private calculateAvailabilityMatch(
    timeline: CampaignRequirements['timeline'],
    influencer: InfluencerProfile
  ): number {
    // 응답 시간 기반 가용성 계산
    const responseTimeScore = Math.max(0, 1 - influencer.responseTime / 24); // 24시간 내 응답 시 1점

    // 긴급도에 따른 가중치
    const urgencyWeight = {
      low: 0.5,
      medium: 0.7,
      high: 1.0
    };

    return responseTimeScore * urgencyWeight[timeline.urgency];
  }

  /**
   * 참여도 매칭 점수 계산
   */
  private calculateEngagementMatch(
    preferences: CampaignRequirements['preferences'],
    influencer: InfluencerProfile
  ): number {
    const engagementRate = influencer.engagement;
    const minEngagement = preferences.minEngagement;

    if (engagementRate >= minEngagement) {
      return 1.0;
    } else {
      return engagementRate / minEngagement;
    }
  }

  /**
   * 평점 매칭 점수 계산
   */
  private calculateRatingMatch(
    preferences: CampaignRequirements['preferences'],
    influencer: InfluencerProfile
  ): number {
    const rating = influencer.averageRating;
    const minRating = preferences.minRating;

    if (rating >= minRating) {
      return 1.0;
    } else {
      return rating / minRating;
    }
  }

  /**
   * 위치 매칭 점수 계산
   */
  private calculateLocationMatch(
    targetAudience: CampaignRequirements['targetAudience'],
    influencerLocation?: string
  ): number {
    if (!targetAudience.locations || targetAudience.locations.length === 0 || !influencerLocation) {
      return 0.5; // 위치 정보 없으면 중간값
    }

    // 간단한 위치 매칭 (실제로는 더 정교한 지리적 매칭 필요)
    const locationMatch = targetAudience.locations.some(location => 
      influencerLocation.toLowerCase().includes(location.toLowerCase())
    );

    return locationMatch ? 1.0 : 0.3;
  }

  /**
   * 매칭 이유 생성
   */
  private generateMatchReasons(
    breakdown: MatchingScore['breakdown'],
    campaign: CampaignRequirements,
    influencer: InfluencerProfile
  ): string[] {
    const reasons: string[] = [];

    if (breakdown.categoryMatch > 0.8) {
      reasons.push('카테고리가 완벽하게 일치합니다');
    } else if (breakdown.categoryMatch > 0.5) {
      reasons.push('카테고리가 부분적으로 일치합니다');
    }

    if (breakdown.audienceMatch > 0.8) {
      reasons.push('타겟 오디언스가 잘 맞습니다');
    }

    if (breakdown.budgetMatch > 0.9) {
      reasons.push('예산 범위가 적합합니다');
    }

    if (breakdown.qualityMatch > 0.8) {
      reasons.push('콘텐츠 품질이 우수합니다');
    }

    if (breakdown.ratingMatch > 0.8) {
      reasons.push('높은 평점을 받고 있습니다');
    }

    if (influencer.completedCampaigns > 10) {
      reasons.push('풍부한 캠페인 경험이 있습니다');
    }

    if (influencer.acceptanceRate > 0.8) {
      reasons.push('높은 지원 승인률을 보입니다');
    }

    return reasons;
  }

  /**
   * 매칭 신뢰도 계산
   */
  private calculateConfidence(
    breakdown: MatchingScore['breakdown'],
    influencer: InfluencerProfile
  ): number {
    // 데이터 완성도 기반 신뢰도
    let dataCompleteness = 0;
    let dataFactors = 0;

    if (influencer.followers > 0) dataCompleteness += 1; dataFactors++;
    if (influencer.engagement > 0) dataCompleteness += 1; dataFactors++;
    if (influencer.averageRating > 0) dataCompleteness += 1; dataFactors++;
    if (influencer.totalReviews > 0) dataCompleteness += 1; dataFactors++;
    if (influencer.audienceDemographics.ageGroups && Object.keys(influencer.audienceDemographics.ageGroups).length > 0) {
      dataCompleteness += 1; dataFactors++;
    }

    const completenessScore = dataFactors > 0 ? dataCompleteness / dataFactors : 0.5;

    // 매칭 점수의 일관성
    const scores = Object.values(breakdown);
    const avgScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;
    const variance = scores.reduce((sum, score) => sum + Math.pow(score - avgScore, 2), 0) / scores.length;
    const consistencyScore = Math.max(0, 1 - variance);

    return (completenessScore + consistencyScore) / 2;
  }

  /**
   * 추천 이유 생성 (사용자에게 보여줄 설명)
   */
  public generateRecommendationExplanation(score: MatchingScore): string {
    const { totalScore, breakdown, reasons } = score;
    
    let explanation = `이 인플루언서는 ${Math.round(totalScore * 100)}% 매칭도를 보입니다. `;
    
    if (reasons.length > 0) {
      explanation += `주요 이유: ${reasons.slice(0, 3).join(', ')}`;
    }

    // 약점이 있다면 개선 제안
    const weaknesses = Object.entries(breakdown)
      .filter(([_, score]) => score < 0.5)
      .map(([key, _]) => key);

    if (weaknesses.length > 0) {
      explanation += ` 다만 ${weaknesses.join(', ')} 부분에서 개선이 필요할 수 있습니다.`;
    }

    return explanation;
  }
}
