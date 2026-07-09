const header = document.querySelector(".header");
const navbar = document.querySelector(".header .navbar");
const searchForm = document.querySelector(".search-form");
const menuBtn = document.querySelector("#menu-btn");
const navCloseBtn = document.querySelector("#nav-close");
const searchBtn = document.querySelector("#search-btn");
const searchCloseBtn = document.querySelector("#close-search");

if (menuBtn && navbar) {
  menuBtn.addEventListener("click", () => {
    navbar.classList.add("active");
  });
}

if (navCloseBtn && navbar) {
  navCloseBtn.addEventListener("click", () => {
    navbar.classList.remove("active");
  });
}

if (searchBtn && searchForm) {
  searchBtn.addEventListener("click", () => {
    searchForm.classList.add("active");
  });
}

if (searchCloseBtn && searchForm) {
  searchCloseBtn.addEventListener("click", () => {
    searchForm.classList.remove("active");
  });
}

const updateHeaderOnScroll = () => {
  if (navbar) {
    navbar.classList.remove("active");
  }

  if (header) {
    if (window.scrollY > 0) {
      header.classList.add("active");
    } else {
      header.classList.remove("active");
    }
  }
};

window.addEventListener("scroll", updateHeaderOnScroll);
window.addEventListener("load", updateHeaderOnScroll);
