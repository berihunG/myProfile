const menuButton = document.getElementById('menuButton');
const mainNav = document.getElementById('mainNav');
const year = document.getElementById('year');

year.textContent = new Date().getFullYear();

menuButton.addEventListener('click', () => {
  mainNav.classList.toggle('open');
});

mainNav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => mainNav.classList.remove('open'));
});
