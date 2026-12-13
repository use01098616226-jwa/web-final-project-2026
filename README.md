# 기획서

> **Liquor de Bean — Sunlit Coffee by Day, Spirited Moments by Night**  
> 제주 애월에서 낮에는 스페셜티 커피와 수제 디저트를, 밤에는 성인을 대상으로 일반 커피와 팔각 소주 커피 등 주류 커피를 함께 즐길 수 있는 가상 브랜드 **Liquor de Bean**의 반응형 소개 웹사이트입니다.

---

## 1. 주제·브랜드명·타깃

| 항목 | 내용 |
| :--- | :--- |
| **프로젝트 주제** | 브랜드 소개 (가상 카페 브랜드) |
| **브랜드명** | **Liquor de Bean (리커 드 빈)** — 술(Liquor)과 커피 원두(Bean)의 결합 |
| **브랜드 컨셉** | 낮과 밤의 분위기가 자연스럽게 이어지는 제주 애월 기반의 모던 에디토리얼 감성 카페<br>- **Day (11:00–18:00):** 전 연령 이용 가능한 스페셜티 커피 & 수제 디저트 공간<br>- **Night (18:00–23:00):** 만 19세 이상 성인 전용으로 일반 커피, 주류 커피, 디저트 페어링을 함께 제공하는 저녁 라운지 |
| **핵심 타깃** | **20~30대 감성 카페 방문객, 제주 여행객 및 직장인**<br>- 낮 시간대 채광 좋은 공간에서 커피와 디저트를 즐기고 기록하는 소비층<br>- 저녁 시간대 시끄러운 주점 대신 차분한 공간에서 가벼운 주류 커피로 하루를 마무리하려는 성인 고객 |
| **시그니처 메뉴** | **팔각 소주 커피 (Star Anise Soju Coffee)** *(Night Only · ABV 약 7%)*<br>저온에서 우려낸 팔각(스타아니스) 향을 입힌 전통 증류식 소주에 하우스 스위트 커피 베이스를 블렌딩한 대표 메뉴 (논알코올 변경 가능) |
| **가상 매장 정보** | 주소: 제주특별자치도 제주시 애월읍 애월해안로 422, 2층<br>전화: 064-123-4567 / 이메일: k1zang4@naver.com |

---

## 2. 페이지 구성 (섹션 4개 이상)

공통 `Header`와 `Footer`를 유지하며 메인 페이지(`index.html`)와 예약·문의 페이지(`contact.html`) 총 2페이지로 구성하고, 로고 및 GNB·CTA 버튼으로 양방향 이동이 가능하도록 연결했습니다.

### A. 메인 페이지 (`index.html`) — 총 5개 섹션

