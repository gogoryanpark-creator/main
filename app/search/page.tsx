'use client';

import { useState, useEffect } from 'react';
import { Search, Filter, Users, DollarSign, Star, MapPin, Calendar } from 'lucide-react';
import AdvancedSearch from '@/components/search/AdvancedSearch';
import { useI18n } from '@/components/providers/I18nProvider';

interface SearchFilters {
  query: string;
  category: string;
  platform: string;
  minFollowers: number;
  maxFollowers: number;
  minBudget: number;
  maxBudget: number;
  minRating: number;
  location: string;
  sortBy: 'relevance' | 'followers' | 'rating' | 'price' | 'date';
  sortOrder: 'asc' | 'desc';
}

interface Influencer {
  id: string;
  name: string;
  bio: string | null;
  avatar: string | null;
  followers: number;
  engagement: number;
  platform: string;
  categories: string;
  tags: string;
  location: string | null;
  priceRange: string | null;
  averageRating: number;
  totalReviews: number;
  acceptedApplications: number;
  createdAt: string;
}

interface Campaign {
  id: string;
  title: string;
  description: string;
  budget: number;
  startDate: string;
  endDate: string;
  status: string;
  categories: string;
  tags: string;
  averageRating: number;
  totalReviews: number;
  totalApplications: number;
  acceptedApplications: number;
  averageFollowers: number;
  agency: {
    companyName: string;
  };
  createdAt: string;
}

