// 이메일 알림 서비스
// 실제 구현에서는 SendGrid, AWS SES, 또는 다른 이메일 서비스를 사용해야 합니다

interface EmailTemplate {
  to: string;
  subject: string;
  html: string;
  text?: string;
}

interface NotificationData {
  type: 'campaign_created' | 'application_received' | 'application_status' | 'payment_received' | 'review_received';
  userId: string;
  data: any;
}

export class EmailService {
  private static instance: EmailService;

  public static getInstance(): EmailService {
    if (!EmailService.instance) {
      EmailService.instance = new EmailService();
    }
    return EmailService.instance;
  }

  async sendNotificationEmail(notificationData: NotificationData): Promise<boolean> {
    try {
      // 실제 구현에서는 사용자 이메일을 데이터베이스에서 조회
      const userEmail = await this.getUserEmail(notificationData.userId);
      if (!userEmail) {
        console.error('사용자 이메일을 찾을 수 없습니다:', notificationData.userId);
        return false;
      }

      const template = this.generateEmailTemplate(notificationData);
      
      // 실제 이메일 전송 로직
      console.log('이메일 전송:', {
        to: userEmail,
        subject: template.subject,
        html: template.html
      });

      // 개발 환경에서는 콘솔에만 출력
      if (process.env.NODE_ENV === 'development') {
        console.log('📧 이메일 알림:', template);
        return true;
      }

      // 프로덕션에서는 실제 이메일 서비스 사용
      // await this.sendViaEmailService(template);
      
      return true;
    } catch (error) {
      console.error('이메일 전송 오류:', error);
      return false;
    }
  }

  private async getUserEmail(userId: string): Promise<string | null> {
    // 실제 구현에서는 Prisma를 사용하여 사용자 이메일 조회
    const { PrismaClient } = await import('@prisma/client');
    const prisma = new PrismaClient();
    
    try {
      const user = await prisma.user.findUnique({
        where: { id: userId },
        select: { email: true }
      });
      return user?.email || null;
    } catch (error) {
      console.error('사용자 이메일 조회 오류:', error);
      return null;
    } finally {
      await prisma.$disconnect();
    }
  }

  private generateEmailTemplate(notificationData: NotificationData): EmailTemplate {
    const templates = {
      campaign_created: {
        subject: '새로운 캠페인이 생성되었습니다',
        html: this.generateCampaignCreatedTemplate(notificationData.data)
      },
      application_received: {
        subject: '새로운 지원서가 접수되었습니다',
        html: this.generateApplicationReceivedTemplate(notificationData.data)
      },
      application_status: {
        subject: '지원서 상태가 변경되었습니다',
        html: this.generateApplicationStatusTemplate(notificationData.data)
      },
      payment_received: {
        subject: '결제가 완료되었습니다',
        html: this.generatePaymentReceivedTemplate(notificationData.data)
      },
      review_received: {
        subject: '새로운 리뷰가 작성되었습니다',
        html: this.generateReviewReceivedTemplate(notificationData.data)
      }
    };

    const template = templates[notificationData.type];
    return {
      to: '', // getUserEmail에서 설정됨
      subject: template.subject,
      html: template.html,
      text: this.stripHtml(template.html)
    };
  }

