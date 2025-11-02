'use client';

import { useState } from 'react';
import { Search, Filter, X, MapPin, Users, DollarSign, Star, Calendar } from 'lucide-react';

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

interface AdvancedSearchProps {
  onSearch: (filters: SearchFilters) => void;
  onClear: () => void;
  initialFilters?: Partial<SearchFilters>;
}

export default function AdvancedSearch({ onSearch, onClear, initialFilters = {} }: AdvancedSearchProps) {
  const [isExpanded, setIsExpanded] = useState(false);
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
    sortOrder: 'desc',
    ...initialFilters
  });

  const categories = [
    '패션/뷰티', '푸드/레스토랑', '여행/관광', '테크/IT', '건강/피트니스',
    '교육/학습', '게임/엔터테인먼트', '라이프스타일', '부모/육아', '기타'
  ];

  const platforms = [
    'Instagram', 'YouTube', 'TikTok', 'Twitter', 'Facebook', 'Blog', 'Other'
  ];

  const handleFilterChange = (key: keyof SearchFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(filters);
  };

  const handleClear = () => {
    const clearedFilters: SearchFilters = {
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
    };
    setFilters(clearedFilters);
    onClear();
  };

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K`;
    }
    return num.toString();
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      {/* 기본 검색 */}
      <div className="mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="인플루언서나 캠페인을 검색하세요..."
            value={filters.query}
            onChange={(e) => handleFilterChange('query', e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* 고급 필터 토글 */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
        >
          <Filter className="w-5 h-5" />
          <span className="font-medium">고급 필터</span>
        </button>
        
        <div className="flex space-x-2">
          <button
            onClick={handleClear}
            className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-md hover:bg-gray-50"
          >
            초기화
          </button>
          <button
            onClick={handleSubmit}
            className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            검색
          </button>
        </div>
      </div>

      {/* 고급 필터 */}
      {isExpanded && (
        <div className="space-y-6 border-t pt-6">
          {/* 카테고리 및 플랫폼 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                카테고리
              </label>
              <select
                value={filters.category}
                onChange={(e) => handleFilterChange('category', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">전체 카테고리</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                플랫폼
              </label>
              <select
                value={filters.platform}
                onChange={(e) => handleFilterChange('platform', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="">전체 플랫폼</option>
                {platforms.map(platform => (
                  <option key={platform} value={platform}>{platform}</option>
                ))}
              </select>
            </div>
          </div>

          {/* 팔로워 수 범위 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              팔로워 수
            </label>
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <input
                  type="number"
                  placeholder="최소"
                  value={filters.minFollowers || ''}
                  onChange={(e) => handleFilterChange('minFollowers', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <span className="text-gray-500">~</span>
              <div className="flex-1">
                <input
                  type="number"
                  placeholder="최대"
                  value={filters.maxFollowers === 10000000 ? '' : filters.maxFollowers}
                  onChange={(e) => handleFilterChange('maxFollowers', parseInt(e.target.value) || 10000000)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>{formatNumber(filters.minFollowers)}</span>
              <span>{formatNumber(filters.maxFollowers)}</span>
            </div>
          </div>

          {/* 예산 범위 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              예산 범위 (원)
            </label>
            <div className="flex items-center space-x-4">
              <div className="flex-1">
                <input
                  type="number"
                  placeholder="최소"
                  value={filters.minBudget || ''}
                  onChange={(e) => handleFilterChange('minBudget', parseInt(e.target.value) || 0)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <span className="text-gray-500">~</span>
              <div className="flex-1">
                <input
                  type="number"
                  placeholder="최대"
                  value={filters.maxBudget === 100000000 ? '' : filters.maxBudget}
                  onChange={(e) => handleFilterChange('maxBudget', parseInt(e.target.value) || 100000000)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* 평점 및 위치 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                최소 평점
              </label>
              <div className="flex space-x-1">
                {[1, 2, 3, 4, 5].map((rating) => (
                  <button
                    key={rating}
                    type="button"
                    onClick={() => handleFilterChange('minRating', rating)}
                    className={`w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                      filters.minRating >= rating
                        ? 'border-yellow-400 bg-yellow-50 text-yellow-600'
                        : 'border-gray-300 text-gray-400 hover:border-gray-400'
                    }`}
                  >
                    <Star className="w-4 h-4" fill="currentColor" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                위치
              </label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="서울, 부산, 경기..."
                  value={filters.location}
                  onChange={(e) => handleFilterChange('location', e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* 정렬 옵션 */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              정렬 기준
            </label>
            <div className="flex space-x-4">
              <select
                value={filters.sortBy}
                onChange={(e) => handleFilterChange('sortBy', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="relevance">관련성</option>
                <option value="followers">팔로워 수</option>
                <option value="rating">평점</option>
                <option value="price">가격</option>
                <option value="date">최신순</option>
              </select>
              
              <select
                value={filters.sortOrder}
                onChange={(e) => handleFilterChange('sortOrder', e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="desc">내림차순</option>
                <option value="asc">오름차순</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
