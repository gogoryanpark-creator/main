import { NextAuthOptions } from 'next-auth';
import GoogleProvider from 'next-auth/providers/google';
import KakaoProvider from 'next-auth/providers/kakao';
import { PrismaAdapter } from '@auth/prisma-adapter';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    KakaoProvider({
      clientId: process.env.KAKAO_CLIENT_ID!,
      clientSecret: process.env.KAKAO_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      // 소셜 로그인 시 사용자 정보 처리
      if (account?.provider === 'google') {
        // Google 프로필에서 추가 정보 추출
        const googleProfile = profile as any;
        user.name = googleProfile.name || user.name;
        user.email = googleProfile.email || user.email;
        user.image = googleProfile.picture || user.image;
      } else if (account?.provider === 'kakao') {
        // Kakao 프로필에서 추가 정보 추출
        const kakaoProfile = profile as any;
        user.name = kakaoProfile.properties?.nickname || user.name;
        user.email = kakaoProfile.kakao_account?.email || user.email;
        user.image = kakaoProfile.properties?.profile_image || user.image;
      }
      
      return true;
    },
    async session({ session, user }) {
      // 세션에 사용자 ID 추가
      if (session.user) {
        session.user.id = user.id;
        
        // 사용자 역할 확인
        const dbUser = await prisma.user.findUnique({
          where: { id: user.id },
          select: { role: true }
        });
        
        (session.user as any).role = dbUser?.role || 'USER';
      }
      
      return session;
    },
    async jwt({ token, user, account }) {
      // JWT 토큰에 사용자 정보 추가
      if (user) {
        token.id = user.id;
        token.role = (user as any).role || 'USER';
      }
      
      return token;
    },
  },
  pages: {
    signIn: '/auth/login',
    signUp: '/auth/register',
  },
  session: {
    strategy: 'database',
  },
  secret: process.env.NEXTAUTH_SECRET,
};
