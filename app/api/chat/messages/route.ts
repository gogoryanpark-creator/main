import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const chatRoomId = searchParams.get('chatRoomId');
    const limit = parseInt(searchParams.get('limit') || '50');

    if (!chatRoomId) {
      return NextResponse.json({ error: '채팅방 ID가 필요합니다' }, { status: 400 });
    }

    const messages = await prisma.message.findMany({
      where: { chatRoomId },
      include: {
        user: {
          select: {
            id: true,
            email: true
          }
        }
      },
      orderBy: { createdAt: 'asc' },
      take: limit
    });

    // 메시지 형식 변환
    const formattedMessages = messages.map(message => ({
      id: message.id,
      content: message.content,
      userId: message.userId,
      userName: message.user.email.split('@')[0], // 이메일에서 사용자명 추출
      createdAt: message.createdAt.toISOString(),
      type: 'text' // 기본적으로 텍스트 타입
    }));

    return NextResponse.json(formattedMessages);
  } catch (error) {
    console.error('메시지 조회 오류:', error);
    return NextResponse.json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { chatRoomId, content, userId } = body;

    if (!chatRoomId || !content || !userId) {
      return NextResponse.json({ error: '필수 필드가 누락되었습니다' }, { status: 400 });
    }

    // 채팅방 존재 확인
    const chatRoom = await prisma.chatRoom.findUnique({
      where: { id: chatRoomId }
    });

    if (!chatRoom) {
      return NextResponse.json({ error: '채팅방을 찾을 수 없습니다' }, { status: 404 });
    }

    // 메시지 생성
    const message = await prisma.message.create({
      data: {
        chatRoomId,
        userId,
        content
      },
      include: {
        user: {
          select: {
            id: true,
            email: true
          }
        }
      }
    });

    // 형식 변환
    const formattedMessage = {
      id: message.id,
      content: message.content,
      userId: message.userId,
      userName: message.user.email.split('@')[0],
      createdAt: message.createdAt.toISOString(),
      type: 'text'
    };

    return NextResponse.json(formattedMessage);
  } catch (error) {
    console.error('메시지 생성 오류:', error);
    return NextResponse.json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
  }
}
