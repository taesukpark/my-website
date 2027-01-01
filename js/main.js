// =========================================================
// 설정값 (README에 명시)
// =========================================================
const GITHUB_USERNAME = 'taesukpark';      // ← GitHub 아이디
const SCROLL_TOP_THRESHOLD = 300;     // 스크롤 탑 버튼이 나타나는 기준(px)
const NAV_SCROLL_THRESHOLD = 60;      // 네비게이션 배경이 바뀌는 기준(px)
const REVEAL_THRESHOLD = 0.2;         // Intersection Observer 임계값
const THEME_KEY = 'theme';            // 로컬스토리지 키
const FORMSPREE_ENDPOINT = '';        // ← Formspree 폼 주소 (예: 'https://formspree.io/f/abcd1234')

// =========================================================
// DOM 요소 선택
// =========================================================
const root = document.documentElement;
const header = document.querySelector('#header');
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
const navLinks = document.querySelectorAll('.nav__link');
const themeToggle = document.querySelector('#theme-toggle');
const scrollTopBtn = document.querySelector('#scroll-top');
const revealEls = document.querySelectorAll('.reveal');
const projectsStatus = document.querySelector('#projects-status');
const projectsGrid = document.querySelector('#projects-grid');
const filtersEl = document.querySelector('#filters');
const form = document.querySelector('#contact-form');
const formSuccess = document.querySelector('#form-success');

// =========================================================
// a. 햄버거 메뉴 토글
// =========================================================
const toggleMenu = () => {
  const isOpen = navMenu.classList.toggle('active');
  hamburger.classList.toggle('active');
  hamburger.setAttribute('aria-expanded', String(isOpen));
  hamburger.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
};

const closeMenu = () => {
  navMenu.classList.remove('active');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.setAttribute('aria-label', '메뉴 열기');
};

hamburger.addEventListener('click', toggleMenu);

// =========================================================
// b. 부드러운 스크롤 (앵커 링크)
// =========================================================
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href');
    const target = targetId.length > 1 ? document.querySelector(targetId) : null;
    if (!target) return;

    event.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
    closeMenu(); // 모바일에서 메뉴 클릭 후 닫기
  });
});

// =========================================================
// c. 스크롤 탑 버튼 + d. 네비게이션 스타일 변경 (scroll 이벤트)
// =========================================================
const handleScroll = () => {
  const { scrollY } = window; // 구조분해 할당
  scrollTopBtn.classList.toggle('show', scrollY >= SCROLL_TOP_THRESHOLD);
  header.classList.toggle('scrolled', scrollY >= NAV_SCROLL_THRESHOLD);
};

window.addEventListener('scroll', handleScroll);
handleScroll();

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =========================================================
// e. 다크 모드 (상태 → 렌더링 흐름 #1)
//    클릭(이벤트) → theme 상태 변경 → data-theme 속성 변경(렌더링)
// =========================================================
const getInitialTheme = () => {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved) return saved;
  // 보너스: 시스템 다크 모드 감지
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

let theme = getInitialTheme();

const renderTheme = () => {
  root.setAttribute('data-theme', theme);
  themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환');
};

themeToggle.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark'; // 상태 변경
  localStorage.setItem(THEME_KEY, theme);       // 상태 유지
  renderTheme();                                 // 화면 업데이트
});

renderTheme();

// =========================================================
// f. 스크롤 애니메이션 (Intersection Observer)
// =========================================================
// 섹션의 20%가 보이거나, 섹션이 화면 높이의 20%만큼 보이면 나타남
// (세로로 아주 긴 섹션은 20%가 한 화면에 다 들어오지 않아 두 번째 조건이 필요)
const REVEAL_STEPS = Array.from({ length: 21 }, (_, i) => (REVEAL_THRESHOLD * i) / 20);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(({ intersectionRatio, intersectionRect, target }) => {
      const isRevealed =
        intersectionRatio >= REVEAL_THRESHOLD ||
        intersectionRect.height >= window.innerHeight * REVEAL_THRESHOLD;

      if (isRevealed) {
        target.classList.add('visible');
        observer.unobserve(target); // 한 번만 실행
      }
    });
  },
  { threshold: REVEAL_STEPS }
);

