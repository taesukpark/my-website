## 미션:나를 소개하는 웹페이지 처음부터 만들기
<<<<<<< HEAD
# lucid 포트폴리오 · 미션 1

> 웹 개발자를 꿈꾸는 교육생 **lucid**의 반응형 자기소개 웹사이트입니다.
> 외부 라이브러리 없이 **순수 HTML / CSS / JavaScript**만으로 만들었습니다.

## 🔗 링크

| 구분 | URL |
| --- | --- |
| 배포 사이트 (GitHub Pages) | `https://<GitHub아이디>.github.io/<저장소이름>/` ← 배포 후 수정 |
| GitHub 저장소 | `https://github.com/<GitHub아이디>/<저장소이름>` ← 배포 후 수정 |

## 📌 프로젝트 소개

- **이름:** lucid
- **관심사:** 웹페이지 제작 기술 학습, 웹사이트를 만들며 문제 해결하기
- **목표:** 모바일·태블릿·데스크톱 등 다양한 환경에서 최적화된 레이아웃을 제공하는 웹 만들기
- 교육생으로 공부하며 알게 된 웹 개발 핵심 개념을 **What I Learned** 섹션에 정리했습니다.

이 프로젝트의 핵심은 화려한 UI보다 **"사용자 이벤트 → 상태 변경 → 화면 업데이트"** 흐름을 직접 구현하고 이해하는 것입니다. 이는 다음 미션인 React의 상태-렌더링 개념의 기초가 됩니다.

## 🛠 사용 기술

- **HTML5**: 시맨틱 태그(`header`, `nav`, `main`, `section`, `article`, `footer`), 접근성(alt, label-for, aria)
- **CSS3**: CSS 변수, 다크 모드 변수(`[data-theme="dark"]`), Flexbox, Grid, 미디어 쿼리(모바일 퍼스트), transition, 애니메이션
- **JavaScript (ES6+)**: DOM 조작, addEventListener, 화살표 함수, 구조분해 할당, 템플릿 리터럴, map/filter/forEach, fetch + async/await, try/catch, localStorage, Intersection Observer
- **외부 API**: GitHub REST API (`https://api.github.com/users/{아이디}/repos`)
- **웹 폰트**: Google Fonts (Noto Sans KR)
- **도구**: VS Code + Live Server, Git, GitHub Pages

## 📁 폴더 구조

```
mission1-portfolio/
├── index.html          # 메인 페이지
├── css/
│   └── style.css       # 외부 스타일시트
├── js/
│   └── main.js         # 외부 JavaScript (defer로 연결)
├── images/
│   ├── profile.svg     # 프로필 이미지
│   └── screenshots/    # README용 스크린샷
└── README.md
```

## 🧩 페이지 구성

| 섹션 | 내용 |
| --- | --- |
| Hero | 인사말, 타이핑 효과, CTA 버튼(프로젝트 보기 / 연락하기) |
| About | 자기소개, 프로필 이미지, 목표 |
| Skills | 기술 스택 카드 |
| What I Learned | 교육 과정에서 배운 핵심 개념 6가지 |
| Projects | GitHub API로 불러온 저장소 카드 + 언어별 필터 |
| Contact | 이름·이메일·메시지 문의 폼 (유효성 검사) |
| Footer | 저작권, 소셜 링크 |

## ✨ 주요 기능

### 반응형 레이아웃 (모바일 퍼스트)
- 기본 스타일은 모바일 기준으로 작성
- **768px 이상(태블릿)**: 햄버거 버튼 숨김, 가로 메뉴, About 2단 배치
- **1024px 이상(데스크톱)**: 학습 카드 3열, 여백 확대
- 네비게이션은 **Flexbox**(로고 왼쪽, 메뉴 오른쪽), 카드 목록은 **Grid**(`repeat(auto-fit, minmax(240px, 1fr))`)

### 인터랙션
| 기능 | 설명 | 기준값 |
| --- | --- | --- |
| 햄버거 메뉴 | 모바일에서 클릭 시 `classList.toggle('active')`로 열고 닫음 | - |
| 부드러운 스크롤 | 메뉴 클릭 시 `scrollIntoView({ behavior: 'smooth' })` | - |
| 스크롤 탑 버튼 | 일정 높이 이상 스크롤하면 버튼 표시, 클릭 시 맨 위로 | **300px** |
| 네비게이션 배경 변경 | 일정 높이 이상 스크롤하면 `.scrolled` 클래스 추가 | **60px** |
| 다크 모드 | 토글 시 테마 전환, `localStorage`에 저장되어 새로고침 후에도 유지 | - |
| 스크롤 애니메이션 | Intersection Observer로 섹션이 보이면 페이드 인 | **threshold 0.2** |

