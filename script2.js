
// ----------------------------------
// изменение иконки в зависимости от темы
const favicon = document.querySelector('link[rel="icon"]');
const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

function updateFavicon() {
  if (mediaQuery.matches) {
    favicon.href = '/favicon-dark.ico';
  } else {
    favicon.href = '/favicon-light.ico';
  }
}

// Watch for system theme changes in real-time
mediaQuery.addEventListener('change', updateFavicon);
updateFavicon(); // Run on initial load

console.log("nan")

// ----------------
// слайд контейнер
let currentSlide = 0;
const slides = document.querySelectorAll('.slider-container > img');


function showSlide(index) {
    slides.forEach(slide => slide.classList.remove('active'));
    slides[index].classList.add('active');
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

// Меняем картинку каждые 2 секунды для слад контейнера
setInterval(nextSlide, 2000);
showSlide(currentSlide); // Показать первую картинку при загрузке

// ------------------
// Использование JavaScript (рекомендуется для надежности):
    // Отключение правой кнопки (контекстного меню): javascript
document.addEventListener('contextmenu', function(e) {
  e.preventDefault();
});

    // Отключение перетаскивания: javascript
document.addEventListener('dragstart', function(e) {
  e.preventDefault();
});
