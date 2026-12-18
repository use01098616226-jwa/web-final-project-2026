// 1. Flatpickr 날짜 선택 초기화 (예약하기 폼 전용)
flatpickr("#resDate", {
  locale: "ko",
  minDate: "today",
  dateFormat: "Y-m-d"
});

// 2. 예약하기 / 문의하기 탭 전환
const contactTabButtons = document.querySelectorAll(".contact-tab-btn");
const contactPanels = document.querySelectorAll(".contact-panel");

contactTabButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const targetId = button.dataset.panel;

    contactTabButtons.forEach(function (btn) {
      btn.classList.remove("is-active");
    });
    button.classList.add("is-active");

    contactPanels.forEach(function (panel) {
      if (panel.id === targetId) {
        panel.classList.add("is-active");
      } else {
        panel.classList.remove("is-active");
      }
    });
  });
});

// 3. 공통 에러 표시 함수 및 모달 요소
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^01[0-9]-?\d{3,4}-?\d{4}$/;

const successModal = document.getElementById("successModal");
const closeSuccessModalBtn = document.getElementById("closeSuccessModal");
const confirmSuccessModalBtn = document.getElementById("confirmSuccessModal");
const successModalTitle = document.getElementById("successModalTitle");
const successModalDesc = document.getElementById("successModalDesc");
const summaryName = document.getElementById("summaryName");
const summaryType = document.getElementById("summaryType");
const summaryDateRow = document.getElementById("summaryDateRow");
const summaryDate = document.getElementById("summaryDate");
const summaryGuestsRow = document.getElementById("summaryGuestsRow");
const summaryGuests = document.getElementById("summaryGuests");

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

function openSuccessModal(data) {
  successModalTitle.textContent = data.title;
  successModalDesc.textContent = data.desc;
  summaryName.textContent = data.name;
  summaryType.textContent = data.type;

  if (data.date) {
    summaryDateRow.style.display = "flex";
    summaryDate.textContent = data.date;
  } else {
    summaryDateRow.style.display = "none";
  }

  if (data.guests) {
    summaryGuestsRow.style.display = "flex";
    summaryGuests.textContent = data.guests;
  } else {
    summaryGuestsRow.style.display = "none";
  }

  successModal.classList.add("is-open");
}

function closeSuccessModal() {
  successModal.classList.remove("is-open");
}

// 4. 예약하기 폼 검증
const reservationForm = document.getElementById("reservationForm");

reservationForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const resName = document.getElementById("resName");
  const resPhone = document.getElementById("resPhone");
  const resEmail = document.getElementById("resEmail");
  const resType = document.getElementById("resType");
  const resDate = document.getElementById("resDate");
  const resGuests = document.getElementById("resGuests");
  const resMessage = document.getElementById("resMessage");
  const resAgree = document.getElementById("resAgree");

  let isValid = true;

  if (resName.value.trim() === "") {
    showError(resName, document.getElementById("resNameError"), "예약자 성함을 입력해 주세요.");
    isValid = false;
  } else {
    clearError(resName, document.getElementById("resNameError"));
  }

  if (!phonePattern.test(resPhone.value.trim())) {
    showError(resPhone, document.getElementById("resPhoneError"), "올바른 휴대폰 번호를 입력해 주세요. (예: 010-1234-5678)");
    isValid = false;
  } else {
    clearError(resPhone, document.getElementById("resPhoneError"));
  }

  if (!emailPattern.test(resEmail.value.trim())) {
    showError(resEmail, document.getElementById("resEmailError"), "올바른 이메일 형식으로 입력해 주세요.");
    isValid = false;
  } else {
    clearError(resEmail, document.getElementById("resEmailError"));
  }

  if (resType.value === "") {
    showError(resType, document.getElementById("resTypeError"), "예약 유형을 선택해 주세요.");
    isValid = false;
  } else {
    clearError(resType, document.getElementById("resTypeError"));
  }

  if (resDate.value.trim() === "") {
    showError(resDate, document.getElementById("resDateError"), "방문 희망일을 선택해 주세요.");
    isValid = false;
  } else {
    clearError(resDate, document.getElementById("resDateError"));
  }

  if (resGuests.value === "") {
    showError(resGuests, document.getElementById("resGuestsError"), "방문 인원을 선택해 주세요.");
    isValid = false;
  } else {
    clearError(resGuests, document.getElementById("resGuestsError"));
  }

  if (resMessage.value.trim().length < 10) {
    showError(resMessage, document.getElementById("resMessageError"), "요청 사항은 최소 10자 이상 입력해 주세요.");
    isValid = false;
  } else {
    clearError(resMessage, document.getElementById("resMessageError"));
  }

  if (!resAgree.checked) {
    showError(null, document.getElementById("resAgreeError"), "개인정보 수집 및 이용 안내에 동의해 주세요.");
    isValid = false;
  } else {
    clearError(null, document.getElementById("resAgreeError"));
  }

  if (isValid) {
    openSuccessModal({
      title: "예약 신청이 접수되었습니다",
      desc: "좌석 확인 후 입력하신 연락처로 예약 확정 안내를 드리겠습니다.",
      name: resName.value.trim(),
      type: resType.value,
      date: resDate.value,
      guests: resGuests.value
    });
    reservationForm.reset();
  }
});

