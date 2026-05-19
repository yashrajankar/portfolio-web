// ================= NAVBAR SCROLL =================

const navbar = document.querySelector(".custom-navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 40) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// ================= TYPING EFFECT =================

const typingText = document.getElementById("typingText");

const words = [
  "responsive websites.",
  "frontend projects.",
  "modern dashboards.",
  "full stack web apps.",
  "clean UI experiences."
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

  const currentWord = words[wordIndex];

  if (!isDeleting) {

    typingText.textContent =
      currentWord.substring(0, charIndex + 1);

    charIndex++;

    if (charIndex === currentWord.length) {

      isDeleting = true;

      setTimeout(typeEffect, 1300);

      return;
    }

  } else {

    typingText.textContent =
      currentWord.substring(0, charIndex - 1);

    charIndex--;

    if (charIndex === 0) {

      isDeleting = false;

      wordIndex++;

      if (wordIndex >= words.length) {
        wordIndex = 0;
      }
    }
  }

  setTimeout(typeEffect, isDeleting ? 40 : 80);
}

typeEffect();

// ================= THEME TOGGLE =================

const themeToggle = document.getElementById("themeToggle");

const html = document.documentElement;

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  html.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);
}

themeToggle.addEventListener("click", () => {

  const currentTheme =
    html.getAttribute("data-theme");

  const newTheme =
    currentTheme === "dark"
      ? "light"
      : "dark";

  html.setAttribute("data-theme", newTheme);

  localStorage.setItem("theme", newTheme);

  updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {

  themeToggle.innerHTML =
    theme === "dark"
      ? '<i class="fa-solid fa-moon"></i>'
      : '<i class="fa-solid fa-sun"></i>';
}

// ================= REVEAL ANIMATION =================

const revealElements =
  document.querySelectorAll(".reveal");

function revealOnScroll() {

  revealElements.forEach((element) => {

    const windowHeight = window.innerHeight;

    const elementTop =
      element.getBoundingClientRect().top;

    if (elementTop < windowHeight - 80) {
      element.classList.add("active");
    }
  });
}

window.addEventListener("scroll", revealOnScroll);

revealOnScroll();

// ================= SCROLL TO TOP =================

const scrollTopBtn =
  document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

  if (window.scrollY > 300) {
    scrollTopBtn.classList.add("show");
  } else {
    scrollTopBtn.classList.remove("show");
  }
});

scrollTopBtn.addEventListener("click", () => {

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

// ================= SCROLL PROGRESS =================

const progressBar =
  document.getElementById("progressBar");

window.addEventListener("scroll", () => {

  const totalHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress =
    (window.scrollY / totalHeight) * 100;

  progressBar.style.width = progress + "%";
});

// ================= ACTIVE NAV LINK =================

const sections =
  document.querySelectorAll("section");

const navLinks =
  document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach((section) => {

    const sectionTop = section.offsetTop;

    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {

    link.classList.remove("active");

    if (
      link.getAttribute("href") === `#${current}`
    ) {
      link.classList.add("active");
    }
  });
});

// ================= HERO IMAGE PARALLAX =================

const heroImage =
  document.querySelector(".hero-image");

if (window.innerWidth > 992) {

  window.addEventListener("scroll", () => {

    const scrollValue = window.scrollY;

    heroImage.style.transform =
      `translateY(${scrollValue * 0.03}px)`;
  });
}

// ================= FLOAT ANIMATION =================

const cards =
  document.querySelectorAll(
    ".project-card, .skill-box"
  );

cards.forEach((card, index) => {

  card.style.animation =
    `floatAnimation 5s ease-in-out ${index * 0.15}s infinite`;
});

// ================= CURSOR GLOW =================

const glow = document.createElement("div");

glow.classList.add("cursor-glow");

document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {

  glow.style.left = e.clientX + "px";

  glow.style.top = e.clientY + "px";
});