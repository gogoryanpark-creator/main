'use client'

import { useState, useEffect, useRef } from 'react'
import { PaperAirplaneIcon, PaperClipIcon, EmojiHappyIcon } from '@heroicons/react/24/outline'

interface Message {
  id: string
  content: string
  userId: string
  userName: string
  userAvatar: string
  timestamp: Date
  type: 'text' | 'image' | 'file'
}

interface ChatRoom {
  id: string
  campaignId?: string
  participants: {
    id: string
    name: string
    avatar: string
    role: 'AGENCY' | 'INFLUENCER'
  }[]
  lastMessage?: Message
  unreadCount: number
}

export default function ChatPage() {
  const [chatRooms, setChatRooms] = useState<ChatRoom[]>([
    {
      id: '1',
      campaignId: 'campaign-1',
      participants: [
        {
          id: 'agency-1',
          name: '마케팅팀 김대리',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
          role: 'AGENCY'
        },
        {
          id: 'influencer-1',
          name: '김뷰티',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
          role: 'INFLUENCER'
        }
      ],
      lastMessage: {
        id: '1',
        content: '네, 그렇게 진행하겠습니다!',
        userId: 'influencer-1',
        userName: '김뷰티',
        userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
        timestamp: new Date(Date.now() - 1000 * 60 * 30), // 30분 전
        type: 'text'
      },
      unreadCount: 2
    },
    {
      id: '2',
      campaignId: 'campaign-2',
      participants: [
        {
          id: 'agency-2',
          name: '브랜드팀 박과장',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
          role: 'AGENCY'
        },
        {
          id: 'influencer-2',
          name: '푸드블로거맛집',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
          role: 'INFLUENCER'
        }
      ],
      lastMessage: {
        id: '2',
        content: '샘플 제품은 언제 받을 수 있나요?',
        userId: 'influencer-2',
        userName: '푸드블로거맛집',
        userAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
        timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2시간 전
        type: 'text'
      },
      unreadCount: 0
    }
  ])

  const [selectedRoom, setSelectedRoom] = useState<ChatRoom | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [newMessage, setNewMessage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  // Mock messages for selected room
  useEffect(() => {
    if (selectedRoom) {
      const mockMessages: Message[] = [
        {
          id: '1',
          content: '안녕하세요! 캠페인에 대해 문의드립니다.',
          userId: 'agency-1',
          userName: '마케팅팀 김대리',
          userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
          type: 'text'
        },
        {
          id: '2',
          content: '안녕하세요! 어떤 캠페인인지 궁금합니다.',
          userId: 'influencer-1',
          userName: '김뷰티',
          userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
          type: 'text'
        },
        {
          id: '3',
          content: '신제품 런칭 캠페인입니다. 뷰티 카테고리에서 활동하시는 분을 찾고 있어요.',
          userId: 'agency-1',
          userName: '마케팅팀 김대리',
          userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
          timestamp: new Date(Date.now() - 1000 * 60 * 60 * 1),
          type: 'text'
        },
        {
          id: '4',
          content: '네, 그렇게 진행하겠습니다!',
          userId: 'influencer-1',
          userName: '김뷰티',
          userAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face',
          timestamp: new Date(Date.now() - 1000 * 60 * 30),
          type: 'text'
        }
      ]
      setMessages(mockMessages)
    }
  }, [selectedRoom])

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newMessage.trim() || !selectedRoom) return

    setIsLoading(true)
    
    const message: Message = {
      id: Date.now().toString(),
      content: newMessage,
      userId: 'current-user', // 실제로는 현재 사용자 ID
      userName: '나',
      userAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      timestamp: new Date(),
      type: 'text'
    }

    // TODO: 실제 메시지 전송 로직
    setTimeout(() => {
      setMessages(prev => [...prev, message])
      setNewMessage('')
      setIsLoading(false)
    }, 500)
  }

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ko-KR', { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  const formatDate = (date: Date) => {
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
      return '오늘'
    } else if (date.toDateString() === yesterday.toDateString()) {
      return '어제'
    } else {
      return date.toLocaleDateString('ko-KR', { 
        month: 'short', 
        day: 'numeric' 
      })
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">메시지</h1>
          <p className="mt-2 text-gray-600">
            광고대행사와 인플루언서와의 소통을 관리하세요
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="flex h-[600px]">
            {/* Chat Rooms List */}
            <div className="w-1/3 border-r border-gray-200 bg-gray-50">
              <div className="p-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">대화 목록</h2>
              </div>
              
              <div className="overflow-y-auto">
                {chatRooms.map((room) => (
                  <div
                    key={room.id}
                    onClick={() => setSelectedRoom(room)}
                    className={`p-4 border-b border-gray-200 cursor-pointer hover:bg-white transition-colors ${
                      selectedRoom?.id === room.id ? 'bg-white border-l-4 border-l-primary-500' : ''
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className="flex -space-x-2">
                        {room.participants.slice(0, 2).map((participant) => (
                          <img
                            key={participant.id}
                            src={participant.avatar}
                            alt={participant.name}
                            className="w-8 h-8 rounded-full border-2 border-white"
                          />
                        ))}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-medium text-gray-900 truncate">
                            {room.participants.map(p => p.name).join(', ')}
                          </h3>
                          {room.unreadCount > 0 && (
                            <span className="bg-primary-600 text-white text-xs rounded-full px-2 py-1 min-w-[20px] text-center">
                              {room.unreadCount}
                            </span>
                          )}
                        </div>
                        
                        {room.lastMessage && (
                          <div className="mt-1">
                            <p className="text-sm text-gray-600 truncate">
                              {room.lastMessage.content}
                            </p>
                            <p className="text-xs text-gray-400 mt-1">
                              {formatTime(room.lastMessage.timestamp)}
                            </p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 flex flex-col">
              {selectedRoom ? (
                <>
                  {/* Chat Header */}
                  <div className="p-4 border-b border-gray-200 bg-white">
                    <div className="flex items-center space-x-3">
                      <div className="flex -space-x-2">
                        {selectedRoom.participants.slice(0, 2).map((participant) => (
                          <img
                            key={participant.id}
                            src={participant.avatar}
                            alt={participant.name}
                            className="w-10 h-10 rounded-full border-2 border-white"
                          />
                        ))}
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900">
                          {selectedRoom.participants.map(p => p.name).join(', ')}
                        </h3>
                        <p className="text-sm text-gray-600">
                          {selectedRoom.participants.length}명 참여
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.map((message, index) => {
                      const showDate = index === 0 || 
                        formatDate(message.timestamp) !== formatDate(messages[index - 1].timestamp)
                      
                      return (
                        <div key={message.id}>
                          {showDate && (
                            <div className="text-center text-sm text-gray-500 mb-4">
                              {formatDate(message.timestamp)}
                            </div>
                          )}
                          
                          <div className={`flex ${message.userId === 'current-user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`flex space-x-2 max-w-xs lg:max-w-md ${message.userId === 'current-user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                              <img
                                src={message.userAvatar}
                                alt={message.userName}
                                className="w-8 h-8 rounded-full"
                              />
                              <div>
                                <div className={`px-4 py-2 rounded-lg ${
                                  message.userId === 'current-user'
                                    ? 'bg-primary-600 text-white'
                                    : 'bg-gray-200 text-gray-900'
                                }`}>
                                  <p className="text-sm">{message.content}</p>
                                </div>
                                <p className={`text-xs text-gray-500 mt-1 ${
                                  message.userId === 'current-user' ? 'text-right' : 'text-left'
                                }`}>
                                  {formatTime(message.timestamp)}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      )
                    })}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-gray-200 bg-white">
                    <form onSubmit={handleSendMessage} className="flex items-end space-x-2">
                      <div className="flex-1">
                        <textarea
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          placeholder="메시지를 입력하세요..."
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
                          rows={1}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                              e.preventDefault()
                              handleSendMessage(e)
                            }
                          }}
                        />
                      </div>
                      
                      <div className="flex space-x-2">
                        <button
                          type="button"
                          className="p-2 text-gray-400 hover:text-gray-600"
                        >
                          <PaperClipIcon className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          className="p-2 text-gray-400 hover:text-gray-600"
                        >
                          <EmojiHappyIcon className="h-5 w-5" />
                        </button>
                        <button
                          type="submit"
                          disabled={!newMessage.trim() || isLoading}
                          className="p-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <PaperAirplaneIcon className="h-5 w-5" />
                        </button>
                      </div>
                    </form>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-gray-400 mb-4">
                      <svg className="h-12 w-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      대화를 선택하세요
                    </h3>
                    <p className="text-gray-600">
                      왼쪽에서 대화를 선택하여 메시지를 확인하세요
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

