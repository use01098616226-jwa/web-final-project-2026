const themeToggle = document.getElementById("themeToggle");
const menuToggle = document.getElementById("menuToggle");
const gnb = document.getElementById("gnb");
const navLinks = document.querySelectorAll(".nav-list a");

function toggleTheme() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    themeToggle.textContent = "Day";
  } else {
    themeToggle.textContent = "Night";
  }
}

function toggleMobileMenu() {
  const isOpen = gnb.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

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