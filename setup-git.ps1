# Git 저장소 초기화 및 GitHub 연결 스크립트 (PowerShell)

Write-Host "🚀 AdLinker 프로젝트를 GitHub에 연결합니다..." -ForegroundColor Cyan

# Git 초기화
Write-Host "📦 Git 저장소 초기화 중..." -ForegroundColor Yellow
git init

# 파일 추가
Write-Host "📝 파일 추가 중..." -ForegroundColor Yellow
git add .

# 첫 커밋
Write-Host "💾 첫 커밋 생성 중..." -ForegroundColor Yellow
git commit -m "Initial commit: AdLinker 프로젝트 초기 설정

- Next.js 14 기반 광고대행사와 인플루언서 매칭 플랫폼
- 실시간 채팅, 결제, 리뷰 시스템
- AI 기반 스마트 매칭 알고리즘
- 파일 업로드 및 CDN 연동
- 다국어 지원 (한국어/영어)
- 모바일 반응형 디자인"

Write-Host "✅ Git 저장소가 성공적으로 초기화되었습니다!" -ForegroundColor Green
Write-Host ""
Write-Host "📋 다음 단계:" -ForegroundColor Cyan
Write-Host "1. GitHub에서 새 저장소를 생성하세요"
Write-Host "2. 다음 명령어를 실행하세요:"
Write-Host "   git remote add origin https://github.com/YOUR_USERNAME/adlinker.git" -ForegroundColor White
Write-Host "   git branch -M main" -ForegroundColor White
Write-Host "   git push -u origin main" -ForegroundColor White
Write-Host ""
Write-Host "📖 자세한 내용은 GITHUB_SETUP.md 파일을 참고하세요." -ForegroundColor Gray

