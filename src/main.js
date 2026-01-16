import "./style.scss";

// 1. Инициализируем Swiper
const swiper = new Swiper(".swiper", {
  slidesPerView: 1,
  spaceBetween: 20,
  loop: true,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  // Брейкпоинты для корректного отображения нескольких дипломов
});

// 2. Динамические даты (с защитой от ошибок, если элементов нет)
const year = new Date().getFullYear();
const yearElements = document.getElementsByClassName("year");
if (yearElements.length > 0) {
  // Проходим циклом, чтобы не зависеть от строгого индекса [0] или [1]
  Array.from(yearElements).forEach((el) => {
    if (el.classList.contains("footer-copyright")) {
      // пример уточнения класса
      el.innerHTML = "©Copyright " + year;
    } else {
      el.innerHTML = "дела было выиграно в " + year + " году";
    }
    // Либо оставить вашу логику, если порядок элементов всегда одинаковый:
  });
  if (yearElements[1]) yearElements[1].innerHTML = "©Copyright " + year;
  if (yearElements[0])
    yearElements[0].innerHTML = "дела было выиграно в " + year + " году";
}

// 3. Настройка Fancybox
Fancybox.bind("[data-fancybox]", {
  // Мгновенное закрытие
  showHideAnimation: false,
  hideClass: false,

  on: {
    // Используем событие 'settle' — оно срабатывает, когда анимация переключения завершена
    // Это предотвращает лишние "прыжки" Swiper при открытии
    "Carousel.settle": (fancybox, carousel) => {
      const currentIndex = carousel.page; // Получаем индекс текущей страницы в Fancybox

      // Проверяем, не совпадает ли уже индекс Swiper с индексом Fancybox
      // realIndex в Swiper — это индекс без учета клонов loop
      if (swiper.realIndex !== currentIndex) {
        swiper.slideToLoop(currentIndex, 300);
      }
    },
  },

  Images: {
    Panzoom: {
      maxScale: 2,
    },
  },
  Toolbar: {
    display: {
      left: ["infobar"],
      middle: [],
      right: ["iterateZoom", "close"],
    },
  },
});