| 순서 | 섹션명 (`id`) | 레이아웃 구조 | 주요 콘텐츠 및 기능 |
| :---: | :--- | :--- | :--- |
| **공통** | **Header (`#siteHeader`)** | 상단 고정형 바 (`fixed`) | 로고(`Liquor de Bean`), 앵커 메뉴(`Story`, `Signature`, `Menu`, `Visit`), `Contact` 이동 링크, Day/Night 다크모드 토글(`#themeToggle`), 모바일 햄버거 메뉴(`#menuToggle`) |
| **1** | **Hero (`#hero`)** | 풀스크린 배경 배너 | 카페 전경 배경(`hero-cafe.jpg`) + 어두운 그라데이션 오버레이, Day/Night 운영 시간 뱃지, 영문 메인 슬로건, CTA 버튼 2개(`시그니처 보기`, `예약 & 문의하기`) |
| **2** | **Brand Story (`#story`)** | 2단 스플릿 (이미지 + 텍스트) | 커피 바 사진(`brand-story.jpg`), 브랜드명 의미와 Day/Night 운영 철학, 3가지 핵심 가치(`Daylight Mood`, `Infusion`, `Balance`) |
| **3** | **Signature Spotlight (`#signature`)** | 가로 슬라이더 (`Swiper.js`) | 대표 메뉴 **팔각 소주 커피** 4단계 소개 슬라이드<br>- STEP 01: 팔각(스타아니스) 인퓨징 (`sig-anise.jpg`)<br>- STEP 02: 전통 증류식 소주 (`sig-soju.jpg`)<br>- STEP 03: 하우스 스위트 커피 베이스 (`sig-coffee.jpg`)<br>- STEP 04: 테이스팅 노트 및 페어링 (`sig-final.jpg`) |
| **4** | **Menu Lineup (`#menu`)** | 카테고리 탭 + 2열 메뉴 카드 그리드 | 탭 필터(`All`, `Classic`, `Liquor (Night)`, `Dessert`)로 13종 메뉴 분류<br>- Classic 4종, Liquor 3종, Dessert 6종<br>- 각 항목 클릭 시 **메뉴 상세 모달(`#menuModal`)**로 제공 시간, 도수, 추천 페어링 출력 |
| **5** | **Space & Visit (`#visit`)** | 2컷 공간 갤러리 + 매장 정보 카드 | 낮/밤 매장 공간 사진(`space-day.jpg`, `space-night.jpg`), 주소·운영 시간·전화·이메일·성인 인증 안내, `예약 & 문의하기` 이동 버튼 |
| **공통** | **Footer (`#siteFooter`)** | 에디토리얼 중앙 정렬 푸터 | 좌측 상단 `CONTACT` 레이블, 찾아오시는 길, 네이버 지도 연결(`* Open Map`), 이메일·전화번호, 가상 브랜드 Copyright |

### B. 예약 및 문의하기 페이지 (`contact.html`)

| 영역 | 레이아웃 구조 | 주요 콘텐츠 및 기능 |
| :--- | :--- | :--- |
| **상단 배너 (`.page-banner`)** | 배경 이미지 + 중앙 타이틀 | `RESERVATION & INQUIRY` 영문 레이블, 페이지 제목 및 이용 안내 문구 |
| **메인 영역 (`.contact-section`)** | 상단 2탭 전환 + 단일 중앙 폼 | 상단 탭(`.contact-mode-tabs`)으로 **예약하기(기본)**와 **문의하기** 분리 구성<br>- **예약하기 (`#reservationForm`):** 예약자 성함, 연락처, 이메일, 예약 유형(`Day Lounge` / `Night Salon` / `Private Gathering`), 방문 희망일(`Flatpickr`), 방문 인원, 요청 사항, 개인정보 및 성인 확인 동의 (총 8개 필수 항목)<br>- **문의하기 (`#inquiryForm`):** 성함, 연락처, 이메일, 문의 유형(시설 및 주차 / 예약 변경·취소 / 메뉴·알레르기·주류 / 공간 대관 및 브랜드 협업 / 기타), 문의 내용, 개인정보 동의 (총 6개 필수 항목)<br>- 각 폼 유효성 검사 통과 시 실제 전송 없이 **접수 완료 모달(`#successModal`)** 표시 |

---

## 3. 사용할 라이브러리와 이유

| 라이브러리 | 적용 페이지 및 영역 | 사용 이유 |
| :--- | :--- | :--- |
| **Swiper.js** | `index.html` — `#signature` (`.signature-swiper`) | 시그니처 메뉴인 팔각 소주 커피의 4단계 제조 과정과 테이스팅 노트를 세로로 길게 늘어놓지 않고, 좌우 화살표·페이지네이션·터치 스와이프로 집중도 있게 탐색할 수 있도록 구현하기 위해 사용 |
| **AOS (Animate On Scroll)** | `index.html` — Hero, Story, Signature, Menu, Visit 각 섹션 | 스크롤 위치에 맞춰 텍스트와 이미지가 부드럽게 등장(`fade-up`, `fade-right`, `fade-left`)하게 하여 미니멀한 화면에 리듬감을 주기 위해 사용 |
| **Flatpickr** | `contact.html` — `#reservationForm`의 방문 희망일(`#resDate`) | 브라우저마다 모양이 다른 기본 `date` 입력창 대신 한국어(`ko.js`) 로케일과 오늘 이전 날짜 비활성화(`minDate: "today"`)가 적용된 일관된 달력 UI를 제공하기 위해 사용 |

