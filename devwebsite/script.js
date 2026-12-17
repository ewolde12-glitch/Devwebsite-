const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const themeToggle = document.querySelector(".theme-toggle");
const themeIcon = document.querySelector(".theme-icon");
const year = document.querySelector("#year");
const searchInput = document.querySelector("#lesson-search");
const filterButtons = [...document.querySelectorAll(".filter")];
const lessonCards = [...document.querySelectorAll(".lesson-card")];
const noResults = document.querySelector(".no-results");
const modal = document.querySelector(".video-modal");
const modalTitle = document.querySelector("#video-title");
const modalFrame = document.querySelector(".video-frame iframe");
const modalClose = document.querySelector(".modal-close");

year.textContent = new Date().getFullYear();

const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeToggle.setAttribute("aria-label", "Switch to light theme");
  themeIcon.textContent = "☀";
}

themeToggle.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
  themeIcon.textContent = isDark ? "☀" : "◐";
});

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Open menu" : "Close menu");
  navLinks.classList.toggle("open", !isOpen);
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

let activeFilter = "all";

function filterLessons() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  lessonCards.forEach((card) => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesSearch = card.dataset.title.toLowerCase().includes(query);
    const visible = matchesCategory && matchesSearch;
    card.hidden = !visible;
    if (visible) visibleCount += 1;
  });

  noResults.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    filterLessons();
  });
});

searchInput.addEventListener("input", filterLessons);

document.querySelectorAll(".lesson-preview").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".lesson-card");
    modalTitle.textContent = card.dataset.title;
    modalFrame.src = `${card.dataset.video}?rel=0`;
    modal.showModal();
  });
});

function closeModal() {
  modal.close();
  modalFrame.src = "";
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});
