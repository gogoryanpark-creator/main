# GitHub 연결 가이드

## 1. Git 저장소 초기화

프로젝트 루트 디렉토리에서 다음 명령어를 실행하세요:

```bash
git init
```

## 2. 모든 파일 추가

```bash
git add .
```

## 3. 첫 커밋 생성

```bash
git commit -m "Initial commit: AdLinker 프로젝트 초기 설정"
```

## 4. GitHub에서 새 저장소 생성

1. [GitHub](https://github.com)에 로그인
2. 우측 상단의 **+** 버튼 클릭 → **New repository** 선택
3. 저장소 이름 입력 (예: `adlinker`)
4. **Public** 또는 **Private** 선택
5. **Initialize this repository with a README**는 체크하지 마세요 (이미 README가 있으므로)
6. **Create repository** 클릭

## 5. GitHub 저장소에 연결

GitHub에서 생성한 저장소의 URL을 확인한 후 다음 명령어를 실행하세요:

```bash
git remote add origin https://github.com/YOUR_USERNAME/adlinker.git
```

**참고**: `YOUR_USERNAME`을 본인의 GitHub 사용자명으로 변경하세요.

## 6. 변경사항 푸시

```bash
git branch -M main
git push -u origin main
```

## 7. GitHub 인증

만약 인증이 필요하다면:

### Personal Access Token 사용 (권장)

1. GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. **Generate new token (classic)** 클릭
3. 권한 선택 (최소한 `repo` 권한 필요)
4. 토큰 생성 후 복사
5. 다음 명령어 실행:

```bash
git remote set-url origin https://YOUR_TOKEN@github.com/YOUR_USERNAME/adlinker.git
git push -u origin main
```

### 또는 SSH 키 사용

```bash
git remote set-url origin git@github.com:YOUR_USERNAME/adlinker.git
git push -u origin main
```

## 추가 설정 (선택사항)

### .gitignore 확인

`.gitignore` 파일이 올바르게 설정되어 있는지 확인하세요. 민감한 정보(환경 변수, 비밀키 등)가 커밋되지 않도록 주의하세요.

### 브랜치 보호 규칙 설정

GitHub 저장소 설정에서 브랜치 보호 규칙을 설정하여 `main` 브랜치를 보호할 수 있습니다.

## 문제 해결

### 인증 오류
- Personal Access Token을 사용하는 경우, 토큰이 만료되지 않았는지 확인
- SSH 키를 사용하는 경우, SSH 키가 GitHub에 등록되어 있는지 확인

### 푸시 거부
- 다른 사람이 이미 같은 브랜치에 푸시한 경우, 먼저 `git pull`을 실행한 후 다시 푸시

## 다음 단계

GitHub에 연결한 후:

1. **Issues** 기능으로 작업 관리
2. **Projects**로 프로젝트 관리
3. **Actions**로 CI/CD 설정
4. **Vercel** 등 배포 플랫폼과 연동

