'use client';

import { useState } from 'react';
import { Copy, Check, ExternalLink } from 'lucide-react';

interface ApiEndpoint {
  method: string;
  path: string;
  description: string;
  parameters?: Array<{
    name: string;
    type: string;
    required: boolean;
    description: string;
  }>;
  response: any;
  example?: string;
}

export default function ApiDocsPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const endpoints: ApiEndpoint[] = [
    {
      method: 'GET',
      path: '/api/dashboard/stats',
      description: '대시보드 통계 정보를 조회합니다.',
      parameters: [
        { name: 'userId', type: 'string', required: true, description: '사용자 ID' },
        { name: 'role', type: 'string', required: true, description: '사용자 역할 (AGENCY | INFLUENCER)' }
      ],
      response: {
        totalCampaigns: 10,
        activeCampaigns: 5,
        totalApplications: 25,
        totalSpent: 5000000
      },
      example: 'GET /api/dashboard/stats?userId=user123&role=AGENCY'
    },
    {
      method: 'GET',
      path: '/api/notifications',
      description: '사용자의 알림 목록을 조회합니다.',
      parameters: [
        { name: 'userId', type: 'string', required: true, description: '사용자 ID' },
        { name: 'limit', type: 'number', required: false, description: '조회할 개수 (기본값: 20)' },
        { name: 'type', type: 'string', required: false, description: '알림 타입 필터' },
        { name: 'isRead', type: 'boolean', required: false, description: '읽음 상태 필터' }
      ],
      response: [
        {
          id: 'notif_123',
          title: '새로운 지원서 접수',
          message: '홍길동님이 "여름 패션 캠페인"에 지원했습니다.',
          type: 'info',
          isRead: false,
          createdAt: '2024-01-15T10:30:00Z'
        }
      ],
      example: 'GET /api/notifications?userId=user123&limit=10&type=info'
    },
    {
      method: 'POST',
      path: '/api/payments',
      description: '결제를 처리합니다.',
      parameters: [
        { name: 'campaignId', type: 'string', required: true, description: '캠페인 ID' },
        { name: 'amount', type: 'number', required: true, description: '결제 금액 (원)' },
        { name: 'paymentMethod', type: 'string', required: true, description: '결제 방법' }
      ],
      response: {
        success: true,
        paymentId: 'pay_123',
        transactionId: 'txn_456',
        amount: 1000000
      },
      example: 'POST /api/payments\nContent-Type: application/json\n\n{\n  "campaignId": "camp_123",\n  "amount": 1000000,\n  "paymentMethod": "credit_card"\n}'
    },
    {
      method: 'GET',
      path: '/api/search/influencers',
      description: '인플루언서를 검색합니다.',
      parameters: [
        { name: 'query', type: 'string', required: false, description: '검색어' },
        { name: 'category', type: 'string', required: false, description: '카테고리' },
        { name: 'platform', type: 'string', required: false, description: '플랫폼' },
        { name: 'minFollowers', type: 'number', required: false, description: '최소 팔로워 수' },
        { name: 'maxFollowers', type: 'number', required: false, description: '최대 팔로워 수' },
        { name: 'minRating', type: 'number', required: false, description: '최소 평점' },
        { name: 'location', type: 'string', required: false, description: '위치' },
        { name: 'sortBy', type: 'string', required: false, description: '정렬 기준' },
        { name: 'sortOrder', type: 'string', required: false, description: '정렬 순서' }
      ],
      response: {
        influencers: [
          {
            id: 'inf_123',
            name: '홍길동',
            followers: 100000,
            platform: 'Instagram',
            averageRating: 4.5,
            totalReviews: 10
          }
        ],
        pagination: {
          page: 1,
          limit: 20,
          totalCount: 100,
          totalPages: 5
        }
      },
      example: 'GET /api/search/influencers?query=패션&platform=Instagram&minFollowers=10000'
    },
    {
      method: 'POST',
      path: '/api/reviews',
      description: '리뷰를 작성합니다.',
      parameters: [
        { name: 'campaignId', type: 'string', required: true, description: '캠페인 ID' },
        { name: 'revieweeId', type: 'string', required: true, description: '리뷰 대상자 ID' },
        { name: 'rating', type: 'number', required: true, description: '평점 (1-5)' },
        { name: 'comment', type: 'string', required: false, description: '댓글' }
      ],
      response: {
        id: 'rev_123',
        campaignId: 'camp_123',
        revieweeId: 'inf_123',
        rating: 5,
        comment: '정말 좋은 캠페인이었습니다!',
        createdAt: '2024-01-15T10:30:00Z'
      },
      example: 'POST /api/reviews\nContent-Type: application/json\n\n{\n  "campaignId": "camp_123",\n  "revieweeId": "inf_123",\n  "rating": 5,\n  "comment": "정말 좋은 캠페인이었습니다!"\n}'
    }
  ];

  const copyToClipboard = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCode(id);
      setTimeout(() => setCopiedCode(null), 2000);
    } catch (err) {
      console.error('복사 실패:', err);
    }
  };

  const getMethodColor = (method: string) => {
    switch (method) {
      case 'GET':
        return 'bg-green-100 text-green-800';
      case 'POST':
        return 'bg-blue-100 text-blue-800';
      case 'PUT':
        return 'bg-yellow-100 text-yellow-800';
      case 'DELETE':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 헤더 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">API 문서</h1>
          <p className="mt-2 text-gray-600">
            AdLinker 플랫폼의 REST API 엔드포인트 문서입니다.
          </p>
        </div>

        {/* 기본 정보 */}
        <div className="bg-white rounded-lg shadow-sm border p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">기본 정보</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Base URL</h3>
              <code className="bg-gray-100 px-3 py-2 rounded text-sm">
                {typeof window !== 'undefined' ? window.location.origin : 'https://adlinker.com'}/api
              </code>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">인증</h3>
              <p className="text-gray-600">Bearer Token 또는 Session Cookie</p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">응답 형식</h3>
              <p className="text-gray-600">JSON</p>
            </div>
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">에러 처리</h3>
              <p className="text-gray-600">HTTP 상태 코드와 함께 에러 메시지 반환</p>
            </div>
          </div>
        </div>

        {/* API 엔드포인트 목록 */}
        <div className="space-y-8">
          {endpoints.map((endpoint, index) => (
            <div key={index} className="bg-white rounded-lg shadow-sm border">
              <div className="px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <span className={`px-3 py-1 text-sm font-medium rounded-full ${getMethodColor(endpoint.method)}`}>
                      {endpoint.method}
                    </span>
                    <code className="text-lg font-mono text-gray-900">{endpoint.path}</code>
                  </div>
                  <a
                    href="#"
                    className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                  >
                    <ExternalLink className="w-4 h-4 inline mr-1" />
                    테스트
                  </a>
                </div>
                <p className="mt-2 text-gray-600">{endpoint.description}</p>
              </div>

              <div className="p-6">
                {/* 매개변수 */}
                {endpoint.parameters && endpoint.parameters.length > 0 && (
                  <div className="mb-6">
                    <h3 className="text-lg font-medium text-gray-900 mb-3">매개변수</h3>
                    <div className="overflow-x-auto">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              이름
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              타입
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              필수
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                              설명
                            </th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {endpoint.parameters.map((param, paramIndex) => (
                            <tr key={paramIndex}>
                              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                {param.name}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {param.type}
                              </td>
                              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                                {param.required ? (
                                  <span className="text-red-600">필수</span>
                                ) : (
                                  <span className="text-gray-400">선택</span>
                                )}
                              </td>
                              <td className="px-6 py-4 text-sm text-gray-500">
                                {param.description}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* 응답 예시 */}
                <div className="mb-6">
                  <h3 className="text-lg font-medium text-gray-900 mb-3">응답 예시</h3>
                  <div className="relative">
                    <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                      <code>{JSON.stringify(endpoint.response, null, 2)}</code>
                    </pre>
                    <button
                      onClick={() => copyToClipboard(JSON.stringify(endpoint.response, null, 2), `response-${index}`)}
                      className="absolute top-2 right-2 p-2 text-gray-400 hover:text-white"
                    >
                      {copiedCode === `response-${index}` ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <Copy className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* 사용 예시 */}
                {endpoint.example && (
                  <div>
                    <h3 className="text-lg font-medium text-gray-900 mb-3">사용 예시</h3>
                    <div className="relative">
                      <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto">
                        <code>{endpoint.example}</code>
                      </pre>
                      <button
                        onClick={() => copyToClipboard(endpoint.example!, `example-${index}`)}
                        className="absolute top-2 right-2 p-2 text-gray-400 hover:text-white"
                      >
                        {copiedCode === `example-${index}` ? (
                          <Check className="w-4 h-4" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* 에러 코드 */}
        <div className="mt-12 bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">에러 코드</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    상태 코드
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    설명
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    200
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    성공
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    400
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    잘못된 요청 (필수 매개변수 누락, 잘못된 형식 등)
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    401
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    인증 실패
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    403
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    권한 없음
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    404
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    리소스를 찾을 수 없음
                  </td>
                </tr>
                <tr>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    500
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">
                    서버 내부 오류
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