// 5. 문의하기 폼 검증
const inquiryForm = document.getElementById("inquiryForm");

inquiryForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const inqName = document.getElementById("inqName");
  const inqPhone = document.getElementById("inqPhone");
  const inqEmail = document.getElementById("inqEmail");
  const inqType = document.getElementById("inqType");
  const inqMessage = document.getElementById("inqMessage");
  const inqAgree = document.getElementById("inqAgree");

  let isValid = true;

  if (inqName.value.trim() === "") {
    showError(inqName, document.getElementById("inqNameError"), "성함을 입력해 주세요.");
    isValid = false;
  } else {
    clearError(inqName, document.getElementById("inqNameError"));
  }

  if (!phonePattern.test(inqPhone.value.trim())) {
    showError(inqPhone, document.getElementById("inqPhoneError"), "올바른 휴대폰 번호를 입력해 주세요. (예: 010-1234-5678)");
    isValid = false;
  } else {
    clearError(inqPhone, document.getElementById("inqPhoneError"));
  }

  if (!emailPattern.test(inqEmail.value.trim())) {
    showError(inqEmail, document.getElementById("inqEmailError"), "올바른 이메일 형식으로 입력해 주세요.");
    isValid = false;
  } else {
    clearError(inqEmail, document.getElementById("inqEmailError"));
  }

  if (inqType.value === "") {
    showError(inqType, document.getElementById("inqTypeError"), "문의 유형을 선택해 주세요.");
    isValid = false;
  } else {
    clearError(inqType, document.getElementById("inqTypeError"));
  }

  if (inqMessage.value.trim().length < 10) {
    showError(inqMessage, document.getElementById("inqMessageError"), "문의 내용은 최소 10자 이상 입력해 주세요.");
    isValid = false;
  } else {
    clearError(inqMessage, document.getElementById("inqMessageError"));
  }

  if (!inqAgree.checked) {
    showError(null, document.getElementById("inqAgreeError"), "개인정보 수집 및 이용에 동의해 주세요.");
    isValid = false;
  } else {
    clearError(null, document.getElementById("inqAgreeError"));
  }

  if (isValid) {
    openSuccessModal({
      title: "문의가 정상 접수되었습니다",
      desc: "남겨 주신 내용을 확인한 뒤 영업시간 내에 연락드리겠습니다.",
      name: inqName.value.trim(),
      type: inqType.value,
      date: "",
      guests: ""
    });
    inquiryForm.reset();
  }
});

// 6. 모달 닫기 이벤트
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