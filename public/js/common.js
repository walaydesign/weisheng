AOS.init();

var swiperBannerText = new Swiper(".banner_text", {
  slidesPerView: 1,
  allowTouchMove: false,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  effect: "fade",
  speed: 1000,
  fadeEffect: {
    crossFade: true,
  },
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
});

var swiperBannerPic = new Swiper(".banner_pic", {
  slidesPerView: 1,
  allowTouchMove: false,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  effect: "fade",
  speed: 1000,
  fadeEffect: {
    crossFade: true,
  },
  autoplay: {
    delay: 5000,
    disableOnInteraction: false,
  },
});


header();
$(window).on("resize scroll", function () { header(); });

function header() {
    if ($(window).scrollTop() > 0) {
      $(".header").addClass("scroll");
    } else {
      $(".header").removeClass("scroll");
    }  
}