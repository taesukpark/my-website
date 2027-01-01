# 미션:나를 소개하는 웹페이지 처음부터 만들기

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
my-website/
├── index.html          # 메인 페이지
├── css/
│   └── style.css       # 외부 스타일시트
├── js/
│   └── main.js         # 외부 JavaScript (defer로 연결)
├── images/
│   ├── profile.svg     # 프로필 이미지
│   └── screenshots/    # README용 스크린샷(데스크탑, 모바일, 다크모드화면 캡쳐해서 저장)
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

**모바일 기준으로 먼저 작성한 이유**

작은 화면을 먼저 만들고, 화면이 넓어지면 필요한 스타일만 더하는 방식이다.

- **코드가 줄어든다:** 모바일은 내용을 위에서 아래로 쌓기만 하면 된다. 넓은 화면에서는 "2단으로 나누기"만 추가하면 된다. 반대로 데스크톱부터 만들면 나눠 둔 2단을 모바일에서 다시 1단으로 되돌려야 한다.
- **중요한 내용부터 고르게 된다:** 화면이 좁아서 한 번에 많이 보여 줄 수 없다. 그래서 무엇을 먼저 보여 줄지 생각하게 된다.
- **작은 화면에서도 읽기 쉽다:** 모바일용 스타일이 기본이므로, 아주 작은 휴대폰에서도 내용이 한 줄로 쌓여 보인다.

```css
/* 기본(모바일): 위에서 아래로 쌓기 */
.about__inner {
  display: grid;
  gap: 24px;
}

/* 화면이 768px 이상이면: 2단으로 나누기 */
@media (min-width: 768px) {
  .about__inner {
    grid-template-columns: 1fr 2fr;
  }
}
```

> 위 코드는 원리를 보여 주기 위해 단순화한 예시입니다.

### 인터랙션
| 기능 | 설명 | 기준값 |
| --- | --- | --- |
| 햄버거 메뉴 | 모바일에서 클릭 시 `classList.toggle('active')`로 열고 닫음 | - |
| 부드러운 스크롤 | 메뉴 클릭 시 `scrollIntoView({ behavior: 'smooth' })` | - |
| 스크롤 탑 버튼 | 일정 높이 이상 스크롤하면 버튼 표시, 클릭 시 맨 위로 | **300px** |
| 네비게이션 배경 변경 | 일정 높이 이상 스크롤하면 `.scrolled` 클래스 추가 | **60px** |
| 다크 모드 | 토글 시 테마 전환, `localStorage`에 저장되어 새로고침 후에도 유지 | - |
| 스크롤 애니메이션 | Intersection Observer로 섹션의 20%(긴 섹션은 화면 높이의 20%)가 보이면 페이드 인 | **threshold 0.2** |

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
- `submit` 시 `event.preventDefault()`로 새로고침을 막고 결과 메시지 표시

## 🔄 상태 → 렌더링 흐름

| # | 이벤트 | 상태 변경 | 화면 업데이트 |
| --- | --- | --- | --- |
| 1 | 다크 모드 버튼 클릭 | `theme` = light ↔ dark (+ localStorage 저장) | `<html data-theme>` 변경 → 전체 색상 변경 |
| 2 | 페이지 로드 / 다시 시도 클릭 | `projectState.status` = loading → success / error / empty | Projects 섹션을 상태에 맞게 다시 렌더링 |
| 3 | 폼 입력 / 제출 | 필드별 에러 메시지 상태 | 에러 메시지 표시·숨김, 입력창 테두리 색 변경 |
| 4 | 언어 필터 버튼 클릭 | `projectState.filter` 변경 | 해당 언어 프로젝트만 표시 |

## 🎁 보너스 과제

- [x] **언어별 프로젝트 필터링**
  - 언어 버튼을 누르면 그 언어로 만든 프로젝트만 보여 준다.
  - 배열에서 조건에 맞는 것만 골라내는 `filter()`를 사용했다.
- [x] **Hero 타이핑 효과**
  - 첫 화면의 문구가 키보드로 치는 것처럼 한 글자씩 나타난다.
- [x] **시스템 다크 모드 감지**
  - 처음 방문하면 사용자의 기기 설정(밝게/어둡게)에 맞는 테마로 보여 준다.
  - 사용자가 버튼으로 직접 고른 테마가 저장되어 있으면 그 테마를 먼저 따른다.
  - 기기 설정은 `prefers-color-scheme`으로 확인한다.
