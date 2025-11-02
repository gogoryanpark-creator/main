// Smart matching algorithm for connecting agencies with influencers
export interface Campaign {
  id: string
  title: string
  description: string
  budget: number
  categories: string[]
  tags: string[]
  requirements?: string
  deliverables?: string
  startDate: Date
  endDate: Date
}

export interface Influencer {
  id: string
  name: string
  followers: number
  engagement: number
  platform: string
  categories: string[]
  tags: string[]
  location?: string
  priceRange?: string
  rating: number
  reviews: number
}

export interface MatchScore {
  influencerId: string
  score: number
  reasons: string[]
  compatibility: {
    category: number
    engagement: number
    budget: number
    location: number
    rating: number
  }
}

export class SmartMatchingAlgorithm {
  private readonly weights = {
    category: 0.3,      // 카테고리 일치도
    engagement: 0.25,   // 참여율
    budget: 0.2,        // 예산 적합성
    location: 0.15,     // 지역 일치도
    rating: 0.1         // 평점
  }

  /**
   * 캠페인과 인플루언서 간의 매칭 점수를 계산합니다
   */
  calculateMatchScore(campaign: Campaign, influencer: Influencer): MatchScore {
    const compatibility = this.calculateCompatibility(campaign, influencer)
    const score = this.calculateWeightedScore(compatibility)
    const reasons = this.generateReasons(campaign, influencer, compatibility)

    return {
      influencerId: influencer.id,
      score,
      reasons,
      compatibility
    }
  }

  /**
   * 여러 인플루언서와의 매칭 점수를 계산하고 정렬합니다
   */
  findBestMatches(campaign: Campaign, influencers: Influencer[], limit: number = 10): MatchScore[] {
    const matches = influencers.map(influencer => 
      this.calculateMatchScore(campaign, influencer)
    )

    return matches
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
  }

  private calculateCompatibility(campaign: Campaign, influencer: Influencer) {
    return {
      category: this.calculateCategoryMatch(campaign.categories, influencer.categories),
      engagement: this.calculateEngagementScore(influencer.engagement),
      budget: this.calculateBudgetCompatibility(campaign.budget, influencer.priceRange),
      location: this.calculateLocationMatch(campaign, influencer),
      rating: this.calculateRatingScore(influencer.rating)
    }
  }

  private calculateWeightedScore(compatibility: any): number {
    return Object.entries(compatibility).reduce((total, [key, value]) => {
      return total + (value as number) * (this.weights as any)[key]
    }, 0) * 100
  }

  private calculateCategoryMatch(campaignCategories: string[], influencerCategories: string[]): number {
    if (campaignCategories.length === 0 || influencerCategories.length === 0) {
      return 0.5 // 기본값
    }

    const matches = campaignCategories.filter(cat => 
      influencerCategories.includes(cat)
    ).length

    return matches / Math.max(campaignCategories.length, influencerCategories.length)
  }

  private calculateEngagementScore(engagement: number): number {
    // 참여율이 높을수록 좋은 점수
    // 1-2%: 0.3, 2-4%: 0.6, 4-6%: 0.8, 6%+: 1.0
    if (engagement >= 6) return 1.0
    if (engagement >= 4) return 0.8
    if (engagement >= 2) return 0.6
    return 0.3
  }

  private calculateBudgetCompatibility(campaignBudget: number, influencerPriceRange?: string): number {
    if (!influencerPriceRange) return 0.5

    // 가격대 파싱 (예: "100만원-300만원")
    const priceMatch = influencerPriceRange.match(/(\d+)만원-(\d+)만원/)
    if (!priceMatch) return 0.5

    const minPrice = parseInt(priceMatch[1]) * 10000
    const maxPrice = parseInt(priceMatch[2]) * 10000
    const avgPrice = (minPrice + maxPrice) / 2

    // 예산이 평균 가격의 80-120% 범위에 있으면 높은 점수
    const budgetRatio = campaignBudget / avgPrice
    if (budgetRatio >= 0.8 && budgetRatio <= 1.2) return 1.0
    if (budgetRatio >= 0.6 && budgetRatio <= 1.4) return 0.8
    if (budgetRatio >= 0.4 && budgetRatio <= 1.6) return 0.6
    return 0.3
  }

