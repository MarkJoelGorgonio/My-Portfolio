const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');

menuToggle.addEventListener('click', () => {
  menu.classList.toggle('show');
});

// ===== Tabs for About Section =====
function openTab(event, tabName) {
  const tabContents = document.querySelectorAll('.tab-content');
  const tabLinks = document.querySelectorAll('.tab-links');

  tabContents.forEach(content => content.classList.remove('active-tab'));
  tabLinks.forEach(link => link.classList.remove('active-link'));

  document.getElementById(tabName).classList.add('active-tab');
  event.currentTarget.classList.add('active-link');
}

// ===== Typing Effect =====
const typingText = document.getElementById("typing");
const texts = [
  "I'm a Fullstack Web Developer.",
  "App Developer.",
  "Building App Systems.",
  "Dedicated to learning and growing.",
  "Striving to make my family proud."
];

let index = 0;
function type() {
  typingText.textContent = texts[index];
  index = (index + 1) % texts.length;
}
setInterval(type, 6000);
type();

// ===== Smooth Scroll Navigation =====
document.querySelectorAll('nav ul li a').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    if (targetSection) {
      window.scrollTo({
        top: targetSection.offsetTop - 60, // offset for navbar
        behavior: 'smooth'
      });
    }

    // Close menu on mobile after clicking
    if (menu.classList.contains('show')) {
      menu.classList.remove('show');
    }
  });
});

// ===== Highlight Active Section =====
const sections = document.querySelectorAll("section, #header");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
  let current = "";
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 150;
    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});

// ===== Contact Button Toggle =====
const contactBtn = document.querySelector('a[href="#contact"]');
const contactSection = document.getElementById("contact");

if (contactBtn && contactSection) {
  contactBtn.addEventListener("click", e => {
    e.preventDefault();
    contactSection.scrollIntoView({ behavior: "smooth" });
  });
}

// ===== Navbar Glow Active Link =====
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
  });
});