---

## 4. 필수 요건 배치 계획

| 필수 요건 | 적용 위치 | 구현 방식 |
| :--- | :--- | :--- |
| **1. 반응형** | `index.html`, `contact.html` 전체 (`css/common.css`, `main.css`, `contact.css`) | PC(`1024px` 이상), 태블릿(`1023px` 이하), 모바일(`767px` 이하) 분기점 적용. 모바일에서는 상단 GNB가 숨겨지고 `.hamburger-btn` 클릭 시 드롭다운 메뉴(`.gnb.is-open`)로 전환 |
| **2. 다크모드** | 두 페이지 공통 헤더 `#themeToggle` (`js/common.js`, `css/common.css`) | 버튼 클릭 시 `document.body.classList.toggle("dark-mode")`로 클래스를 전환하고 `:root`와 `body.dark-mode`의 CSS 변수로 전체 색상 전환. `localStorage`를 활용해 페이지 이동 시에도 모드 유지 |
| **3. 모달** | `index.html` (`#menuModal`), `contact.html` (`#successModal`) | 메뉴 항목 클릭 시 상세 정보 모달, 예약·문의 폼 검증 통과 시 완료 모달 출력. 닫기 버튼(`X`), 배경 클릭, `Escape` 키로 닫기 지원 |
| **4. 폼 에러 확인** | `contact.html` (`#reservationForm`, `#inquiryForm`, `js/contact.js`) | 공백 확인, 휴대폰(`phonePattern`)·이메일(`emailPattern`) 정규식 검사, 10자 이상 입력, 체크박스 동의 확인 후 `.is-error` 강조 및 각 항목 하단 `.error-msg` 표시 |
| **5. 라이브러리** | `index.html` (Swiper, AOS), `contact.html` (Flatpickr) | CDN 외부 연결 후 각 전용 JS 파일(`js/main.js`, `js/contact.js`)에서 초기화해 슬라이드 전환, 스크롤 애니메이션, 한국어 달력 선택 기능이 실제 동작하도록 구성 |

---

## 5. 구현 과정 중 추가 및 수정 사항

초기 기획을 바탕으로 구현 및 테스트를 진행하며 디자인 완성도와 사용성을 높이기 위해 아래 항목을 보완했습니다.

* **에디토리얼 미니멀 스타일 개편:** 둥근 모서리(`border-radius`)와 그림자를 제거하고 직각 프레임, 얇은 구분선, 세리프·산세리프 서체 조합으로 변경했으며, 컬러 변수를 화이트·딥 블랙 기반(`#ffffff` / `#111111`, 포인트 `#8c765a` / `#c9ae85`)으로 재정의했습니다.
* **다크모드 클래스 토글 및 상태 유지:** `[data-theme="dark"]` 대신 `body.dark-mode` 클래스 토글 방식으로 구현하고, `localStorage`에 테마를 저장해 `index.html`과 `contact.html` 간 이동 시에도 Night 모드가 유지되도록 개선했습니다.
* **스크롤 연동 헤더 및 PC 섹션 휠 스크롤:** 최상단에서는 반투명 검정 헤더(`rgba(17, 17, 17, 0.45)`)로 표시되다가 스크롤(`window.scrollY > 40`) 시 `.is-scrolled` 클래스가 붙어 불투명 배경으로 전환되도록 했고, PC 메인 화면(`1024px` 이상)에서 `.snap-section` 단위 휠 스크롤을 추가했습니다.
* **AOS 미노출 오류 해결 및 메뉴 가독성 개선:** 메뉴 탭 필터링으로 섹션 높이가 줄어들 때 하단 `Space & Visit` 콘텐츠가 나타나지 않던 오류를 탭 전환 직후 `AOS.refreshHard()` 호출로 해결했습니다. 또한 탭 전환 시 `.is-switching` 페이드 애니메이션을 적용하고, Night 모드에서 메뉴 카드 배경(`var(--bg-card)`)과 선택 강조(`.is-selected`, `var(--bg-card-hover)`)를 추가해 가독성을 확보했습니다.
* **제주 매장 정보 반영 및 푸터·문의 페이지 개편:** 매장 주소를 제주 애월로 구체화하고 푸터를 `CONTACT` 중심의 에디토리얼 중앙 정렬 형태로 개편했습니다. `contact.html`은 푸터와 중복되던 좌측 정보 영역을 제거하고 상단 탭으로 **예약하기(방문 희망일 포함)**와 **문의하기(방문 희망일 제외)**를 분리했으며, `body.dark-mode .flatpickr-calendar` 스타일을 추가해 다크모드 달력 가독성을 보완했습니다.