  private calculateLocationMatch(campaign: Campaign, influencer: Influencer): number {
    // 지역 정보가 없으면 중립 점수
    if (!influencer.location) return 0.5

    // 캠페인에 지역 요구사항이 있는지 확인 (requirements에서 파싱)
    const locationKeywords = ['서울', '부산', '제주', '경기', '인천', '대구', '광주', '대전', '울산']
    const campaignLocation = locationKeywords.find(loc => 
      campaign.requirements?.includes(loc) || campaign.description.includes(loc)
    )

    if (!campaignLocation) return 0.5 // 지역 요구사항이 없으면 중립

    return influencer.location.includes(campaignLocation) ? 1.0 : 0.2
  }

  private calculateRatingScore(rating: number): number {
    // 평점이 높을수록 좋은 점수
    if (rating >= 4.8) return 1.0
    if (rating >= 4.5) return 0.8
    if (rating >= 4.0) return 0.6
    if (rating >= 3.5) return 0.4
    return 0.2
  }

  private generateReasons(campaign: Campaign, influencer: Influencer, compatibility: any): string[] {
    const reasons: string[] = []

    if (compatibility.category >= 0.8) {
      reasons.push('카테고리가 완벽하게 일치합니다')
    } else if (compatibility.category >= 0.5) {
      reasons.push('카테고리가 부분적으로 일치합니다')
    }

    if (compatibility.engagement >= 0.8) {
      reasons.push('높은 참여율을 보입니다')
    }

    if (compatibility.budget >= 0.8) {
      reasons.push('예산에 적합한 가격대입니다')
    }

    if (compatibility.location >= 0.8) {
      reasons.push('지역이 일치합니다')
    }

    if (compatibility.rating >= 0.8) {
      reasons.push('높은 평점을 받고 있습니다')
    }

    if (reasons.length === 0) {
      reasons.push('기본적인 매칭 조건을 만족합니다')
    }

    return reasons
  }

  /**
   * 캠페인 요구사항을 분석하여 추천 인플루언서를 찾습니다
   */
  analyzeCampaignRequirements(campaign: Campaign): {
    recommendedFollowers: { min: number; max: number }
    recommendedEngagement: { min: number }
    recommendedCategories: string[]
    priorityFactors: string[]
  } {
    const budget = campaign.budget
    const description = campaign.description.toLowerCase()
    const requirements = campaign.requirements?.toLowerCase() || ''

    // 예산에 따른 팔로워 수 추천
    let recommendedFollowers = { min: 10000, max: 100000 }
    if (budget >= 5000000) {
      recommendedFollowers = { min: 100000, max: 1000000 }
    } else if (budget >= 2000000) {
      recommendedFollowers = { min: 50000, max: 500000 }
    } else if (budget >= 1000000) {
      recommendedFollowers = { min: 20000, max: 200000 }
    }

    // 참여율 추천 (기본값)
    const recommendedEngagement = { min: 3.0 }

    // 카테고리 추천
    const recommendedCategories = [...campaign.categories]

    // 우선순위 요소 분석
    const priorityFactors: string[] = []
    if (description.includes('브랜드') || description.includes('제품')) {
      priorityFactors.push('브랜드 경험')
    }
    if (description.includes('리뷰') || description.includes('후기')) {
      priorityFactors.push('솔직한 리뷰')
    }
    if (description.includes('스타일') || description.includes('패션')) {
      priorityFactors.push('스타일링 능력')
    }
    if (description.includes('영상') || description.includes('콘텐츠')) {
      priorityFactors.push('영상 제작 능력')
    }

    return {
      recommendedFollowers,
      recommendedEngagement,
      recommendedCategories,
      priorityFactors
    }
  }
}

// 사용 예시
export const matchingAlgorithm = new SmartMatchingAlgorithm()