  private generateCampaignCreatedTemplate(data: any): string {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2563eb;">새로운 캠페인이 생성되었습니다</h2>
        <p>안녕하세요!</p>
        <p><strong>${data.campaignTitle}</strong> 캠페인이 성공적으로 생성되었습니다.</p>
        <div style="background-color: #f8fafc; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3>캠페인 정보</h3>
          <p><strong>제목:</strong> ${data.campaignTitle}</p>
          <p><strong>예산:</strong> ${data.budget ? new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' }).format(data.budget) : '미정'}</p>
          <p><strong>시작일:</strong> ${data.startDate ? new Date(data.startDate).toLocaleDateString('ko-KR') : '미정'}</p>
          <p><strong>종료일:</strong> ${data.endDate ? new Date(data.endDate).toLocaleDateString('ko-KR') : '미정'}</p>
        </div>
        <p>캠페인 관리 페이지에서 자세한 내용을 확인하실 수 있습니다.</p>
        <a href="${process.env.NEXTAUTH_URL}/dashboard/campaigns" style="background-color: #2563eb; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 20px 0;">캠페인 관리</a>
      </div>
    `;
  }

  private generateApplicationReceivedTemplate(data: any): string {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #059669;">새로운 지원서가 접수되었습니다</h2>
        <p>안녕하세요!</p>
        <p><strong>${data.influencerName}</strong>님이 <strong>${data.campaignTitle}</strong> 캠페인에 지원했습니다.</p>
        <div style="background-color: #f0fdf4; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3>지원자 정보</h3>
          <p><strong>이름:</strong> ${data.influencerName}</p>
          <p><strong>팔로워 수:</strong> ${data.followers ? new Intl.NumberFormat('ko-KR').format(data.followers) : '미정'}</p>
          <p><strong>제안 가격:</strong> ${data.proposedPrice ? new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' }).format(data.proposedPrice) : '미정'}</p>
          ${data.message ? `<p><strong>메시지:</strong> ${data.message}</p>` : ''}
        </div>
        <p>지원서를 검토하고 승인 또는 거절하실 수 있습니다.</p>
        <a href="${process.env.NEXTAUTH_URL}/dashboard/applications" style="background-color: #059669; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 20px 0;">지원서 관리</a>
      </div>
    `;
  }

  private generateApplicationStatusTemplate(data: any): string {
    const statusText = {
      'ACCEPTED': '승인',
      'REJECTED': '거절',
      'COMPLETED': '완료'
    };
    
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #7c3aed;">지원서 상태가 변경되었습니다</h2>
        <p>안녕하세요!</p>
        <p><strong>${data.campaignTitle}</strong> 캠페인에 대한 지원서가 <strong>${statusText[data.status as keyof typeof statusText] || data.status}</strong>되었습니다.</p>
        <div style="background-color: #faf5ff; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3>캠페인 정보</h3>
          <p><strong>제목:</strong> ${data.campaignTitle}</p>
          <p><strong>상태:</strong> ${statusText[data.status as keyof typeof statusText] || data.status}</p>
          ${data.message ? `<p><strong>메시지:</strong> ${data.message}</p>` : ''}
        </div>
        <p>자세한 내용은 대시보드에서 확인하실 수 있습니다.</p>
        <a href="${process.env.NEXTAUTH_URL}/dashboard" style="background-color: #7c3aed; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 20px 0;">대시보드</a>
      </div>
    `;
  }

  private generatePaymentReceivedTemplate(data: any): string {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #dc2626;">결제가 완료되었습니다</h2>
        <p>안녕하세요!</p>
        <p><strong>${data.campaignTitle}</strong> 캠페인에 대한 결제가 성공적으로 완료되었습니다.</p>
        <div style="background-color: #fef2f2; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3>결제 정보</h3>
          <p><strong>캠페인:</strong> ${data.campaignTitle}</p>
          <p><strong>금액:</strong> ${new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW' }).format(data.amount)}</p>
          <p><strong>결제일:</strong> ${new Date(data.paymentDate).toLocaleDateString('ko-KR')}</p>
          <p><strong>거래 ID:</strong> ${data.transactionId}</p>
        </div>
        <p>결제 내역은 대시보드에서 확인하실 수 있습니다.</p>
        <a href="${process.env.NEXTAUTH_URL}/dashboard/payments" style="background-color: #dc2626; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 20px 0;">결제 내역</a>
      </div>
    `;
  }

  private generateReviewReceivedTemplate(data: any): string {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #ea580c;">새로운 리뷰가 작성되었습니다</h2>
        <p>안녕하세요!</p>
        <p><strong>${data.campaignTitle}</strong> 캠페인에 대한 리뷰가 작성되었습니다.</p>
        <div style="background-color: #fff7ed; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <h3>리뷰 정보</h3>
          <p><strong>캠페인:</strong> ${data.campaignTitle}</p>
          <p><strong>평점:</strong> ${'★'.repeat(data.rating)} (${data.rating}/5)</p>
          ${data.comment ? `<p><strong>댓글:</strong> ${data.comment}</p>` : ''}
        </div>
        <p>리뷰는 프로필에 반영되어 다른 사용자들이 확인할 수 있습니다.</p>
        <a href="${process.env.NEXTAUTH_URL}/dashboard/profile" style="background-color: #ea580c; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; display: inline-block; margin: 20px 0;">프로필 보기</a>
      </div>
    `;
  }

  private stripHtml(html: string): string {
    return html.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  }
}
