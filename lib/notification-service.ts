import { PrismaClient } from '@prisma/client';
import { EmailService } from './email';

const prisma = new PrismaClient();
const emailService = EmailService.getInstance();

export interface CreateNotificationParams {
  userId: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  metadata?: any;
  sendEmail?: boolean;
}

export class NotificationService {
  static async createNotification(params: CreateNotificationParams) {
    try {
      // 데이터베이스에 알림 저장
      const notification = await prisma.notification.create({
        data: {
          userId: params.userId,
          title: params.title,
          message: params.message,
          type: params.type,
          metadata: params.metadata ? JSON.stringify(params.metadata) : null
        }
      });

      // 이메일 알림 전송 (옵션)
      if (params.sendEmail) {
        await emailService.sendNotificationEmail({
          type: this.getEmailTypeFromNotificationType(params.type),
          userId: params.userId,
          data: params.metadata || {}
        });
      }

      // 실시간 알림을 위한 WebSocket 이벤트 (실제 구현에서는 Socket.io 사용)
      // io.to(userId).emit('notification', notification);

      return notification;
    } catch (error) {
      console.error('알림 생성 오류:', error);
      throw error;
    }
  }

  static async createCampaignNotification(campaignId: string, agencyUserId: string) {
    const campaign = await prisma.campaign.findUnique({
      where: { id: campaignId },
      select: { title: true, budget: true, startDate: true, endDate: true }
    });

    if (!campaign) return;

    return this.createNotification({
      userId: agencyUserId,
      title: '새로운 캠페인 생성',
      message: `"${campaign.title}" 캠페인이 성공적으로 생성되었습니다.`,
      type: 'success',
      metadata: {
        campaignId,
        campaignTitle: campaign.title,
        budget: campaign.budget,
        startDate: campaign.startDate,
        endDate: campaign.endDate
      },
      sendEmail: true
    });
  }

  static async createApplicationNotification(applicationId: string, agencyUserId: string) {
    const application = await prisma.campaignApplication.findUnique({
      where: { id: applicationId },
      select: {
        status: true,
        message: true,
        proposedPrice: true,
        influencer: {
          select: { name: true, followers: true }
        },
        campaign: {
          select: { title: true }
        }
      }
    });

    if (!application) return;

    return this.createNotification({
      userId: agencyUserId,
      title: '새로운 지원서 접수',
      message: `${application.influencer.name}님이 "${application.campaign.title}" 캠페인에 지원했습니다.`,
      type: 'info',
      metadata: {
        applicationId,
        influencerName: application.influencer.name,
        campaignTitle: application.campaign.title,
        followers: application.influencer.followers,
        proposedPrice: application.proposedPrice,
        message: application.message
      },
      sendEmail: true
    });
  }

  static async createApplicationStatusNotification(applicationId: string, influencerUserId: string) {
    const application = await prisma.campaignApplication.findUnique({
      where: { id: applicationId },
      select: {
        status: true,
        campaign: {
          select: { title: true }
        }
      }
    });

    if (!application) return;

    const statusMessages = {
      'ACCEPTED': '승인',
      'REJECTED': '거절',
      'COMPLETED': '완료'
    };

    return this.createNotification({
      userId: influencerUserId,
      title: '지원서 상태 변경',
      message: `"${application.campaign.title}" 캠페인 지원이 ${statusMessages[application.status as keyof typeof statusMessages]}되었습니다.`,
      type: application.status === 'ACCEPTED' ? 'success' : application.status === 'REJECTED' ? 'error' : 'info',
      metadata: {
        applicationId,
        campaignTitle: application.campaign.title,
        status: application.status
      },
      sendEmail: true
    });
  }

  static async createPaymentNotification(paymentId: string, userId: string, isPayer: boolean) {
    const payment = await prisma.payment.findUnique({
      where: { id: paymentId },
      select: {
        amount: true,
        status: true,
        createdAt: true,
        transactionId: true,
        campaign: {
          select: { title: true }
        }
      }
    });

    if (!payment) return;

    const title = isPayer ? '결제 완료' : '수익 발생';
    const message = isPayer 
      ? `"${payment.campaign.title}" 캠페인 결제가 완료되었습니다.`
      : `"${payment.campaign.title}" 캠페인으로부터 수익이 발생했습니다.`;

    return this.createNotification({
      userId,
      title,
      message,
      type: 'success',
      metadata: {
        paymentId,
        campaignTitle: payment.campaign.title,
        amount: payment.amount,
        paymentDate: payment.createdAt,
        transactionId: payment.transactionId
      },
      sendEmail: true
    });
  }

  static async createReviewNotification(reviewId: string, revieweeUserId: string) {
    const review = await prisma.review.findUnique({
      where: { id: reviewId },
      select: {
        rating: true,
        comment: true,
        campaign: {
          select: { title: true }
        }
      }
    });

    if (!review) return;

    return this.createNotification({
      userId: revieweeUserId,
      title: '새로운 리뷰 작성',
      message: `"${review.campaign.title}" 캠페인에 대한 리뷰가 작성되었습니다.`,
      type: 'info',
      metadata: {
        reviewId,
        campaignTitle: review.campaign.title,
        rating: review.rating,
        comment: review.comment
      },
      sendEmail: true
    });
  }

  private static getEmailTypeFromNotificationType(type: string): 'campaign_created' | 'application_received' | 'application_status' | 'payment_received' | 'review_received' {
    // 실제 구현에서는 알림 타입에 따라 적절한 이메일 타입을 반환
    switch (type) {
      case 'success':
        return 'campaign_created';
      case 'info':
        return 'application_received';
      case 'warning':
        return 'application_status';
      case 'error':
        return 'application_status';
      default:
        return 'application_received';
    }
  }
}
