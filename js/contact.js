// 1. Flatpickr 날짜 선택 라이브러리 초기화
flatpickr("#visitDate", {
  locale: "ko",
  minDate: "today",
  dateFormat: "Y-m-d"
});

// 2. 폼 요소 및 모달 요소 선택
const contactForm = document.getElementById("contactForm");
const userName = document.getElementById("userName");
const userEmail = document.getElementById("userEmail");
const userPhone = document.getElementById("userPhone");
const inquiryType = document.getElementById("inquiryType");
const visitDate = document.getElementById("visitDate");
const inquiryMessage = document.getElementById("inquiryMessage");
const agreePrivacy = document.getElementById("agreePrivacy");

const userNameError = document.getElementById("userNameError");
const userEmailError = document.getElementById("userEmailError");
const userPhoneError = document.getElementById("userPhoneError");
const inquiryTypeError = document.getElementById("inquiryTypeError");
const inquiryMessageError = document.getElementById("inquiryMessageError");
const agreePrivacyError = document.getElementById("agreePrivacyError");

const successModal = document.getElementById("successModal");
const closeSuccessModalBtn = document.getElementById("closeSuccessModal");
const confirmSuccessModalBtn = document.getElementById("confirmSuccessModal");
const summaryName = document.getElementById("summaryName");
const summaryType = document.getElementById("summaryType");
const summaryDate = document.getElementById("summaryDate");

function showError(inputEl, errorEl, message) {
  if (inputEl) {
    inputEl.classList.add("is-error");
  }
  errorEl.textContent = message;
}

function clearError(inputEl, errorEl) {
  if (inputEl) {
    inputEl.classList.remove("is-error");
  }
  errorEl.textContent = "";
}

function validateForm() {
  let isValid = true;
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^01[0-9]-?\d{3,4}-?\d{4}$/;

  if (userName.value.trim() === "") {
    showError(userName, userNameError, "이름을 입력해 주세요.");
    isValid = false;
  } else {
    clearError(userName, userNameError);
  }

  if (userEmail.value.trim() === "") {
    showError(userEmail, userEmailError, "이메일을 입력해 주세요.");
    isValid = false;
  } else if (!emailPattern.test(userEmail.value.trim())) {
    showError(userEmail, userEmailError, "올바른 이메일 형식으로 입력해 주세요. (예: example@domain.com)");
    isValid = false;
  } else {
    clearError(userEmail, userEmailError);
  }

  if (userPhone.value.trim() === "") {
    showError(userPhone, userPhoneError, "연락처를 입력해 주세요.");
    isValid = false;
  } else if (!phonePattern.test(userPhone.value.trim())) {
    showError(userPhone, userPhoneError, "올바른 휴대폰 번호 형식으로 입력해 주세요. (예: 010-1234-5678)");
    isValid = false;
  } else {
    clearError(userPhone, userPhoneError);
  }

  if (inquiryType.value === "") {
    showError(inquiryType, inquiryTypeError, "문의 유형을 선택해 주세요.");
    isValid = false;
  } else {
    clearError(inquiryType, inquiryTypeError);
  }

  if (inquiryMessage.value.trim().length < 10) {
    showError(inquiryMessage, inquiryMessageError, "문의 내용은 최소 10자 이상 입력해 주세요.");
    isValid = false;
  } else {
    clearError(inquiryMessage, inquiryMessageError);
  }

  if (!agreePrivacy.checked) {
    showError(null, agreePrivacyError, "개인정보 수집 및 이용에 동의해 주세요.");
    isValid = false;
  } else {
    clearError(null, agreePrivacyError);
  }

  return isValid;
}

function openSuccessModal() {
  summaryName.textContent = userName.value.trim();
  summaryType.textContent = inquiryType.value;
  summaryDate.textContent = visitDate.value ? visitDate.value : "미지정";
  successModal.classList.add("is-open");
}

function closeSuccessModal() {
  successModal.classList.remove("is-open");
}

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  if (validateForm()) {
    openSuccessModal();
    contactForm.reset();
  }
});

closeSuccessModalBtn.addEventListener("click", closeSuccessModal);
confirmSuccessModalBtn.addEventListener("click", closeSuccessModal);

successModal.addEventListener("click", function (event) {
  if (event.target === successModal) {
    closeSuccessModal();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && successModal.classList.contains("is-open")) {
    closeSuccessModal();
  }
});