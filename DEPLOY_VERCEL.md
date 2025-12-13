# Vercel 배포 가이드

## 방법 1: 웹 UI로 배포 (추천)

### 1단계: GitHub에 코드 푸시 (아직 안 했다면)
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/your-repo-name.git
git push -u origin main
```

### 2단계: Vercel 웹사이트 접속
1. https://vercel.com 접속
2. "Sign Up" → GitHub 계정으로 로그인
3. "Add New..." → "Project" 클릭

### 3단계: 저장소 연결
1. GitHub 저장소 선택 (또는 "Import Git Repository")
2. 프로젝트 이름 확인
3. 빌드 설정 자동 감지됨:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. "Deploy" 버튼 클릭

### 4단계: 완료!
- 1-2분 후 배포 완료
- 링크 생성: `https://your-project-name.vercel.app`
- 실험자들에게 링크 공유 가능

---

## 방법 2: CLI로 배포 (터미널 사용)

### 1단계: Vercel CLI 설치
```bash
npm install -g vercel
```

### 2단계: 로그인
```bash
vercel login
```
브라우저에서 로그인 확인

### 3단계: 배포
```bash
vercel
```
질문이 나오면:
- Set up and deploy? **Y**
- Which scope? (본인 계정 선택)
- Link to existing project? **N** (처음이면)
- Project name? (엔터 - 기본값 사용)
- Directory? (엔터 - 현재 디렉토리)
- Override settings? **N**

### 4단계: 프로덕션 배포
```bash
vercel --prod
```

---

## 업데이트 방법

코드를 수정하고 GitHub에 푸시하면 **자동으로 재배포**됩니다!
- Vercel은 GitHub와 연동되어 자동 배포
- 새 코드 푸시 → 자동 빌드 → 자동 배포

---

## 커스텀 도메인 (선택사항)

1. Vercel Dashboard → 프로젝트 선택
2. Settings → Domains
3. 원하는 도메인 추가 (예: `travel-app.com`)

---

## 주의사항

- ✅ GitHub 저장소와 연동하면 자동 배포됨
- ✅ 무료 플랜으로 충분함
- ✅ HTTPS 자동 제공
- ✅ 전 세계 CDN으로 빠른 속도

