'use client'

import { useState, useEffect } from 'react'
import { MagnifyingGlassIcon, FunnelIcon, StarIcon, MapPinIcon } from '@heroicons/react/24/outline'
import { StarIcon as StarSolidIcon } from '@heroicons/react/24/solid'

interface Influencer {
  id: string
  name: string
  avatar: string
  followers: number
  engagement: number
  platform: string
  categories: string[]
  location: string
  priceRange: string
  rating: number
  reviews: number
}

export default function InfluencerSearchPage() {
  const [influencers, setInfluencers] = useState<Influencer[]>([])
  const [filters, setFilters] = useState({
    search: '',
    platform: '',
    category: '',
    minFollowers: '',
    maxFollowers: '',
    location: '',
    priceRange: '',
    minRating: '',
  })
  const [showFilters, setShowFilters] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  // Mock data
  useEffect(() => {
    const mockInfluencers: Influencer[] = [
      {
        id: '1',
        name: '김뷰티',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
        followers: 150000,
        engagement: 4.2,
        platform: 'Instagram',
        categories: ['패션/뷰티', '라이프스타일'],
        location: '서울',
        priceRange: '100만원-300만원',
        rating: 4.8,
        reviews: 127
      },
      {
        id: '2',
        name: '푸드블로거맛집',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
        followers: 89000,
        engagement: 6.1,
        platform: 'YouTube',
        categories: ['푸드/레스토랑'],
        location: '부산',
        priceRange: '50만원-150만원',
        rating: 4.9,
        reviews: 89
      },
      {
        id: '3',
        name: '여행러버',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
        followers: 230000,
        engagement: 3.8,
        platform: 'Instagram',
        categories: ['여행/관광', '라이프스타일'],
        location: '제주',
        priceRange: '200만원-500만원',
        rating: 4.7,
        reviews: 156
      },
      {
        id: '4',
        name: '테크리뷰어',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
        followers: 45000,
        engagement: 8.5,
        platform: 'YouTube',
        categories: ['테크/IT'],
        location: '서울',
        priceRange: '30만원-100만원',
        rating: 4.9,
        reviews: 67
      }
    ]
    
    setTimeout(() => {
      setInfluencers(mockInfluencers)
      setIsLoading(false)
    }, 1000)
  }, [])

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const formatFollowers = (count: number) => {
    if (count >= 1000000) {
      return `${(count / 1000000).toFixed(1)}M`
    } else if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}K`
    }
    return count.toString()
  }

  const filteredInfluencers = influencers.filter(influencer => {
    return (
      influencer.name.toLowerCase().includes(filters.search.toLowerCase()) &&
      (!filters.platform || influencer.platform === filters.platform) &&
      (!filters.category || influencer.categories.includes(filters.category)) &&
      (!filters.location || influencer.location === filters.location) &&
      (!filters.minRating || influencer.rating >= parseFloat(filters.minRating))
    )
  })

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">인플루언서를 검색 중...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">인플루언서 찾기</h1>
          <p className="mt-2 text-gray-600">
            캠페인에 최적화된 인플루언서를 찾아보세요
          </p>
        </div>

        {/* Search and Filters */}
        <div className="card mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="인플루언서 이름으로 검색..."
                  className="input-field pl-10"
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                />
              </div>
            </div>
            
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-secondary flex items-center"
            >
              <FunnelIcon className="h-5 w-5 mr-2" />
              필터
            </button>
          </div>

          {showFilters && (
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">플랫폼</label>
                <select
                  className="input-field"
                  value={filters.platform}
                  onChange={(e) => handleFilterChange('platform', e.target.value)}
                >
                  <option value="">전체</option>
                  <option value="Instagram">Instagram</option>
                  <option value="YouTube">YouTube</option>
                  <option value="TikTok">TikTok</option>
                  <option value="Twitter">Twitter</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">카테고리</label>
                <select
                  className="input-field"
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                >
                  <option value="">전체</option>
                  <option value="패션/뷰티">패션/뷰티</option>
                  <option value="푸드/레스토랑">푸드/레스토랑</option>
                  <option value="여행/관광">여행/관광</option>
                  <option value="테크/IT">테크/IT</option>
                  <option value="라이프스타일">라이프스타일</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">지역</label>
                <select
                  className="input-field"
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                >
                  <option value="">전체</option>
                  <option value="서울">서울</option>
                  <option value="부산">부산</option>
                  <option value="제주">제주</option>
                  <option value="기타">기타</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">최소 평점</label>
                <select
                  className="input-field"
                  value={filters.minRating}
                  onChange={(e) => handleFilterChange('minRating', e.target.value)}
                >
                  <option value="">전체</option>
                  <option value="4.5">4.5점 이상</option>
                  <option value="4.0">4.0점 이상</option>
                  <option value="3.5">3.5점 이상</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Results */}
        <div className="mb-4">
          <p className="text-gray-600">
            총 <span className="font-semibold text-gray-900">{filteredInfluencers.length}</span>명의 인플루언서를 찾았습니다
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInfluencers.map((influencer) => (
            <div key={influencer.id} className="card hover:shadow-lg transition-shadow">
              <div className="flex items-start space-x-4">
                <img
                  src={influencer.avatar}
                  alt={influencer.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">
                    {influencer.name}
                  </h3>
                  <div className="flex items-center mt-1">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <StarSolidIcon
                          key={i}
                          className={`h-4 w-4 ${
                            i < Math.floor(influencer.rating)
                              ? 'text-yellow-400'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="ml-2 text-sm text-gray-600">
                      {influencer.rating} ({influencer.reviews}개 리뷰)
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-4 space-y-3">
                <div className="flex items-center text-sm text-gray-600">
                  <MapPinIcon className="h-4 w-4 mr-1" />
                  {influencer.location}
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">팔로워</span>
                  <span className="font-semibold text-gray-900">
                    {formatFollowers(influencer.followers)}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">참여율</span>
                  <span className="font-semibold text-gray-900">
                    {influencer.engagement}%
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">가격대</span>
                  <span className="font-semibold text-gray-900">
                    {influencer.priceRange}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1 mt-3">
                  {influencer.categories.map((category) => (
                    <span
                      key={category}
                      className="px-2 py-1 text-xs bg-primary-100 text-primary-800 rounded-full"
                    >
                      {category}
                    </span>
                  ))}
                </div>

                <div className="flex space-x-2 mt-4">
                  <button className="flex-1 btn-secondary text-sm py-2">
                    프로필 보기
                  </button>
                  <button className="flex-1 btn-primary text-sm py-2">
                    매칭 요청
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredInfluencers.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <MagnifyingGlassIcon className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              검색 결과가 없습니다
            </h3>
            <p className="text-gray-600">
              다른 검색 조건을 시도해보세요
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

