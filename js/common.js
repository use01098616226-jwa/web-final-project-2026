const siteHeader = document.getElementById("siteHeader");
const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const gnb = document.getElementById("gnb");
const navLinks = document.querySelectorAll(".nav-list a");

// 1. 저장된 테마 불러오기 (페이지 이동 시 Night 모드 유지)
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

// 2. 다크모드 토글 및 상태 저장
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

// 3. 스크롤 시 상단 헤더 투명 검정 -> 흰색(다크모드 시 딥 차콜) 전환
function handleHeaderScroll() {
  if (!siteHeader) {
    return;
  }

  if (window.scrollY > 40) {
    siteHeader.classList.add("is-scrolled");
  } else {
    siteHeader.classList.remove("is-scrolled");
  }
}

// 4. 모바일 GNB 햄버거 메뉴 토글
function toggleMobileMenu() {
  const isOpen = gnb.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

applySavedTheme();
handleHeaderScroll();

window.addEventListener("scroll", handleHeaderScroll);

if (themeToggle) {
  themeToggle.addEventListener("click", toggleTheme);
}

if (menuToggle && gnb) {
  menuToggle.addEventListener("click", toggleMobileMenu);

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      gnb.classList.remove("is-open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}