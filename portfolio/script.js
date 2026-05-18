// =========================
// MOBILE MENU TOGGLE
// =========================

const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.querySelector('.site-nav');

if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    siteNav.classList.toggle('open');
  });
}

// Close menu when clicking nav links (mobile)
const navLinks = document.querySelectorAll('.site-nav a');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    siteNav.classList.remove('open');
  });
});


// =========================
// DARK / LIGHT MODE TOGGLE
// =========================

const themeToggle = document.getElementById('themeToggle');

// Profile image element (IMPORTANT)
const profileImg = document.querySelector('.profile-card img');

// Set default theme (optional safety)
const savedTheme = localStorage.getItem('theme');

if (savedTheme) {
  document.documentElement.setAttribute('data-theme', savedTheme);

  if (savedTheme === 'dark') {
    themeToggle.textContent = '☀️';

    if (profileImg) {
      profileImg.src = 'image/profile1.png';
    }

  } else {
    themeToggle.textContent = '🌙';

    if (profileImg) {
      profileImg.src = 'image/profile.jpg';
    }
  }
}

// Toggle theme
if (themeToggle) {
  themeToggle.addEventListener('click', () => {

    const currentTheme =
      document.documentElement.getAttribute('data-theme');

    if (currentTheme === 'dark') {

      // Switch to light
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');

      themeToggle.textContent = '🌙';

      // Change image
      if (profileImg) {
        profileImg.src = 'image/profile.jpg';
      }

    } else {

      // Switch to dark
      document.documentElement.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');

      themeToggle.textContent = '☀️';

      // Change image
      if (profileImg) {
        profileImg.src = 'image/profile1.png';
      }
    }
  });
}