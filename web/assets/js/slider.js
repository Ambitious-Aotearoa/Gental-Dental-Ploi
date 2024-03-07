// var swiper = new Swiper('.slider-hero', {
//   slidesPerView: 1,
//   spaceBetween: 0,
//   loop: true,
//   autoplay: {
//     delay: 8000,
//     disableOnInteraction: false,
//   },
//   navigation: {
//     nextEl: '.swiper-button-next',
//     prevEl: '.swiper-button-prev',
//   },
// })

var swiper = new Swiper('.slider-testimonial', {
  slidesPerView: 1,
  spaceBetween: 10,
  centeredSlides: true,
  loop: true,
  // autoplay: {
  //   delay: 8000,
  //   disableOnInteraction: false,
  // },

  breakpoints: {
    1024: {
      slidesPerView: 2,
    },
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
})

var swiper = new Swiper('.slider-one', {
  slidesPerView: 1,
  spaceBetween: 0,
  loop: true,
  autoplay: {
    delay: 8000,
    disableOnInteraction: false,
  },

  breakpoints: {
    1024: {
      slidesPerView: 1.5,
    },
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
})

var swiper = new Swiper('.slider-testimonial', {
  slidesPerView: 1,
  spaceBetween: 10,
  centeredSlides: true,
  loop: true,
  // autoplay: {
  //   delay: 8000,
  //   disableOnInteraction: false,
  // },

  breakpoints: {
    1024: {
      slidesPerView: 2,
    },
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
})

var swiper = new Swiper('.slider-history', {
  slidesPerView: 1,
  spaceBetween: 0,
  loop: false,
  // autoplay: {
  //   delay: 8000,
  //   disableOnInteraction: false,
  // },

  breakpoints: {
    768: {
      slidesPerView: 2,
    },
    1024: {
      slidesPerView: 3.5,
    },
  },
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
})
