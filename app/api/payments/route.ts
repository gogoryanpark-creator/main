import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import { NotificationService } from '@/lib/notification-service';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { 
      campaignId, 
      amount, 
      paymentMethod, 
      cardNumber, 
      expiryDate, 
      cvv, 
      cardholderName,
      bankAccount,
      phoneNumber
    } = body;

    if (!campaignId || !amount || !paymentMethod) {
      return NextResponse.json({ error: '필수 필드가 누락되었습니다' }, { status: 400 });
    }

    // 캠페인 정보 조회
    const campaign = await prisma.campaign.findUnique({
      where: { id: campaignId },
      select: {
        id: true,
        title: true,
        agencyId: true,
        agency: {
          select: { userId: true }
        }
      }
    });

    if (!campaign) {
      return NextResponse.json({ error: '캠페인을 찾을 수 없습니다' }, { status: 404 });
    }

    // 플랫폼 수수료 계산 (5%)
    const platformFee = Math.round(amount * 0.05);
    const totalAmount = amount + platformFee;

    // 결제 처리 (실제 구현에서는 결제 게이트웨이 연동)
    const transactionId = `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    // 결제 성공 시뮬레이션 (실제로는 결제 게이트웨이 응답 확인)
    const paymentStatus = 'COMPLETED';

    // 결제 정보 저장
    const payment = await prisma.payment.create({
      data: {
        campaignId,
        payerId: campaign.agency.userId, // 대행사가 결제
        payeeId: campaign.agency.userId, // 임시로 같은 사용자 (실제로는 인플루언서)
        amount: totalAmount,
        platformFee,
        status: paymentStatus,
        paymentMethod: paymentMethod.toUpperCase(),
        transactionId
      }
    });

    // 결제 완료 알림 전송
    await NotificationService.createPaymentNotification(
      payment.id, 
      campaign.agency.userId, 
      true // 결제자
    );

    return NextResponse.json({
      success: true,
      paymentId: payment.id,
      transactionId,
      amount: totalAmount,
      platformFee
    });
  } catch (error) {
    console.error('결제 처리 오류:', error);
    return NextResponse.json({ error: '결제 처리 중 오류가 발생했습니다' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    const type = searchParams.get('type'); // 'sent' | 'received'
    const limit = parseInt(searchParams.get('limit') || '20');

    if (!userId) {
      return NextResponse.json({ error: '사용자 ID가 필요합니다' }, { status: 400 });
    }

    const where: any = {};
    
    if (type === 'sent') {
      where.payerId = userId;
    } else if (type === 'received') {
      where.payeeId = userId;
    } else {
      where.OR = [
        { payerId: userId },
        { payeeId: userId }
      ];
    }

    const payments = await prisma.payment.findMany({
      where,
      include: {
        campaign: {
          select: {
            title: true,
            agency: {
              select: {
                companyName: true
              }
            }
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: limit
    });

    return NextResponse.json(payments);
  } catch (error) {
    console.error('결제 내역 조회 오류:', error);
    return NextResponse.json({ error: '서버 오류가 발생했습니다' }, { status: 500 });
  }
}
