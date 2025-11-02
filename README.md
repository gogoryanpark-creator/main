# AdLinker - 광고대행사와 인플루언서 매칭 플랫폼

AdLinker는 광고대행사와 인플루언서를 스마트하게 연결하는 매칭 플랫폼입니다. AI 기반 매칭 알고리즘을 통해 최적의 파트너를 찾고, 효율적인 협업을 지원합니다.

## 🚀 주요 기능

### 광고대행사 기능
- **캠페인 생성**: 상세한 캠페인 정보와 요구사항을 설정
- **인플루언서 검색**: 다양한 필터를 통한 정확한 검색
- **스마트 매칭**: AI 알고리즘이 최적의 인플루언서 추천
- **실시간 소통**: 내장된 채팅 시스템으로 원활한 커뮤니케이션

### 인플루언서 기능
- **프로필 관리**: 상세한 프로필과 포트폴리오 관리
- **캠페인 신청**: 관심 있는 캠페인에 쉽게 신청
- **성과 추적**: 캠페인 성과를 실시간으로 모니터링
- **포트폴리오**: 작품과 성과를 체계적으로 관리

### 공통 기능
- **실시간 채팅**: 광고대행사와 인플루언서 간의 실시간 소통
- **알림 시스템**: 중요한 업데이트와 메시지 알림
- **결제 시스템**: 안전한 에스크로 결제 시스템
- **리뷰 시스템**: 협업 후 서로에 대한 리뷰 작성

## 🛠 기술 스택

### Frontend
- **Next.js 14**: React 기반 풀스택 프레임워크
- **TypeScript**: 타입 안전성을 위한 정적 타입 검사
- **Tailwind CSS**: 유틸리티 퍼스트 CSS 프레임워크
- **Headless UI**: 접근성이 좋은 UI 컴포넌트
- **Heroicons**: 아름다운 SVG 아이콘

### Backend
- **Prisma**: 현대적인 데이터베이스 ORM
- **SQLite**: 개발용 경량 데이터베이스
- **NextAuth.js**: 인증 및 세션 관리
- **Socket.io**: 실시간 통신

### 개발 도구
- **ESLint**: 코드 품질 관리
- **Prettier**: 코드 포맷팅
- **TypeScript**: 정적 타입 검사

## 📁 프로젝트 구조

```
Adlinker/
├── app/                    # Next.js App Router
│   ├── auth/              # 인증 관련 페이지
│   │   ├── login/         # 로그인 페이지
│   │   └── register/      # 회원가입 페이지
│   ├── dashboard/         # 대시보드
│   │   ├── campaigns/     # 캠페인 관리
│   │   └── profile/       # 프로필 관리
│   ├── influencers/       # 인플루언서 검색
│   ├── messages/          # 채팅 시스템
│   ├── globals.css        # 전역 스타일
│   ├── layout.tsx         # 루트 레이아웃
│   └── page.tsx           # 메인 페이지
├── components/            # 재사용 가능한 컴포넌트
│   ├── Header.tsx         # 헤더 컴포넌트
│   └── Footer.tsx         # 푸터 컴포넌트
├── lib/                   # 유틸리티 및 라이브러리
│   └── matching-algorithm.ts # 스마트 매칭 알고리즘
├── prisma/                # 데이터베이스 스키마
│   └── schema.prisma      # Prisma 스키마 파일
├── package.json           # 프로젝트 의존성
├── tailwind.config.ts     # Tailwind CSS 설정
├── tsconfig.json          # TypeScript 설정
└── README.md              # 프로젝트 문서
```

## 🚀 시작하기

### 필수 요구사항
- Node.js 18.0 이상
- npm 또는 yarn

### 설치 및 실행

1. **저장소 클론**
```bash
git clone https://github.com/your-username/adlinker.git
cd adlinker
```

2. **의존성 설치**
```bash
npm install
```

3. **환경 변수 설정**
프로젝트 루트에 `.env` 파일을 생성하고 다음 환경 변수를 설정하세요:

```env
# NextAuth.js 설정
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-nextauth-secret-key-here

# 데이터베이스
DATABASE_URL="file:./dev.db"

# Google OAuth (선택사항)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

# Kakao OAuth (선택사항)
KAKAO_CLIENT_ID=your-kakao-client-id
KAKAO_CLIENT_SECRET=your-kakao-client-secret

# S3 호환 저장소 설정 (Cloudflare R2, AWS S3 등)
S3_ENDPOINT=https://your-account-id.r2.cloudflarestorage.com
S3_REGION=auto
S3_BUCKET=your-bucket-name
S3_ACCESS_KEY_ID=your-access-key-id
S3_SECRET_ACCESS_KEY=your-secret-access-key
S3_FORCE_PATH_STYLE=false
S3_PUBLIC_ENDPOINT=https://pub-xxxxx.r2.dev  # 선택사항
CDN_BASE_URL=https://your-cdn-domain.com  # 선택사항
```

**참고**: `.env.example` 파일을 참고하여 필요한 환경 변수를 설정하세요.

4. **데이터베이스 설정**
```bash
npx prisma generate
npx prisma db push
```