---

## 6. 코드 설명

### 문항 1. JavaScript: 다크모드 토글 흐름

1. **클릭 이벤트 연결 (`index.html`, `contact.html`, `js/common.js`)**
   * 두 페이지의 공통 헤더(`<header class="site-header" id="siteHeader">`) 안에 다크모드 전환 버튼(`<button type="button" id="themeToggle" class="theme-toggle">Night</button>`)을 배치했습니다.
   * `js/common.js`에서 `document.getElementById("themeToggle")`로 해당 버튼 요소를 가져와 `themeToggle` 변수에 저장한 뒤, `themeToggle.addEventListener("click", toggleTheme);`로 `click` 이벤트를 연결했습니다.

2. **이벤트 실행 함수의 동작 (`js/common.js`)**
   * 사용자가 `#themeToggle` 버튼을 클릭하면 `toggleTheme()` 함수가 실행됩니다.
   * 이 함수는 `<body>`의 다크모드 클래스를 전환한 뒤, `document.body.classList.contains("dark-mode")`로 현재 상태를 판별해 다크모드가 켜졌으면 버튼 텍스트(`themeToggle.textContent`)를 `"Day"`로 바꾸고 `localStorage.setItem("theme", "dark")`로 저장합니다. 반대로 해제되었으면 버튼 텍스트를 `"Night"`로 바꾸고 `"light"`를 저장합니다.
   * 페이지가 새로 열리거나 이동할 때는 초기 실행 함수 `applySavedTheme()`가 `localStorage.getItem("theme")` 값을 읽어 `"dark"`이면 `document.body.classList.add("dark-mode")`를 적용해 두 페이지 간 테마 상태를 유지합니다.

3. **JS에서 클래스를 추가·제거하는 방식 (`js/common.js`)**
   * `document.body.classList.toggle("dark-mode");` 메서드를 사용해 `<body>` 요소에 `dark-mode` 클래스가 없으면 추가하고, 이미 존재하면 제거합니다.

   ```javascript
   // js/common.js
   const themeToggle = document.getElementById("themeToggle");

   function applySavedTheme() {
     const savedTheme = localStorage.getItem("theme");

     if (savedTheme === "dark") {
       document.body.classList.add("dark-mode");
       if (themeToggle) {
         themeToggle.textContent = "Day";
       }
     } else {
       document.body.classList.remove("dark-mode");
       if (themeToggle) {
         themeToggle.textContent = "Night";
       }
     }
   }

   function toggleTheme() {
     document.body.classList.toggle("dark-mode");

     if (document.body.classList.contains("dark-mode")) {
       themeToggle.textContent = "Day";
       localStorage.setItem("theme", "dark");
     } else {
       themeToggle.textContent = "Night";
       localStorage.setItem("theme", "light");
     }
   }

   applySavedTheme();

   if (themeToggle) {
     themeToggle.addEventListener("click", toggleTheme);
   }
   ```