- [x] **문의 폼 실제 전송 (Formspree)**
  - 전송 코드는 준비되어 있고, 지금은 입력 내용만 검사한다. `js/main.js`의 `FORMSPREE_ENDPOINT`에 폼 주소를 넣으면 실제로 전송된다.
  - Formspree는 서버를 직접 만들지 않아도 폼 내용을 이메일로 받게 해 주는 서비스다.
  - 연결하면 `입력 검사 → Formspree로 전송 → 성공 또는 실패 메시지 표시` 순서로 동작한다.
  - **알아 둘 점**
    - 무료 요금제로는 한 달에 50건까지 받을 수 있다. ([Formspree 공식 안내](https://help.formspree.io/articles/account-management/account-limits), 2027년 1월 확인)
    - 폼 ID는 코드에 공개되어도 되지만, Formspree 비밀번호나 API 키는 코드에 넣지 않는다.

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

> 아래 코드는 핵심 흐름만 보여 주기 위해 단순화한 예시입니다. 전체 코드는 `index.html`, `css/style.css`, `js/main.js`에 있습니다.

### 1. 시맨틱 태그로 구조를 나누니 코드만 보고도 영역을 파악하기 쉬웠다

- **근거:** `<div>`는 class 이름을 봐야 역할을 알 수 있지만, `<header>`, `<nav>`, `<main>`, `<footer>`는 태그 자체가 역할을 드러낸다.
- **접근성:** 스크린 리더가 `<nav>`, `<main>` 등을 주요 영역으로 인식하므로 사용자가 원하는 위치로 바로 이동할 수 있다.
- **적용한 곳:** Hero부터 Contact까지의 콘텐츠를 `<main>` 안에서 섹션별로 나누고, 메뉴와 저작권 영역은 `<nav>`와 `<footer>`로 구분했다.

```html
<header>
  <nav>...</nav>
</header>
<main>
  <section id="about">...</section>
  <section id="projects">
    <article>프로젝트 카드</article>
  </section>
</main>
<footer>...</footer>
```

### 2. 1차원 정렬은 Flexbox, 2차원 카드 배치는 Grid가 편했다

| 구분 | Flexbox | Grid |
| --- | --- | --- |
| 배치 기준 | 한 방향(행 또는 열) | 행과 열을 함께 |
| 적용한 곳 | 네비게이션(로고 왼쪽, 메뉴 오른쪽) | 카드 목록 |
| 선택한 이유 | 한 줄 안에서 요소 사이 간격을 나누기 쉽다 | 모든 행이 같은 열을 공유해 카드 너비가 일정하다 |

- **근거:** Flexbox는 줄바꿈된 각 줄의 너비를 따로 계산하므로, 카드에 `flex-grow`를 주면 개수가 적은 마지막 줄의 카드만 넓어질 수 있다. Grid는 열을 먼저 정하고 카드를 채우므로 줄이 맞는다.
- **반응형:** `repeat(auto-fit, minmax(240px, 1fr))`을 쓰면 카드의 최소 너비를 기준으로 열 개수가 자동으로 바뀐다.

```css
.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.projects__grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
}
```

### 3. 상태를 바꾸고 화면을 다시 그리는 방식은 React의 state 개념과 연결된다

- **근거:** 이벤트마다 DOM을 제각각 수정하면 데이터와 화면이 어긋나기 쉽다. 상태를 기준으로 화면을 그리면 상태 값만 보고도 어떤 화면이 나올지 예측할 수 있다.
- **적용한 곳:** Projects 섹션은 `projectState`의 `status`와 `filter` 값에 따라 화면을 다시 그린다.

```js
const projectState = { status: 'idle', repos: [], filter: 'All' };

const setProjectState = (newState) => {
  Object.assign(projectState, newState); // 1. 상태 변경
  renderProjects();                      // 2. 상태를 기준으로 다시 렌더링
};

// 필터 버튼을 누르면
setProjectState({ filter: 'JavaScript' });
```

| 구분 | 이 프로젝트 | React |
| --- | --- | --- |
| 상태 변경 | 직접 만든 `setProjectState` 호출 | `setState` 함수 호출 |
| 렌더링 | `renderProjects`를 직접 호출 | React가 렌더링을 예약하고 실행 |
| DOM 반영 | 직접 작성한 코드로 갱신 | 이전 결과와 비교해 바뀐 부분만 반영 |

### 4. API 요청은 로딩·에러·빈 상태를 함께 설계해야 한다

- **근거:** 네트워크 단절, 서버 오류, GitHub API의 시간당 60회 제한처럼 내 코드가 맞아도 요청이 실패하는 경우가 있다.
- **주의할 점:** `fetch`는 403이나 404 응답을 받아도 에러를 던지지 않는다. 따라서 `response.ok`를 확인해 직접 에러로 처리해야 `catch`로 넘어간다.

| 상태 | 처리하지 않으면 | 이 프로젝트의 화면 |
| --- | --- | --- |
| 로딩 | 페이지가 멈춘 것처럼 보인다 | 스피너 + "로딩 중..." |
| 에러 | 이유를 모른 채 빈 화면을 본다 | 안내 문구 + **[다시 시도]** 버튼 |
| 빈 상태 | 오류인지 데이터가 없는 것인지 알 수 없다 | "표시할 프로젝트가 없습니다." |

```js
async function fetchRepos() {
  setProjectState({ status: 'loading' });

  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos`);
    if (!response.ok) throw new Error(`요청 실패 (HTTP ${response.status})`);

    const data = await response.json();
    const repos = data.filter(({ fork }) => !fork);
    setProjectState({ status: repos.length === 0 ? 'empty' : 'success', repos });
  } catch (error) {
    setProjectState({ status: 'error', errorMessage: error.message });
  }
}
```