export default function SearchPage() {
  const { t } = useI18n();
  const [activeTab, setActiveTab] = useState<'influencers' | 'campaigns'>('influencers');
  const [influencers, setInfluencers] = useState<Influencer[]>([]);
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState<SearchFilters>({
    query: '',
    category: '',
    platform: '',
    minFollowers: 0,
    maxFollowers: 10000000,
    minBudget: 0,
    maxBudget: 100000000,
    minRating: 0,
    location: '',
    sortBy: 'relevance',
    sortOrder: 'desc'
  });

  useEffect(() => {
    if (filters.query || filters.category || filters.platform) {
      handleSearch(filters);
    }
  }, []);

  const handleSearch = async (searchFilters: SearchFilters) => {
    setLoading(true);
    setFilters(searchFilters);

    try {
      if (activeTab === 'influencers') {
        const response = await fetch('/api/search/influencers?' + new URLSearchParams({
          query: searchFilters.query,
          category: searchFilters.category,
          platform: searchFilters.platform,
          minFollowers: searchFilters.minFollowers.toString(),
          maxFollowers: searchFilters.maxFollowers.toString(),
          minRating: searchFilters.minRating.toString(),
          location: searchFilters.location,
          sortBy: searchFilters.sortBy,
          sortOrder: searchFilters.sortOrder
        }));

        if (response.ok) {
          const data = await response.json();
          setInfluencers(data.influencers);
        }
      } else {
        const response = await fetch('/api/search/campaigns?' + new URLSearchParams({
          query: searchFilters.query,
          category: searchFilters.category,
          minBudget: searchFilters.minBudget.toString(),
          maxBudget: searchFilters.maxBudget.toString(),
          sortBy: searchFilters.sortBy,
          sortOrder: searchFilters.sortOrder
        }));

        if (response.ok) {
          const data = await response.json();
          setCampaigns(data.campaigns);
        }
      }
    } catch (error) {
      console.error('검색 오류:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setInfluencers([]);
    setCampaigns([]);
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW'
    }).format(amount);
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

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {/* 헤더 */}
        <div className="mb-6 sm:mb-8">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{t('search.title')}</h1>
          <p className="mt-2 text-sm sm:text-base text-gray-600">{t('search.subtitle')}</p>
        </div>

        {/* 탭 */}
        <div className="mb-4 sm:mb-6">
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-4 sm:space-x-8 overflow-x-auto">
              <button
                onClick={() => setActiveTab('influencers')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'influencers'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <Users className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2" />
                {t('search.tab.influencers')}
              </button>
              <button
                onClick={() => setActiveTab('campaigns')}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === 'campaigns'
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                <DollarSign className="w-4 h-4 sm:w-5 sm:h-5 inline mr-2" />
                {t('search.tab.campaigns')}
              </button>
            </nav>
          </div>
        </div>

        {/* 검색 폼 */}
        <AdvancedSearch
          onSearch={handleSearch}
          onClear={handleClear}
          initialFilters={filters}
        />

        {/* 검색 결과 */}
        <div className="mt-6 sm:mt-8">
          {loading ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">검색 중...</p>
            </div>
          ) : activeTab === 'influencers' ? (
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                {t('search.results.influencers')} ({influencers.length}{t('common.countSuffix')})
              </h2>
              
              {influencers.length === 0 ? (
                <div className="text-center py-12">
                  <Users className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-500">{t('common.empty')}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {influencers.map((influencer) => (
                    <div key={influencer.id} className="bg-white rounded-lg shadow-sm border p-4 sm:p-6 hover:shadow-md transition-shadow">
                      <div className="flex items-start space-x-4">
                        <div className="flex-shrink-0">
                          {influencer.avatar ? (
                            <img
                              src={influencer.avatar}
                              alt={influencer.name}
                              className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
                            />
                          ) : (
                            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-300 rounded-full flex items-center justify-center">
                              <span className="text-base sm:text-lg font-medium text-gray-600">
                                {influencer.name.charAt(0)}
                              </span>
                            </div>
                          )}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <h3 className="text-base sm:text-lg font-semibold text-gray-900 truncate">
                            {influencer.name}
                          </h3>
                          <p className="text-xs sm:text-sm text-gray-600 mb-2">
                            {influencer.platform} • {formatNumber(influencer.followers)} 팔로워
                          </p>
                          
                          {influencer.bio && (
                            <p className="text-sm text-gray-700 mb-2 sm:mb-3 line-clamp-2">
                              {influencer.bio}
                            </p>
                          )}
                          
                          <div className="flex items-center space-x-3 sm:space-x-4 text-xs sm:text-sm text-gray-500">
                            {influencer.averageRating > 0 && (
                              <div className="flex items-center space-x-1">
                                {renderStars(Math.round(influencer.averageRating))}
                                <span>{influencer.averageRating}</span>
                                <span>({influencer.totalReviews})</span>
                              </div>
                            )}
                            
                            {influencer.location && (
                              <div className="flex items-center space-x-1">
                                <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                                <span>{influencer.location}</span>
                              </div>
                            )}
                          </div>
                          
                          <div className="mt-2 sm:mt-3 flex justify-between items-center">
                            <span className="text-xs sm:text-sm text-gray-500">
                              {influencer.acceptedApplications}개 캠페인 완료
                            </span>
                            <button className="px-3 py-2 sm:px-4 sm:py-2 bg-blue-600 text-white text-xs sm:text-sm rounded-md hover:bg-blue-700">
                              {t('search.actions.viewProfile')}
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-4 sm:space-y-6">
              <h2 className="text-lg sm:text-xl font-semibold text-gray-900">
                {t('search.results.campaigns')} ({campaigns.length}{t('common.countSuffix')})
              </h2>
              
              {campaigns.length === 0 ? (
                <div className="text-center py-12">
                  <DollarSign className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-500">{t('common.empty')}</p>
                </div>
              ) : (
                <div className="space-y-3 sm:space-y-4">
                  {campaigns.map((campaign) => (
                    <div key={campaign.id} className="bg-white rounded-lg shadow-sm border p-4 sm:p-6 hover:shadow-md transition-shadow">
                      <div className="flex justify-between items-start mb-3 sm:mb-4">
                        <div>
                          <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-1 sm:mb-2">
                            {campaign.title}
                          </h3>
                          <p className="text-xs sm:text-sm text-gray-600 mb-1 sm:mb-2">
                            {campaign.agency.companyName}
                          </p>
                          <p className="text-gray-700 line-clamp-2">
                            {campaign.description}
                          </p>
                        </div>
                        
                        <div className="text-right">
                          <p className="text-xl sm:text-2xl font-bold text-blue-600">
                            {formatCurrency(campaign.budget)}
                          </p>
                          <p className="text-sm text-gray-500">{t('search.campaign.budget')}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3 sm:space-x-6 text-xs sm:text-sm text-gray-500">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />
                            <span>
                              {new Date(campaign.startDate).toLocaleDateString('ko-KR')} - 
                              {new Date(campaign.endDate).toLocaleDateString('ko-KR')}
                            </span>
                          </div>
                          
                          {campaign.averageRating > 0 && (
                            <div className="flex items-center space-x-1">
                              {renderStars(Math.round(campaign.averageRating))}
                              <span>{campaign.averageRating}</span>
                            </div>
                          )}
                          
                          <span className="hidden xs:inline">{campaign.totalApplications}{t('search.campaign.applications')}</span>
                        </div>
                        
                        <div className="flex space-x-2">
                          <span className={`px-3 py-1 text-xs font-medium rounded-full ${
                            campaign.status === 'ACTIVE' 
                              ? 'bg-green-100 text-green-800'
                              : campaign.status === 'COMPLETED'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-gray-100 text-gray-800'
                          }`}>
                            {campaign.status === 'ACTIVE' ? t('search.campaign.status.active') : 
                             campaign.status === 'COMPLETED' ? t('search.campaign.status.completed') : campaign.status}
                          </span>
                          <button className="px-3 py-2 sm:px-4 sm:py-2 bg-blue-600 text-white text-xs sm:text-sm rounded-md hover:bg-blue-700">
                            {t('search.actions.viewDetails')}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
