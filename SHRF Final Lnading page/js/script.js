// header

window.addEventListener("scroll", function () {
  const navbar = document.querySelector("header");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});

// radio button

// Pain swiper —
if (document.querySelector(".pain-swiper")) {
  new Swiper(".pain-swiper", {
    slidesPerView: 2,
    spaceBetween: 5,
    loop: true,
    autoplay: { delay: 2000 },
    pagination: { el: ".swiper-pagination", clickable: true },
    breakpoints: {
      375: { slidesPerView: 1 },
      425: { slidesPerView: 1 },
      640: { slidesPerView: 3 },
      1024: { slidesPerView: 4 },
      992: { slidesPerView: 5 },
      1366: { slidesPerView: 5 }
    },
  });
}

// Counter
const counters = document.querySelectorAll(".counter-value");
const speed = 200;
const startCounters = (entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const counter = entry.target;
      const updateCount = () => {
        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;
        const inc = target / speed;
        if (count < target) {
          counter.innerText = Math.ceil(count + inc);
          setTimeout(updateCount, 150);
        } else {
          counter.innerText = target;
        }
      };
      updateCount();
      observer.unobserve(counter);
    }
  });
};
const counterObserver = new IntersectionObserver(startCounters, {
  threshold: 0.5,
});
counters.forEach((counter) => counterObserver.observe(counter));

// Testimonials swiper
new Swiper(".testimonials-section .mySwiper", {
  loop: true,
  centeredSlides: true,
  slidesPerView: 1.2,
  spaceBetween: 20,
  autoplay: { delay: 3000 },
  navigation: {
    nextEl: ".testimonials-section .swiper-button-next",
    prevEl: ".testimonials-section .swiper-button-prev",
  },
  breakpoints: {
    640: { slidesPerView: 1.5, spaceBetween: 20 },
    900: { slidesPerView: 2.2, spaceBetween: 24 },
    1100: { slidesPerView: 1.2, spaceBetween: 28 },
    1200: { slidesPerView: 1.5, spaceBetween: 28 },
    1600: { slidesPerView: 1.5, spaceBetween: 28 },
  },
});

// gallery
Fancybox.bind('[data-fancybox="gallery"]', {
  Toolbar: {
    display: {
      left: ["infobar"],
      middle: [
        "zoomIn",
        "zoomOut",
        "toggle1to1",
        "rotateCCW",
        "rotateCW",
        "flipX",
        "flipY",
      ],
      right: ["slideshow", "thumbs", "close"],
    },
  },
  Images: { zoom: true },
  Thumbs: { showOnStart: false },
  animated: true,
  showClass: "fancybox-zoomIn",
  hideClass: "fancybox-zoomOut",
});


//AOS
AOS.init({
  once: "",
  offset: 30,
  startEvent: "load",
  // easing: 'ease-in-out-sine',
  disable: "",
});
//AOS