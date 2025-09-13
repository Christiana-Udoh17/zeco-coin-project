document.addEventListener("DOMContentLoaded", () => {
  const swiper = new Swiper(".mySwiper", {
    loop: true,
    // navigation: {
    //   nextEl: ".swiper-button-next",
    //   prevEl: ".swiper-button-prev",
    // },

    spaceBetween: 50,
    // slidesPerView: 1,
    autoplay: {
      delay: 1000,
      pauseOnMouseEnter: true,
      disableOnInteraction: false, // keep autoplay after user interaction
    },
    speed: 1000,
    breakpoints: {
      0: {
        slidesPerView: 1,
      },
      480: {
        slidesPerView: 1,
      },
      768: {
        slidesPerView: 2,
      },
      1024: {
        slidesPerView: 3,
      },
    },
  });
});
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btn");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const parent = button.closest(".item");
      const card = parent.querySelector(".card");

      // if already active, toggle off
      if (card.classList.contains("active")) {
        card.classList.remove("active");
        button.classList.remove("active");
        return;
      }

      // otherwise, close all others first
      document
        .querySelectorAll(".content .card")
        .forEach((c) => c.classList.remove("active"));
      document
        .querySelectorAll(".btn")
        .forEach((b) => b.classList.remove("active"));

      // activate current
      button.classList.add("active");
      card.classList.add("active");
    });
  });
});

const rainContainer = document.querySelector(".coin-rain");

// ✅ Set number of coins based on screen width
let numCoins = 15;
if (window.innerWidth < 768) {
  numCoins = 10;
} else if (window.innerWidth < 480) {
  numCoins = 4;
}

const coinImages = ["./img/zeco_coin.png", "./img/zeco_coin_black.png"];

for (let i = 0; i < numCoins; i++) {
  const coin = document.createElement("img");
  coin.src = coinImages[Math.floor(Math.random() * coinImages.length)];
  coin.classList.add("coin");

  coin.style.left = Math.random() * 100 + "vw";

  const size = Math.random() * 20 + 20;
  coin.style.width = size + "px";

  const duration = Math.random() * 5 + 5;
  coin.style.animationDuration = duration + "s";

  coin.style.animationDelay = Math.random() * 5 + "s";

  rainContainer.appendChild(coin);
}
