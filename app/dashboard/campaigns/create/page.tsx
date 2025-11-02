'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { PlusIcon, CalendarIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline'
import FileUploader from '@/components/upload/FileUploader'

export default function CreateCampaignPage() {
  const router = useRouter()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    budget: '',
    startDate: '',
    endDate: '',
    categories: [] as string[],
    tags: [] as string[],
    requirements: '',
    deliverables: '',
    imageUrl: '',
  })
  const [isLoading, setIsLoading] = useState(false)

  const categories = [
    '패션/뷰티', '푸드/레스토랑', '여행/관광', '테크/IT', '스포츠/피트니스',
    '라이프스타일', '육아/교육', '게임/엔터테인먼트', '자동차', '부동산'
  ]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    // TODO: Implement campaign creation logic
    console.log('Campaign creation:', formData)
    
    setTimeout(() => {
      setIsLoading(false)
      router.push('/dashboard/campaigns')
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

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">새 캠페인 만들기</h1>
          <p className="mt-2 text-gray-600">
            인플루언서와의 협업을 위한 캠페인을 생성하세요
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">기본 정보</h2>
            
            <div className="space-y-6">
              <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                  캠페인 제목 *
                </label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  required
                  className="input-field"
                  placeholder="예: 신제품 런칭 인플루언서 마케팅"
                  value={formData.title}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
                  캠페인 설명 *
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  required
                  className="input-field"
                  placeholder="캠페인의 목적, 타겟 고객, 기대 효과 등을 자세히 설명해주세요"
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  캠페인 이미지
                </label>
                <FileUploader
                  variant="image"
                  folder="campaigns"
                  accept="image/*"
                  currentImageUrl={formData.imageUrl}
                  onUploaded={(result) => {
                    setFormData(prev => ({ ...prev, imageUrl: result.url }))
                  }}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-2">
                    예산 (원) *
                  </label>
                  <div className="relative">
                    <CurrencyDollarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="number"
                      id="budget"
                      name="budget"
                      required
                      className="input-field pl-10"
                      placeholder="1000000"
                      value={formData.budget}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="startDate" className="block text-sm font-medium text-gray-700 mb-2">
                    시작일 *
                  </label>
                  <div className="relative">
                    <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="date"
                      id="startDate"
                      name="startDate"
                      required
                      className="input-field pl-10"
                      value={formData.startDate}
                      onChange={handleChange}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="endDate" className="block text-sm font-medium text-gray-700 mb-2">
                  종료일 *
                </label>
                <div className="relative">
                  <CalendarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="date"
                    id="endDate"
                    name="endDate"
                    required
                    className="input-field pl-10"
                    value={formData.endDate}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>
          </div>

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

          <div className="card">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">요구사항 및 기대 결과</h2>
            
            <div className="space-y-6">
              <div>
                <label htmlFor="requirements" className="block text-sm font-medium text-gray-700 mb-2">
                  인플루언서 요구사항
                </label>
                <textarea
                  id="requirements"
                  name="requirements"
                  rows={3}
                  className="input-field"
                  placeholder="팔로워 수, 연령대, 지역, 콘텐츠 스타일 등의 요구사항을 명시해주세요"
                  value={formData.requirements}
                  onChange={handleChange}
                />
              </div>

              <div>
                <label htmlFor="deliverables" className="block text-sm font-medium text-gray-700 mb-2">
                  기대 결과물
                </label>
                <textarea
                  id="deliverables"
                  name="deliverables"
                  rows={3}
                  className="input-field"
                  placeholder="포스팅 수, 스토리 수, 리뷰 요청사항 등을 명시해주세요"
                  value={formData.deliverables}
                  onChange={handleChange}
                />
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <button
              type="button"
              onClick={() => router.back()}
              className="btn-secondary"
            >
              취소
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="btn-primary flex items-center"
            >
              {isLoading ? (
                '생성 중...'
              ) : (
                <>
                  <PlusIcon className="h-5 w-5 mr-2" />
                  캠페인 생성
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