revealEls.forEach((el) => observer.observe(el));

// =========================================================
// 보너스: Hero 타이핑 효과
// =========================================================
const typingEl = document.querySelector('#typing-text');
const phrases = ['웹 개발자를 꿈꾸는 교육생', '반응형 웹을 만드는 사람', '문제를 해결하는 개발자'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typeLoop = () => {
  const current = phrases[phraseIndex];
  charIndex += isDeleting ? -1 : 1;
  typingEl.textContent = current.slice(0, charIndex);

  let delay = isDeleting ? 50 : 110;
  if (!isDeleting && charIndex === current.length) {
    delay = 1600;
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 400;
  }
  setTimeout(typeLoop, delay);
};

typeLoop();

// =========================================================
// GitHub API 연동 (상태 → 렌더링 흐름 #2, #4)
//   API 호출 → status 상태(loading/success/error/empty) → Projects 렌더링
//   필터 클릭 → filter 상태 변경 → 프로젝트 목록 다시 렌더링
// =========================================================
const projectState = {
  status: 'idle', // 'loading' | 'success' | 'error' | 'empty'
  repos: [],
  filter: 'All',
  errorMessage: '',
};

const setProjectState = (newState) => {
  Object.assign(projectState, newState);
  renderProjects();
};

// 사용자 입력이 아닌 API 데이터도 HTML에 넣기 전에 이스케이프
const escapeHTML = (str = '') =>
  str.replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

const createCard = ({ name, description, html_url, language, stargazers_count, updated_at }) => `
  <article class="project-card">
    <h3>${escapeHTML(name)}</h3>
    <p>${escapeHTML(description || '설명이 없습니다.')}</p>
    <div class="project-card__meta">
      <span>💻 ${escapeHTML(language || 'N/A')}</span>
      <span>⭐ ${stargazers_count}</span>
      <span>🕒 ${new Date(updated_at).toLocaleDateString('ko-KR')}</span>
    </div>
    <a class="project-card__link" href="${escapeHTML(html_url)}" target="_blank" rel="noopener noreferrer">저장소 보기 →</a>
  </article>
`;

const renderFilters = () => {
  const languages = ['All', ...new Set(projectState.repos.map(({ language }) => language).filter(Boolean))];

  filtersEl.innerHTML = projectState.status === 'success'
    ? languages
        .map((lang) => `<button type="button" class="filter-btn ${lang === projectState.filter ? 'active' : ''}" data-lang="${escapeHTML(lang)}">${escapeHTML(lang)}</button>`)
        .join('')
    : '';
};

const renderProjects = () => {
  const { status, repos, filter, errorMessage } = projectState;
  projectsGrid.innerHTML = '';
  projectsStatus.innerHTML = '';

  if (status === 'loading') {
    projectsStatus.innerHTML = `
      <div class="status-box">
        <div class="spinner" role="status" aria-label="로딩 중"></div>
        <p>로딩 중...</p>
      </div>`;
  } else if (status === 'error') {
    projectsStatus.innerHTML = `
      <div class="status-box status-box--error">
        <p>프로젝트를 불러올 수 없습니다.</p>
        <p>${escapeHTML(errorMessage)}</p>
        <button type="button" class="btn btn--primary" id="retry-btn">다시 시도</button>
      </div>`;
    document.querySelector('#retry-btn').addEventListener('click', fetchRepos);
  } else if (status === 'empty') {
    projectsStatus.innerHTML = `<div class="status-box"><p>표시할 프로젝트가 없습니다.</p></div>`;
  } else if (status === 'success') {
    const visible = filter === 'All' ? repos : repos.filter(({ language }) => language === filter);
    projectsGrid.innerHTML = visible.map(createCard).join('');
  }

  renderFilters();
};

// 필터 버튼 클릭 (이벤트 위임)
filtersEl.addEventListener('click', (event) => {
  const button = event.target.closest('.filter-btn');
  if (!button) return;
  setProjectState({ filter: button.dataset.lang });
});

async function fetchRepos() {
  setProjectState({ status: 'loading', errorMessage: '' });

  try {
    const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=30`);

    if (response.status === 403) {
      throw new Error('GitHub API 요청 한도(시간당 60회)를 초과했습니다. 잠시 후 다시 시도해 주세요.');
    }
    if (!response.ok) {
      throw new Error(`요청 실패 (HTTP ${response.status})`);
    }

    const data = await response.json();
    const repos = data.filter(({ fork }) => !fork); // 포크한 저장소 제외

    setProjectState(
      repos.length === 0
        ? { status: 'empty', repos: [] }
        : { status: 'success', repos, filter: 'All' }
    );
  } catch (error) {
    setProjectState({ status: 'error', errorMessage: error.message });
  }
}

fetchRepos();

// =========================================================
// Contact 폼 유효성 검사 (상태 → 렌더링 흐름 #3)
//   input/submit → errors 상태 변경 → 에러 메시지 표시/숨김
// =========================================================
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const submitBtn = form.querySelector('button[type="submit"]');

// 폼 아래 안내 문구 표시 (실패하면 에러 스타일 사용)
const renderFormStatus = (message, isError = false) => {
  formSuccess.className = isError ? 'form__error' : 'form__success';
  formSuccess.textContent = message;
};

const validators = {
  name: (value) => (value.trim() ? '' : '이름을 입력해 주세요.'),
  email: (value) => {
    if (!value.trim()) return '이메일을 입력해 주세요.';
    return EMAIL_REGEX.test(value.trim()) ? '' : '올바른 이메일 형식이 아닙니다.';
  },
  message: (value) => (value.trim() ? '' : '메시지를 입력해 주세요.'),
};

const renderFieldError = (field, message) => {
  const input = form.querySelector(`#${field}`);
  const errorEl = form.querySelector(`#${field}-error`);
  errorEl.textContent = message;
  input.classList.toggle('invalid', Boolean(message));
  input.setAttribute('aria-invalid', String(Boolean(message)));
};

const validateField = (field) => {
  const message = validators[field](form.elements[field].value);
  renderFieldError(field, message);
  return message === '';
};

// 입력 중 실시간 검증 (input 이벤트)
Object.keys(validators).forEach((field) => {
  form.elements[field].addEventListener('input', () => {
    validateField(field);
    renderFormStatus('');
  });
});

// 제출 (submit 이벤트)
form.addEventListener('submit', async (event) => {
  event.preventDefault(); // 페이지 새로고침 방지

  const results = Object.keys(validators).map(validateField);
  const isValid = results.every(Boolean);

  if (!isValid) {
    renderFormStatus('');
    return;
  }

  // Formspree 연결 전: 전송하지 않고 입력 확인까지만 안내
  if (!FORMSPREE_ENDPOINT) {
    renderFormStatus('입력 내용을 확인했습니다. 실제 전송 기능은 준비 중입니다.');
    return;
  }

  const formData = new FormData(form);
  submitBtn.disabled = true; // 중복 전송 방지
  renderFormStatus('전송 중...');

  try {
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: formData,
      headers: { Accept: 'application/json' },
    });
    if (!response.ok) throw new Error(`전송 실패 (HTTP ${response.status})`);

    form.reset();
    renderFormStatus(`${formData.get('name').trim()}님, 메시지가 성공적으로 전송되었습니다. 감사합니다!`);
  } catch (error) {
    renderFormStatus('메시지를 전송하지 못했습니다. 잠시 후 다시 시도해 주세요.', true);
  } finally {
    submitBtn.disabled = false;
  }
});

// =========================================================
// 기타: 푸터 연도, GitHub 링크
// =========================================================
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#github-link').href = `https://github.com/${GITHUB_USERNAME}`;
