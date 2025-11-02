'use client'

import { useState } from 'react'
import { PhotoIcon, PlusIcon, TrashIcon } from '@heroicons/react/24/outline'
import FileUploader from '@/components/upload/FileUploader'

export default function InfluencerProfilePage() {
  const [formData, setFormData] = useState({
    name: '김인플루언서',
    bio: '패션과 뷰티에 관심이 많은 인플루언서입니다. 자연스러운 스타일링과 솔직한 리뷰로 팔로워들과 소통하고 있습니다.',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
    followers: 150000,
    engagement: 4.2,
    platform: 'Instagram',
    categories: ['패션/뷰티', '라이프스타일'],
    tags: ['자연스러운', '솔직한', '스타일링'],
    location: '서울',
    priceRange: '100만원-300만원',
  })
  const [portfolioItems, setPortfolioItems] = useState([
    {
      id: '1',
      title: '봄 신상 코디',
      description: '2024년 봄 신상 아이템으로 완성한 데일리 룩',
      imageUrl: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=400&h=400&fit=crop',
      platform: 'Instagram',
      metrics: { likes: 12500, comments: 890, shares: 234 }
    },
    {
      id: '2',
      title: '새로운 화장품 리뷰',
      description: '최신 출시된 파운데이션 사용 후기',
      imageUrl: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=400&fit=crop',
      platform: 'Instagram',
      metrics: { likes: 8900, comments: 567, shares: 123 }
    }
  ])
  const [isLoading, setIsLoading] = useState(false)

  const categories = [
    '패션/뷰티', '푸드/레스토랑', '여행/관광', '테크/IT', '스포츠/피트니스',
    '라이프스타일', '육아/교육', '게임/엔터테인먼트', '자동차', '부동산'
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // TODO: Implement profile update logic
    console.log('Profile update:', formData)
    
    setTimeout(() => {
      setIsLoading(false)
    }, 1000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleCategoryToggle = (category: string) => {
    setFormData(prev => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter(c => c !== category)
        : [...prev.categories, category]
    }))
  }

  const handleTagAdd = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      const input = e.target as HTMLInputElement
      const tag = input.value.trim()
      if (tag && !formData.tags.includes(tag)) {
        setFormData(prev => ({
          ...prev,
          tags: [...prev.tags, tag]
        }))
        input.value = ''
      }
    }
  }

  const removeTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }))
  }

  const addPortfolioItem = () => {
    const newItem = {
      id: Date.now().toString(),
      title: '',
      description: '',
      imageUrl: '',
      platform: 'Instagram',
      metrics: { likes: 0, comments: 0, shares: 0 }
    }
    setPortfolioItems(prev => [...prev, newItem])
  }

  const removePortfolioItem = (id: string) => {
    setPortfolioItems(prev => prev.filter(item => item.id !== id))
  }

  const updatePortfolioItem = (id: string, field: string, value: string) => {
    setPortfolioItems(prev => prev.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ))
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">프로필 관리</h1>
          <p className="mt-2 text-gray-600">
            인플루언서 프로필을 관리하고 포트폴리오를 업데이트하세요
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Basic Information */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">기본 정보</h2>
            
            <div className="space-y-6">
              <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <FileUploader
                  variant="avatar"
                  folder="avatars"
                  accept="image/*"
                  currentImageUrl={formData.avatar}
                  onUploaded={(result) => {
                    setFormData(prev => ({ ...prev, avatar: result.url }))
                  }}
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">{formData.name}</h3>
                  <p className="text-gray-600">@{formData.name.toLowerCase().replace(/\s/g, '')}</p>
                </div>
              </div>

              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  이름 *
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="input-field"
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="bio" className="block text-sm font-medium text-gray-700 mb-2">
                  자기소개 *
                </label>
                <textarea
                  id="bio"
                  name="bio"
                  rows={4}
                  required
                  className="input-field"
                  placeholder="자신을 소개하는 글을 작성해주세요"
                  value={formData.bio}
                  onChange={handleChange}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label htmlFor="followers" className="block text-sm font-medium text-gray-700 mb-2">
                    팔로워 수
                  </label>
                  <input
                    type="number"
                    id="followers"
                    name="followers"
                    className="input-field"
                    value={formData.followers}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="engagement" className="block text-sm font-medium text-gray-700 mb-2">
                    참여율 (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    id="engagement"
                    name="engagement"
                    className="input-field"
                    value={formData.engagement}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="platform" className="block text-sm font-medium text-gray-700 mb-2">
                    주요 플랫폼
                  </label>
                  <select
                    id="platform"
                    name="platform"
                    className="input-field"
                    value={formData.platform}
                    onChange={handleChange}
                  >
                    <option value="Instagram">Instagram</option>
                    <option value="YouTube">YouTube</option>
                    <option value="TikTok">TikTok</option>
                    <option value="Twitter">Twitter</option>
                    <option value="Facebook">Facebook</option>
                    <option value="Blog">Blog</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="location" className="block text-sm font-medium text-gray-700 mb-2">
                    지역
                  </label>
                  <input
                    type="text"
                    id="location"
                    name="location"
                    className="input-field"
                    placeholder="서울, 부산, 제주 등"
                    value={formData.location}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label htmlFor="priceRange" className="block text-sm font-medium text-gray-700 mb-2">
                    협업 가격대
                  </label>
                  <input
                    type="text"
                    id="priceRange"
                    name="priceRange"
                    className="input-field"
                    placeholder="100만원-300만원"
                    value={formData.priceRange}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Categories and Tags */}
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">카테고리 및 태그</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  카테고리 선택 (최대 3개)
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {categories.map((category) => (
                    <button
                      key={category}
                      type="button"
                      onClick={() => handleCategoryToggle(category)}
                      className={`p-3 text-sm font-medium rounded-lg border transition-colors ${
                        formData.categories.includes(category)
                          ? 'bg-primary-50 border-primary-200 text-primary-700'
                          : 'bg-white border-gray-300 text-gray-700 hover:bg-gray-50'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label htmlFor="tags" className="block text-sm font-medium text-gray-700 mb-2">
                  태그 추가
                </label>
                <input
                  type="text"
                  id="tags"
                  className="input-field"
                  placeholder="태그를 입력하고 Enter를 누르세요"
                  onKeyDown={handleTagAdd}
                />
                {formData.tags.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2">
                    {formData.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-primary-100 text-primary-800"
                      >
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          className="ml-2 text-primary-600 hover:text-primary-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Portfolio */}
          <div className="card">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">포트폴리오</h2>
              <button
                type="button"
                onClick={addPortfolioItem}
                className="btn-primary flex items-center"
              >
                <PlusIcon className="h-5 w-5 mr-2" />
                작품 추가
              </button>
            </div>

            <div className="space-y-6">
              {portfolioItems.map((item) => (
                <div key={item.id} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-4">
                    <div className="w-full sm:w-24 h-48 sm:h-24">
                      <FileUploader
                        variant="image"
                        folder="portfolio"
                        accept="image/*"
                        currentImageUrl={item.imageUrl}
                        onUploaded={(result) => {
                          updatePortfolioItem(item.id, 'imageUrl', result.url)
                        }}
                        className="h-full"
                      />
                    </div>
                    
                    <div className="flex-1 space-y-4">
                      <div>
                        <input
                          type="text"
                          placeholder="작품 제목"
                          className="input-field"
                          value={item.title}
                          onChange={(e) => updatePortfolioItem(item.id, 'title', e.target.value)}
                        />
                      </div>
                      
                      <div>
                        <textarea
                          placeholder="작품 설명"
                          rows={2}
                          className="input-field"
                          value={item.description}
                          onChange={(e) => updatePortfolioItem(item.id, 'description', e.target.value)}
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">좋아요</label>
                          <input
                            type="number"
                            className="input-field"
                            value={item.metrics.likes}
                            onChange={(e) => updatePortfolioItem(item.id, 'metrics', JSON.stringify({
                              ...item.metrics,
                              likes: parseInt(e.target.value) || 0
                            }))}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">댓글</label>
                          <input
                            type="number"
                            className="input-field"
                            value={item.metrics.comments}
                            onChange={(e) => updatePortfolioItem(item.id, 'metrics', JSON.stringify({
                              ...item.metrics,
                              comments: parseInt(e.target.value) || 0
                            }))}
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">공유</label>
                          <input
                            type="number"
                            className="input-field"
                            value={item.metrics.shares}
                            onChange={(e) => updatePortfolioItem(item.id, 'metrics', JSON.stringify({
                              ...item.metrics,
                              shares: parseInt(e.target.value) || 0
                            }))}
                          />
                        </div>
                      </div>
                    </div>
                    
                    <button
                      type="button"
                      onClick={() => removePortfolioItem(item.id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary"
            >
              {isLoading ? '저장 중...' : '프로필 저장'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

