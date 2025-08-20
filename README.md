# 시리즈 소설 블로그 WordPress 테마

Apple Human Interface Guidelines를 따른 시리즈 소설 전용 WordPress 테마입니다.

## 특징

- **Apple HIG 준수**: SF 폰트, 일관된 컬러 시스템, 자연스러운 애니메이션
- **다크모드 자동 지원**: 시스템 설정에 따른 자동 테마 전환
- **반응형 디자인**: 데스크탑, 태블릿, 모바일 완벽 지원
- **시리즈 네비게이션**: 좌측 사이드바에서 시리즈별 챕터 목록
- **챕터 간 이동**: 자동 "다음 회" 링크 생성
- **전체화면 읽기**: 몰입도 높은 읽기 환경

## 설치 방법

### 1. WordPress 테마로 설치

1. 이 폴더를 `/wp-content/themes/` 디렉토리에 복사
2. WordPress 관리자 페이지 → 외모 → 테마에서 활성화

### 2. 커스텀 포스트 타입 설정

테마 활성화 시 자동으로 생성됩니다:
- **시리즈** (Series): 소설 시리즈 관리
- **챕터** (Chapter): 개별 챕터 관리

### 3. 콘텐츠 작성

1. **시리즈 생성**: 관리자 → 시리즈 → 새로 추가
2. **챕터 작성**: 관리자 → 챕터 → 새로 추가
   - 소속 시리즈 선택
   - 메뉴 순서로 챕터 순서 조정

## 파일 구조

```
시리즈_블로그/
├── style.css              # WordPress 테마 메인 스타일
├── styles.css             # 실제 CSS (정적 버전용)
├── functions.php          # 테마 기능 설정
├── index.php             # 메인 템플릿
├── single-chapter.php    # 챕터 상세 템플릿
├── app.js               # JavaScript 로직
├── index.html           # 정적 버전 (테스트용)
└── README.md            # 이 파일
```

## 정적 버전 테스트

WordPress 설치 전 테스트하려면:
```bash
python3 -m http.server 5173
```
브라우저에서 `http://localhost:5173` 접속

## 커스터마이징

### 색상 변경
`style.css`의 `:root` 섹션에서 CSS 변수 수정:
```css
:root {
  --accent-blue: #007aff;  /* 액센트 색상 */
  --bg-primary: #ffffff;   /* 배경색 */
  /* ... */
}
```

### 폰트 변경
`body` 선택자의 `font-family` 속성 수정

## 브라우저 지원

- Safari 14+
- Chrome 88+
- Firefox 85+
- Edge 88+

## 라이선스

MIT License