4. **CSS에서 해당 클래스로 색상이 바뀌는 원리 (`css/common.css`, `css/main.css`, `css/contact.css`)**
   * `css/common.css`의 `:root` 선택자에 라이트 모드 기본 색상을 CSS 변수로 선언하고, `body`와 하위 요소들이 `background-color: var(--bg-main);`, `color: var(--text-main);`처럼 변수를 참조하도록 작성했습니다.
   * JS에 의해 `<body>`에 `dark-mode` 클래스가 추가되면 `body.dark-mode` 선택자가 활성화되면서 동일한 이름의 CSS 변수 값이 다크모드 색상으로 재정의됩니다. 또한 `css/main.css`의 `body.dark-mode .hero-overlay`와 `css/contact.css`의 `body.dark-mode .flatpickr-calendar`가 함께 적용되어 히어로 오버레이와 달력 UI까지 어두운 테마로 즉시 전환됩니다.

   ```css
   /* css/common.css */
   :root {
     --bg-main: #ffffff;
     --bg-sub: #f4f4f4;
     --bg-card: #ffffff;
     --bg-card-hover: #f5f2ed;
     --text-main: #111111;
     --text-sub: #555555;
     --text-muted: #828282;
     --accent: #8c765a;
     --border-color: #e4e4e4;
     --border-strong: #111111;
     --header-scrolled-bg: #ffffff;
     --error-color: #b83227;
   }

   body.dark-mode {
     --bg-main: #111111;
     --bg-sub: #181818;
     --bg-card: #1f1e1c;
     --bg-card-hover: #2d2b27;
     --text-main: #f5f3ef;
     --text-sub: #c6c1b9;
     --text-muted: #9b958c;
     --accent: #c9ae85;
     --border-color: #32302c;
     --border-strong: #f5f3ef;
     --header-scrolled-bg: rgba(17, 17, 17, 0.96);
     --error-color: #ef8378;
   }

   body {
     background-color: var(--bg-main);
     color: var(--text-main);
     transition: background-color 0.3s ease, color 0.3s ease;
   }
   ```

---

### 문항 2. HTML + CSS: 반응형 영역 설명 (공통 헤더 GNB 및 모바일 햄버거 메뉴)

1. **HTML 구조 (`index.html`, `contact.html`)**
   * 최상위 `<header class="site-header" id="siteHeader">` 내부에 가운데 정렬 래퍼 `<div class="container header-inner">`를 두고, 좌측 로고(`<a href="index.html" class="logo">`), 중앙 네비게이션(`<nav class="gnb" id="gnb">`와 `<ul class="nav-list">`), 우측 기능 버튼 묶음(`<div class="header-actions">` 내부의 `#themeToggle`과 `<button type="button" id="menuToggle" class="hamburger-btn">`)으로 구성했습니다.

   ```html
   <header class="site-header" id="siteHeader">
     <div class="container header-inner">
       <a href="index.html" class="logo">Liquor de Bean</a>

       <nav class="gnb" id="gnb" aria-label="주 메뉴">
         <ul class="nav-list">
           <li><a href="#story">Story</a></li>
           <li><a href="#signature">Signature</a></li>
           <li><a href="#menu">Menu</a></li>
           <li><a href="#visit">Visit</a></li>
           <li><a href="contact.html">Contact</a></li>
         </ul>
       </nav>

       <div class="header-actions">
         <button type="button" id="themeToggle" class="theme-toggle" aria-label="다크모드 전환">
           Night
         </button>
         <button type="button" id="menuToggle" class="hamburger-btn" aria-label="모바일 메뉴 열기" aria-expanded="false">
           <span></span>
           <span></span>
           <span></span>
         </button>
       </div>
     </div>
   </header>
   ```

