// 1. AOS 스크롤 애니메이션 초기화
AOS.init({
  duration: 700,
  once: true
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

// 3. 메뉴 카테고리 탭 필터링
const tabButtons = document.querySelectorAll(".tab-btn");
const menuCards = document.querySelectorAll(".menu-card");

tabButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const selectedCategory = button.dataset.category;

    tabButtons.forEach(function (btn) {
      btn.classList.remove("is-active");
    });
    button.classList.add("is-active");

    menuCards.forEach(function (card) {
      if (selectedCategory === "all" || card.dataset.category === selectedCategory) {
        card.classList.remove("is-hidden");
      } else {
        card.classList.add("is-hidden");
      }
    });
  });
});

// 4. 메뉴 상세 모달 열기/닫기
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

function openMenuModal(button) {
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