기준값은 `js/main.js` 상단 상수(`SCROLL_TOP_THRESHOLD`, `NAV_SCROLL_THRESHOLD`, `REVEAL_THRESHOLD`)에서 바꿀 수 있습니다.

### GitHub API 연동
- `fetch` + `async/await`로 저장소 목록을 불러와 `map`으로 카드 HTML 생성
- 포크한 저장소는 `filter`로 제외
- 상태별 UI
  - **로딩**: 스피너 + "로딩 중..."
  - **성공**: 카드 리스트
  - **에러**: "프로젝트를 불러올 수 없습니다." + **[다시 시도]** 버튼 (403 레이트 리밋 포함)
  - **빈 상태**: "표시할 프로젝트가 없습니다."

> ⚠️ 인증 없이 호출하면 시간당 60회 제한이 있으므로 짧은 시간에 반복 새로고침하지 마세요.

### 폼 유효성 검사
- 이름 / 이메일 / 메시지 필수 입력 검사
- 이메일 형식 정규식 검사
- 입력 필드 바로 아래에 에러 메시지 표시 (`input` 이벤트로 실시간 검사)
- `submit` 시 `event.preventDefault()`로 새로고침을 막고 성공 메시지 표시

## 🔄 상태 → 렌더링 흐름

| # | 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- | --- |
| 1 | 다크 모드 버튼 클릭 | `theme` = light ↔ dark (+ localStorage 저장) | `<html data-theme>` 변경 → 전체 색상 변경 |
| 2 | 페이지 로드 / 다시 시도 클릭 | `projectState.status` = loading → success / error / empty | Projects 섹션을 상태에 맞게 다시 렌더링 |
| 3 | 폼 입력 / 제출 | 필드별 에러 메시지 상태 | 에러 메시지 표시·숨김, 입력창 테두리 색 변경 |
| 4 | 언어 필터 버튼 클릭 | `projectState.filter` 변경 | 해당 언어 프로젝트만 표시 |

## 🎁 보너스 과제

- [x] 언어별 프로젝트 필터링 (`array.filter()`)
- [x] Hero 타이핑 효과
- [x] 시스템 다크 모드 감지 (`prefers-color-scheme`) — 저장된 설정이 없을 때만 적용
- [ ] Formspree / EmailJS 실제 전송

## 📸 스크린샷

| 데스크톱 | 모바일 | 다크 모드 |
| --- | --- | --- |
| ![데스크톱 화면](images/screenshots/desktop.png) | ![모바일 화면](images/screenshots/mobile.png) | ![다크 모드 화면](images/screenshots/dark.png) |

## ▶️ 실행 방법

1. VS Code에서 이 폴더를 엽니다.
2. 확장 프로그램 **Live Server**를 설치합니다.
3. `index.html`에서 우클릭 → **Open with Live Server** (또는 하단 상태 표시줄의 **Go Live**)
4. 브라우저에서 `http://127.0.0.1:5500` 으로 열리며, 저장할 때마다 자동 새로고침됩니다.

> `js/main.js`의 `GITHUB_USERNAME` 값을 **본인 GitHub 아이디**로 바꿔야 내 저장소가 표시됩니다.

## 🚀 배포 (GitHub Pages)

1. GitHub에 새 저장소를 만들고 이 폴더의 파일을 push 합니다.
2. 저장소 **Settings → Pages**로 이동합니다.
3. **Source: Deploy from a branch**, Branch: `main` / `/ (root)` 선택 후 Save
4. 잠시 후 표시되는 `https://<아이디>.github.io/<저장소이름>/` 주소를 위 링크 표에 적습니다.

## 📝 배운 점

- 시맨틱 태그로 구조를 나누니 코드만 보고도 영역을 파악하기 쉬웠다.
- 1차원 정렬은 Flexbox, 2차원 카드 배치는 Grid가 편하다는 것을 직접 체감했다.
- 변수 하나(상태)를 바꾸고 그 값으로 화면을 다시 그리는 방식이 React의 state 개념과 연결된다는 것을 이해했다.
- API 요청은 항상 실패할 수 있으므로 로딩·에러·빈 상태를 함께 설계해야 한다.
=======
>>>>>>> ec107ac9b2fa1603212c9fe2548f9673a64b5818
