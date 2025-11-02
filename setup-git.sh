#!/bin/bash

# Git 저장소 초기화 및 GitHub 연결 스크립트

echo "🚀 AdLinker 프로젝트를 GitHub에 연결합니다..."

# Git 초기화
echo "📦 Git 저장소 초기화 중..."
git init

# 파일 추가
echo "📝 파일 추가 중..."
git add .

# 첫 커밋
echo "💾 첫 커밋 생성 중..."
git commit -m "Initial commit: AdLinker 프로젝트 초기 설정

- Next.js 14 기반 광고대행사와 인플루언서 매칭 플랫폼
- 실시간 채팅, 결제, 리뷰 시스템
- AI 기반 스마트 매칭 알고리즘
- 파일 업로드 및 CDN 연동
- 다국어 지원 (한국어/영어)
- 모바일 반응형 디자인"

echo "✅ Git 저장소가 성공적으로 초기화되었습니다!"
echo ""
echo "📋 다음 단계:"
echo "1. GitHub에서 새 저장소를 생성하세요"
echo "2. 다음 명령어를 실행하세요:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/adlinker.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "📖 자세한 내용은 GITHUB_SETUP.md 파일을 참고하세요."

