# WordPress 배포 가이드

## 방법 1: WordPress.com 비즈니스 플랜 (추천)

WordPress.com에서 커스텀 테마를 사용하려면 비즈니스 플랜($25/월) 이상이 필요합니다.

### 단계:
1. [WordPress.com](https://wordpress.com/pricing/) 에서 비즈니스 플랜으로 업그레이드
2. 관리자 → 외모 → 테마 → 테마 업로드
3. 테마 ZIP 파일 업로드

## 방법 2: 자체 호스팅 WordPress (가장 자유로움)

### 준비물:
- 웹 호스팅 (Cafe24, 가비아, AWS, DigitalOcean 등)
- 도메인 (correlworks.com 등)

### 단계:
1. 호스팅 업체에서 WordPress 설치
2. `/wp-content/themes/` 폴더에 테마 업로드
3. 관리자에서 테마 활성화

## 방법 3: 무료 정적 호스팅 (현재 상태 그대로)

### GitHub Pages 배포:
```bash
# 1. GitHub 저장소 생성
git init
git add .
git commit -m "시리즈 소설 블로그 초기 버전"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/series-blog.git
git push -u origin main

# 2. Settings → Pages → Source: Deploy from a branch → main
```

### Netlify 배포:
1. [Netlify](https://netlify.com) 가입
2. 폴더를 드래그앤드롭
3. 자동 배포 완료

## 방법 4: WordPress.com 커스터마이징 (현재 무료 플랜에서 가능)

무료 플랜에서도 CSS 커스터마이징이 가능합니다:

1. WordPress.com 관리자 → 외모 → 사용자 정의 → 추가 CSS
2. 아래 CSS 코드 복사/붙여넣기:

```css
/* 시리즈 소설 블로그 스타일 - WordPress.com용 */
:root {
  --accent-blue: #007aff;
  --bg-secondary: #f2f2f7;
  --text-primary: #000000;
  --text-secondary: #3c3c43;
  --text-tertiary: #8e8e93;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", system-ui, sans-serif !important;
  background: var(--bg-secondary) !important;
  line-height: 1.6 !important;
}

/* 헤더 스타일링 */
.site-header {
  background: white !important;
  border-bottom: 1px solid rgba(0,0,0,0.1) !important;
  backdrop-filter: blur(20px) !important;
}

.site-title a {
  font-size: 20px !important;
  font-weight: 600 !important;
  color: var(--text-primary) !important;
  text-decoration: none !important;
}

/* 포스트 스타일링 */
.entry-header .entry-title {
  font-size: 34px !important;
  font-weight: 700 !important;
  line-height: 1.2 !important;
  margin-bottom: 8px !important;
  color: var(--text-primary) !important;
}

.entry-content {
  font-size: 17px !important;
  line-height: 1.6 !important;
  color: var(--text-primary) !important;
  max-width: 680px !important;
  margin: 0 auto !important;
}

/* 버튼 스타일링 */
.wp-block-button__link,
button,
input[type="submit"] {
  background: var(--accent-blue) !important;
  border: none !important;
  border-radius: 16px !important;
  padding: 12px 20px !important;
  font-size: 17px !important;
  font-weight: 500 !important;
  transition: all 0.2s ease !important;
}

.wp-block-button__link:hover,
button:hover {
  transform: translateY(-1px) !important;
  box-shadow: 0 4px 12px rgba(0,122,255,0.3) !important;
}

/* 다크모드 지원 */
@media (prefers-color-scheme: dark) {
  :root {
    --bg-secondary: #1c1c1e;
    --text-primary: #ffffff;
    --text-secondary: #ebebf5;
  }
  
  body {
    background: var(--bg-secondary) !important;
    color: var(--text-primary) !important;
  }
}
```

## 추천 방법

**즉시 사용**: 방법 3 (GitHub Pages/Netlify)로 정적 사이트 배포
**장기적**: 방법 2 (자체 호스팅)로 완전한 WordPress 블로그 구축

현재 만든 테마는 방법 3으로 바로 배포 가능하며, 
방법 2로 이전할 때도 동일한 파일들을 그대로 사용할 수 있습니다.
