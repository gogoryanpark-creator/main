# AdLinker - 광고대행사와 인플루언서 매칭 플랫폼

## 프로젝트 개요
AdLinker는 광고대행사와 인플루언서를 스마트하게 연결하는 매칭 플랫폼입니다. AI 기반 매칭 알고리즘을 통해 최적의 파트너를 찾고, 효율적인 협업을 지원합니다.

## 주요 기능

### 광고대행사 기능
- 캠페인 생성 및 관리
- 인플루언서 검색 및 필터링
- 스마트 매칭 알고리즘
- 실시간 채팅 시스템

### 인플루언서 기능
- 프로필 및 포트폴리오 관리
- 캠페인 신청 및 관리
- 성과 추적
- 협업 후 리뷰 시스템

### 공통 기능
- 실시간 메시징
- 알림 시스템
- 안전한 결제 시스템
- 리뷰 및 평점 시스템

## 기술 스택
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Prisma (SQLite)
- NextAuth.js
- Socket.io

## 설치 및 실행

1. 의존성 설치
```bash
npm install
```

2. 데이터베이스 설정
```bash
npx prisma generate
npx prisma db push
```

3. 개발 서버 실행
```bash
npm run dev
```

4. 브라우저에서 http://localhost:3000 접속

## 프로젝트 구조
- `/app` - Next.js App Router 페이지
- `/components` - 재사용 가능한 컴포넌트
- `/lib` - 유틸리티 및 라이브러리
- `/prisma` - 데이터베이스 스키마

## 주요 페이지
- `/` - 메인 페이지
- `/auth/login` - 로그인
- `/auth/register` - 회원가입
- `/influencers` - 인플루언서 검색
- `/dashboard/campaigns/create` - 캠페인 생성
- `/dashboard/profile` - 프로필 관리
- `/messages` - 채팅 시스템

## 스마트 매칭 알고리즘
- 카테고리 일치도 (30%)
- 참여율 (25%)
- 예산 적합성 (20%)
- 지역 일치도 (15%)
- 평점 (10%)

## 개발 가이드
- TypeScript 사용 필수
- ESLint 규칙 준수
- 컴포넌트는 함수형으로 작성
- Props 인터페이스 정의

## 라이선스
MIT License

