// 1. AOS 스크롤 애니메이션 초기화
AOS.init({
  duration: 700,
  once: true,
  offset: 40
});

// 2. Swiper 시그니처 슬라이더 초기화
new Swiper(".signature-swiper", {
  loop: true,
  spaceBetween: 24,
  pagination: {
    el: ".swiper-pagination",
    clickable: true
  },
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev"
  }
});

// 3. 메뉴 카테고리 탭 부드러운 전환 + AOS 위치 재계산
const tabButtons = document.querySelectorAll(".tab-btn");
const menuGrid = document.getElementById("menuGrid");
const menuCards = document.querySelectorAll(".menu-card");

tabButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const selectedCategory = button.dataset.category;

    tabButtons.forEach(function (btn) {
      btn.classList.remove("is-active");
    });
    button.classList.add("is-active");

    menuGrid.classList.add("is-switching");

    setTimeout(function () {
      menuCards.forEach(function (card) {
        if (selectedCategory === "all" || card.dataset.category === selectedCategory) {
          card.classList.remove("is-hidden");
        } else {
          card.classList.add("is-hidden");
        }
      });

      menuGrid.classList.remove("is-switching");

      // 메뉴 높이 변화 후 아래 Space & Visit 섹션이 안 뜨는 오류 방지
      AOS.refreshHard();
    }, 180);
  });
});

// 4. 메뉴 상세 모달 열기/닫기 및 선택 상태 표시
const menuButtons = document.querySelectorAll(".menu-item-btn");
const menuModal = document.getElementById("menuModal");
const closeMenuModalBtn = document.getElementById("closeMenuModal");

const modalMenuEng = document.getElementById("modalMenuEng");
const modalMenuTitle = document.getElementById("modalMenuTitle");
const modalMenuPrice = document.getElementById("modalMenuPrice");
const modalMenuDesc = document.getElementById("modalMenuDesc");
const modalMenuTime = document.getElementById("modalMenuTime");
const modalMenuAbv = document.getElementById("modalMenuAbv");
const modalMenuPairing = document.getElementById("modalMenuPairing");

function clearSelectedMenu() {
  menuButtons.forEach(function (btn) {
    btn.classList.remove("is-selected");
  });
}

function openMenuModal(button) {
  clearSelectedMenu();
  button.classList.add("is-selected");

  modalMenuEng.textContent = button.dataset.eng;
  modalMenuTitle.textContent = button.dataset.name;
  modalMenuPrice.textContent = button.dataset.price;
  modalMenuDesc.textContent = button.dataset.desc;
  modalMenuTime.textContent = button.dataset.time;
  modalMenuAbv.textContent = button.dataset.abv;
  modalMenuPairing.textContent = button.dataset.pairing;

  menuModal.classList.add("is-open");
}

function closeMenuModal() {
  menuModal.classList.remove("is-open");
  clearSelectedMenu();
}

menuButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    openMenuModal(button);
  });
});

closeMenuModalBtn.addEventListener("click", closeMenuModal);

menuModal.addEventListener("click", function (event) {
  if (event.target === menuModal) {
    closeMenuModal();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && menuModal.classList.contains("is-open")) {
    closeMenuModal();
  }
});

// 5. PC 화면 섹션 단위 마우스 휠 스크롤
const snapSections = Array.from(document.querySelectorAll(".snap-section"));
let isWheelScrolling = false;

function getCurrentSectionIndex() {
  const scrollMid = window.scrollY + window.innerHeight * 0.35;

  for (let i = snapSections.length - 1; i >= 0; i--) {
    if (scrollMid >= snapSections[i].offsetTop) {
      return i;
    }
  }
  return 0;
}

window.addEventListener("wheel", function (event) {
  if (window.innerWidth < 1024 || menuModal.classList.contains("is-open")) {
    return;
  }

  if (Math.abs(event.deltaY) < 10) {
    return;
  }

  if (isWheelScrolling) {
    event.preventDefault();
    return;
  }

  const currentIndex = getCurrentSectionIndex();
  const currentSection = snapSections[currentIndex];
  const rect = currentSection.getBoundingClientRect();

  // 아래로 스크롤: 현재 섹션 하단에 도달했으면 다음 섹션으로 이동
  if (event.deltaY > 0) {
    const atSectionBottom = rect.bottom <= window.innerHeight + 16;

    if (atSectionBottom && currentIndex < snapSections.length - 1) {
      event.preventDefault();
      isWheelScrolling = true;
      snapSections[currentIndex + 1].scrollIntoView({ behavior: "smooth" });
      setTimeout(function () {
        isWheelScrolling = false;
      }, 650);
    }
  } else {
    // 위로 스크롤: 현재 섹션 상단에 도달했으면 이전 섹션으로 이동
    const atSectionTop = rect.top >= -16;

    if (atSectionTop && currentIndex > 0) {
      event.preventDefault();
      isWheelScrolling = true;
      snapSections[currentIndex - 1].scrollIntoView({ behavior: "smooth" });
      setTimeout(function () {
        isWheelScrolling = false;
      }, 650);
    }
  }
}, { passive: false });