5. **개발 서버 실행**
```bash
npm run dev
```

6. **브라우저에서 확인**
```
http://localhost:3000
```

## 🎯 주요 페이지

### 메인 페이지 (`/`)
- 플랫폼 소개 및 주요 기능 안내
- 통계 및 성과 지표
- 회원가입 유도

### 인증 페이지
- **로그인** (`/auth/login`): 이메일/비밀번호 로그인, 소셜 로그인
- **회원가입** (`/auth/register`): 역할별 가입 (광고대행사/인플루언서)

### 광고대행사 대시보드
- **캠페인 생성** (`/dashboard/campaigns/create`): 상세한 캠페인 정보 입력
- **인플루언서 검색** (`/influencers`): 필터링된 인플루언서 검색
- **프로필 관리** (`/dashboard/profile`): 회사 정보 관리

### 인플루언서 대시보드
- **프로필 관리** (`/dashboard/profile`): 개인 정보 및 포트폴리오 관리
- **캠페인 신청**: 관심 있는 캠페인에 신청

### 채팅 시스템 (`/messages`)
- 실시간 메시징
- 파일 첨부 기능
- 읽음 상태 표시

## 🧠 스마트 매칭 알고리즘

AdLinker의 핵심 기능인 스마트 매칭 알고리즘은 다음과 같은 요소를 종합적으로 고려합니다:

### 매칭 요소
- **카테고리 일치도** (30%): 캠페인과 인플루언서의 카테고리 일치
- **참여율** (25%): 인플루언서의 평균 참여율
- **예산 적합성** (20%): 캠페인 예산과 인플루언서 가격대의 적합성
- **지역 일치도** (15%): 캠페인 요구 지역과 인플루언서 위치
- **평점** (10%): 인플루언서의 평균 평점

### 알고리즘 특징
- 가중치 기반 점수 계산
- 실시간 매칭 결과 제공
- 매칭 이유 상세 설명
- 캠페인 요구사항 자동 분석

## 🎨 디자인 시스템

### 색상 팔레트
- **Primary**: 파란색 계열 (#3b82f6)
- **Secondary**: 하늘색 계열 (#0ea5e9)
- **Gray**: 회색 계열 (50-900)

### 컴포넌트
- **Button**: Primary, Secondary 스타일
- **Card**: 그림자와 테두리가 있는 카드
- **Input**: 포커스 상태가 있는 입력 필드

## 📊 데이터베이스 스키마

### 주요 모델
- **User**: 사용자 기본 정보 및 역할
- **Agency**: 광고대행사 정보
- **Influencer**: 인플루언서 정보 및 통계
- **Campaign**: 캠페인 정보 및 요구사항
- **CampaignApplication**: 캠페인 신청 정보
- **PortfolioItem**: 인플루언서 포트폴리오
- **ChatRoom**: 채팅방 정보
- **Message**: 메시지 내용

## 🔧 개발 가이드

### 코드 스타일
- TypeScript 사용 필수
- ESLint 규칙 준수
- 컴포넌트는 함수형으로 작성
- Props 인터페이스 정의

### 폴더 구조 규칙
- 페이지는 `app/` 디렉토리에 위치
- 재사용 컴포넌트는 `components/` 디렉토리에 위치
- 유틸리티 함수는 `lib/` 디렉토리에 위치

## 📤 파일 업로드 및 CDN

AdLinker는 S3 호환 저장소(Cloudflare R2, AWS S3 등)를 통한 파일 업로드를 지원합니다.

### 주요 기능
- 프로필 아바타 업로드
- 캠페인 이미지 업로드
- 포트폴리오 이미지 업로드
- 사전 서명 URL을 통한 직접 업로드
- 파일 삭제 API

### 지원하는 저장소
- Cloudflare R2
- AWS S3
- 기타 S3 호환 스토리지

### 파일 제한사항
- 최대 파일 크기: 10MB
- 허용된 파일 타입: JPEG, PNG, GIF, WebP
- 보안: 인증된 사용자만 업로드 가능, 사용자별 파일 분리

## 🔒 보안 기능

### 인증 및 권한
- NextAuth.js 기반 인증 시스템
- 소셜 로그인 (Google, Kakao)
- 세션 기반 권한 관리
- API 엔드포인트 보호

### 파일 업로드 보안
- 파일 타입 검증
- 파일 크기 제한
- 파일명 검증 (경로 조작 방지)
- 사용자별 파일 분리
- 허용된 폴더만 사용 가능

## 🚀 배포

### Vercel 배포 (권장)
1. Vercel 계정 생성
2. GitHub 저장소 연결
3. 환경 변수 설정 (위의 환경 변수 설정 참고)
4. 자동 배포 설정

### 기타 배포 옵션
- Netlify
- AWS Amplify
- Railway

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 다음으로 연락해주세요:

- 이메일: contact@adlinker.com
- GitHub Issues: [Issues 페이지](https://github.com/your-username/adlinker/issues)

---

**AdLinker**와 함께 성공적인 인플루언서 마케팅을 시작하세요! 🚀

