'use client';

import { useState, useEffect } from 'react';
import { MessageSquare, Search, Plus, MoreVertical } from 'lucide-react';
import ChatRoom from '@/components/chat/ChatRoom';

interface ChatRoomData {
  id: string;
  name: string;
  lastMessage?: string;
  lastMessageTime?: string;
  unreadCount: number;
  participants: Array<{
    id: string;
    name: string;
    avatar?: string;
  }>;
}

export default function ChatPage() {
  const [chatRooms, setChatRooms] = useState<ChatRoomData[]>([]);
  const [selectedChatRoom, setSelectedChatRoom] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadChatRooms();
  }, []);

  const loadChatRooms = async () => {
    try {
      // 실제 구현에서는 API에서 채팅방 목록을 가져옵니다
      const mockChatRooms: ChatRoomData[] = [
        {
          id: 'chat_1',
          name: '여름 패션 캠페인',
          lastMessage: '안녕하세요! 캠페인에 대해 문의드립니다.',
          lastMessageTime: '2024-01-15T10:30:00Z',
          unreadCount: 2,
          participants: [
            { id: 'user1', name: '홍길동' },
            { id: 'user2', name: '김인플루언서' }
          ]
        },
        {
          id: 'chat_2',
          name: '뷰티 브랜드 런칭',
          lastMessage: '네, 좋습니다!',
          lastMessageTime: '2024-01-15T09:15:00Z',
          unreadCount: 0,
          participants: [
            { id: 'user1', name: '홍길동' },
            { id: 'user3', name: '이뷰티' }
          ]
        },
        {
          id: 'chat_3',
          name: '테크 리뷰 캠페인',
          lastMessage: '언제 시작하나요?',
          lastMessageTime: '2024-01-14T16:45:00Z',
          unreadCount: 1,
          participants: [
            { id: 'user1', name: '홍길동' },
            { id: 'user4', name: '박테크' }
          ]
        }
      ];

      setChatRooms(mockChatRooms);
    } catch (error) {
      console.error('채팅방 로딩 오류:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredChatRooms = chatRooms.filter(room =>
    room.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return '방금 전';
    } else if (diffInHours < 24) {
      return `${diffInHours}시간 전`;
    } else {
      return date.toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' });
    }
  };

  const getTotalUnreadCount = () => {
    return chatRooms.reduce((total, room) => total + room.unreadCount, 0);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">채팅을 불러오는 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 헤더 */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">메시지</h1>
          <p className="mt-2 text-gray-600">캠페인 관련 대화를 관리하세요</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[600px]">
          {/* 채팅방 목록 */}
          <div className="lg:col-span-1 bg-white rounded-lg shadow-sm border">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">채팅방</h2>
                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full">
                    <Plus className="w-5 h-5" />
                  </button>
                  <button className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full">
                    <MoreVertical className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="채팅방 검색..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="overflow-y-auto h-[480px]">
              {filteredChatRooms.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  <MessageSquare className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>채팅방이 없습니다</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-200">
                  {filteredChatRooms.map((room) => (
                    <div
                      key={room.id}
                      onClick={() => setSelectedChatRoom(room.id)}
                      className={`p-4 cursor-pointer hover:bg-gray-50 ${
                        selectedChatRoom === room.id ? 'bg-blue-50 border-r-2 border-blue-500' : ''
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-medium">
                            {room.name.charAt(0)}
                          </span>
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h3 className="text-sm font-medium text-gray-900 truncate">
                              {room.name}
                            </h3>
                            {room.unreadCount > 0 && (
                              <span className="bg-red-500 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                                {room.unreadCount}
                              </span>
                            )}
                          </div>
                          
                          {room.lastMessage && (
                            <p className="text-sm text-gray-500 truncate mb-1">
                              {room.lastMessage}
                            </p>
                          )}
                          
                          <div className="flex items-center justify-between">
                            <p className="text-xs text-gray-400">
                              {room.lastMessageTime && formatTime(room.lastMessageTime)}
                            </p>
                            <div className="flex -space-x-1">
                              {room.participants.slice(0, 3).map((participant, index) => (
                                <div
                                  key={participant.id}
                                  className="w-6 h-6 bg-gray-300 rounded-full border-2 border-white flex items-center justify-center"
                                  style={{ zIndex: room.participants.length - index }}
                                >
                                  <span className="text-xs font-medium text-gray-600">
                                    {participant.name.charAt(0)}
                                  </span>
                                </div>
                              ))}
                              {room.participants.length > 3 && (
                                <div className="w-6 h-6 bg-gray-200 rounded-full border-2 border-white flex items-center justify-center">
                                  <span className="text-xs font-medium text-gray-600">
                                    +{room.participants.length - 3}
                                  </span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 채팅 영역 */}
          <div className="lg:col-span-3 bg-white rounded-lg shadow-sm border">
            {selectedChatRoom ? (
              <ChatRoom
                chatRoomId={selectedChatRoom}
                currentUserId="user123"
                currentUserName="홍길동"
              />
            ) : (
              <div className="h-full flex items-center justify-center">
                <div className="text-center">
                  <MessageSquare className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    채팅방을 선택하세요
                  </h3>
                  <p className="text-gray-500">
                    왼쪽에서 대화하고 싶은 채팅방을 선택하세요
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