2. **미디어쿼리 조건 및 변경되는 CSS 속성 (`css/common.css`)**
   * **기본 상태 (PC·태블릿, `768px` 이상):**
     * `.header-inner`: `display: flex; align-items: center; justify-content: space-between; height: 78px;`로 로고·GNB·버튼을 가로 한 줄에 양끝 배치합니다.
     * `.logo`: `font-size: 1.45rem;`으로 표시합니다.
     * `.nav-list`: `display: flex; align-items: center; gap: 36px;`으로 5개 메뉴 항목을 `36px` 간격의 가로 1열로 나열합니다.
     * `.hamburger-btn`: `display: none;`으로 숨김 처리합니다.
   * **모바일 조건 (`@media (max-width: 767px)`):**
     * `.header-inner`: `height`를 `78px`에서 `66px`로 줄여 좁은 화면의 상단 점유 공간을 최소화합니다.
     * `.logo`: `font-size`를 `1.45rem`에서 `1.15rem`으로 축소해 우측 버튼들과 겹치지 않도록 합니다.
     * `.hamburger-btn`: `display`를 `none`에서 `flex`로 변경해 3줄 햄버거 아이콘을 노출합니다.
     * `.gnb`: `display: none;`으로 기본 숨김 처리하고, `position: absolute; top: 66px; left: 0; width: 100%; background-color: var(--bg-main); color: var(--text-main); border-bottom: 1px solid var(--border-color); padding: 24px;` 속성을 부여해 열렸을 때 헤더 바로 아래(`top: 66px`)에 전체 너비 드롭다운 패널로 배치되도록 합니다.
     * `.gnb.is-open`: `js/common.js`의 `toggleMobileMenu()`가 `#menuToggle` 클릭 시 `.gnb`에 `is-open` 클래스를 토글하면 `display: block;`이 적용되어 숨겨진 메뉴 패널이 나타납니다.
     * `.nav-list`: `flex-direction: column; align-items: flex-start; gap: 18px;`로 축 방향을 세로로 바꾸고 항목 간격을 `36px`에서 `18px`로 좁혀 모바일 터치에 적합한 목록 형태로 전환합니다.

   ```css
   /* css/common.css — 기본 (768px 이상) */
   .header-inner {
     display: flex;
     align-items: center;
     justify-content: space-between;
     height: 78px;
   }

   .logo {
     font-size: 1.45rem;
   }

   .nav-list {
     display: flex;
     align-items: center;
     gap: 36px;
   }

   .hamburger-btn {
     display: none;
     flex-direction: column;
     justify-content: center;
     gap: 6px;
     width: 34px;
     height: 34px;
     padding: 4px;
   }

   /* css/common.css — 모바일 (767px 이하) */
   @media (max-width: 767px) {
     .header-inner {
       height: 66px;
     }

     .logo {
       font-size: 1.15rem;
     }

     .hamburger-btn {
       display: flex;
     }

     .gnb {
       display: none;
       position: absolute;
       top: 66px;
       left: 0;
       width: 100%;
       background-color: var(--bg-main);
       color: var(--text-main);
       border-bottom: 1px solid var(--border-color);
       padding: 24px;
     }

     .gnb.is-open {
       display: block;
     }

     .nav-list {
       flex-direction: column;
       align-items: flex-start;
       gap: 18px;
     }
   }
   ```

3. **화면 변화 결과**
   * 화면 너비가 `768px` 이상일 때는 `78px` 높이의 상단 바에 로고, 가로 5개 메뉴, `Night/Day` 버튼이 한 줄로 여유 있게 표시됩니다.
   * 화면 너비가 `767px` 이하로 줄어들면 상단 바 높이가 `66px`로 컴팩트해지고 로고 크기가 줄어들면서 가로 메뉴는 사라지고 우측에 햄버거 버튼이 나타납니다. 햄버거 버튼을 누르면 헤더 바로 아래로 전체 폭의 세로 메뉴 패널이 펼쳐지며, 메뉴 링크를 클릭하면 다시 자동으로 닫힙니다.