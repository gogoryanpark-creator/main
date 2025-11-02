'use client';

import { useState, useEffect } from 'react';
import { Star, Users, TrendingUp, MapPin, Clock, CheckCircle, Info } from 'lucide-react';

interface MatchingResult {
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
  confidence: number;
  influencer: {
    id: string;
    name: string;
    followers: number;
    engagement: number;
    platform: string;
    averageRating: number;
    location?: string;
    avatar: string;
  };
  explanation: string;
}

interface SmartMatchingResultsProps {
  campaignId: string;
  onInfluencerSelect: (influencerId: string) => void;
}

export default function SmartMatchingResults({ campaignId, onInfluencerSelect }: SmartMatchingResultsProps) {
  const [matches, setMatches] = useState<MatchingResult[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedMatch, setSelectedMatch] = useState<string | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    loadMatchingResults();
  }, [campaignId]);

  const loadMatchingResults = async () => {
    try {
      setLoading(true);
      const response = await fetch('/api/ai-matching', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          campaignId,
          limit: 20,
          preferences: {
            minFollowers: 1000,
            minEngagement: 2.0,
            minRating: 3.0
          }
        })
      });

      if (response.ok) {
        const data = await response.json();
        setMatches(data.matches);
      }
    } catch (error) {
      console.error('AI 매칭 결과 로딩 오류:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const getScoreColor = (score: number) => {
    if (score >= 0.8) return 'text-green-600 bg-green-100';
    if (score >= 0.6) return 'text-yellow-600 bg-yellow-100';
    if (score >= 0.4) return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };

  const getScoreText = (score: number) => {
    if (score >= 0.9) return '완벽';
    if (score >= 0.8) return '매우 좋음';
    if (score >= 0.6) return '좋음';
    if (score >= 0.4) return '보통';
    return '낮음';
  };

  const renderStars = (rating: number) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`w-4 h-4 ${
              star <= rating ? 'text-yellow-400' : 'text-gray-300'
            }`}
            fill={star <= rating ? 'currentColor' : 'none'}
          />
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg p-8 shadow-sm border">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">AI가 최적의 매칭을 찾고 있습니다...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 헤더 */}
      <div className="bg-white rounded-lg p-6 shadow-sm border">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-semibold text-gray-900">AI 스마트 매칭 결과</h2>
            <p className="text-gray-600 mt-1">
              {matches.length}명의 인플루언서 중 최적의 매칭을 찾았습니다
            </p>
          </div>
          <button
            onClick={() => setShowDetails(!showDetails)}
            className="flex items-center space-x-2 px-4 py-2 text-blue-600 hover:text-blue-800 border border-blue-200 rounded-md hover:bg-blue-50"
          >
            <Info className="w-4 h-4" />
            <span>상세 분석</span>
          </button>
        </div>
      </div>

      {/* 매칭 결과 목록 */}
      <div className="space-y-4">
        {matches.map((match, index) => (
          <div
            key={match.influencerId}
            className={`bg-white rounded-lg shadow-sm border p-6 transition-all hover:shadow-md ${
              selectedMatch === match.influencerId ? 'ring-2 ring-blue-500' : ''
            }`}
          >
            <div className="flex items-start space-x-4">
              {/* 순위 */}
              <div className="flex-shrink-0">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                  index < 3 ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-600'
                }`}>
                  {index + 1}
                </div>
              </div>

              {/* 인플루언서 정보 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <img
                      src={match.influencer.avatar}
                      alt={match.influencer.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900">
                        {match.influencer.name}
                      </h3>
                      <div className="flex items-center space-x-4 mt-1">
                        <div className="flex items-center space-x-1 text-sm text-gray-600">
                          <Users className="w-4 h-4" />
                          <span>{formatNumber(match.influencer.followers)}</span>
                        </div>
                        <div className="flex items-center space-x-1 text-sm text-gray-600">
                          <TrendingUp className="w-4 h-4" />
                          <span>{match.influencer.engagement}%</span>
                        </div>
                        <div className="flex items-center space-x-1 text-sm text-gray-600">
                          <span>{match.influencer.platform}</span>
                        </div>
                        {match.influencer.location && (
                          <div className="flex items-center space-x-1 text-sm text-gray-600">
                            <MapPin className="w-4 h-4" />
                            <span>{match.influencer.location}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex items-center space-x-2 mt-2">
                        {renderStars(match.influencer.averageRating)}
                        <span className="text-sm text-gray-600">
                          {match.influencer.averageRating.toFixed(1)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 매칭 점수 */}
                  <div className="text-right">
                    <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getScoreColor(match.totalScore)}`}>
                      {Math.round(match.totalScore * 100)}% 매칭
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {getScoreText(match.totalScore)}
                    </p>
                    <div className="flex items-center space-x-1 mt-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-xs text-gray-500">
                        {Math.round(match.confidence * 100)}% 신뢰도
                      </span>
                    </div>
                  </div>
                </div>

                {/* 매칭 이유 */}
                <div className="mt-4">
                  <p className="text-sm text-gray-700 mb-2">{match.explanation}</p>
                  <div className="flex flex-wrap gap-2">
                    {match.reasons.slice(0, 3).map((reason, reasonIndex) => (
                      <span
                        key={reasonIndex}
                        className="inline-flex items-center px-2 py-1 rounded-full text-xs bg-green-100 text-green-800"
                      >
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {reason}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 상세 분석 (토글) */}
                {showDetails && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="text-sm font-medium text-gray-900 mb-3">상세 매칭 분석</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {Object.entries(match.breakdown).map(([key, score]) => (
                        <div key={key} className="text-center">
                          <div className="text-xs text-gray-600 mb-1">
                            {key === 'categoryMatch' && '카테고리'}
                            {key === 'audienceMatch' && '오디언스'}
                            {key === 'budgetMatch' && '예산'}
                            {key === 'qualityMatch' && '품질'}
                            {key === 'availabilityMatch' && '가용성'}
                            {key === 'engagementMatch' && '참여도'}
                            {key === 'ratingMatch' && '평점'}
                            {key === 'locationMatch' && '위치'}
                          </div>
                          <div className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center text-sm font-bold ${getScoreColor(score)}`}>
                            {Math.round(score * 100)}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 액션 버튼 */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center space-x-2 text-sm text-gray-500">
                    <Clock className="w-4 h-4" />
                    <span>AI 추천</span>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => setSelectedMatch(match.influencerId)}
                      className="px-4 py-2 text-sm text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50"
                    >
                      자세히 보기
                    </button>
                    <button
                      onClick={() => onInfluencerSelect(match.influencerId)}
                      className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
                    >
                      선택하기
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {matches.length === 0 && (
        <div className="bg-white rounded-lg p-8 shadow-sm border text-center">
          <Users className="w-12 h-12 mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">매칭 결과가 없습니다</h3>
          <p className="text-gray-600">조건을 조정해서 다시 시도해보세요.</p>
        </div>
      )}
    </div>
  );
}
