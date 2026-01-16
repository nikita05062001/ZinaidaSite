import "./style.scss";

const swiper = new Swiper(".swiper", {
  slidesPerView: 1,
  spaceBetween: 10,
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
  breakpoints: {},
});

const year = new Date().getFullYear();
document.getElementsByClassName("year")[1].innerHTML = "©Copyright " + year;
document.getElementsByClassName("year")[0].innerHTML =
  "дела было выиграно в  " + year + " году";
