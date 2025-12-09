// var swiper = new Swiper(".mySwiper", {
//     spaceBetween: 30,
//     centeredSlides: true,
//     autoplay: {
//       delay: 2500,
//       disableOnInteraction: false,
//     },
//     pagination: {
//       el: ".swiper-pagination",
//       clickable: true,
//     },
//     navigation: {
//       nextEl: ".swiper-button-next",
//       prevEl: ".swiper-button-prev",
//     },
//   });
var swiper = new Swiper(".mySwiper", {
    slidesPerView: 3,
    spaceBetween: 30,
    freeMode: true,
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });
  document.querySelector(".signin").addEventListener("click",function () {
    document.querySelector(".sg-modal")
    
  })
  $(".signin").click(function () {
    $(".sg-modal").show()
    $(".sg-form").show()
})
$(".fa-circle-xmark").click(function () {
  $(".sg-modal").hide()
  $(".sg-form").hide()
  
})
$(".register").click(function () {
  $(".sg-modal").show()
  $(".su-form").show()
})
$(".fa-circle-xmark").click(function () {
  $(".sg-modal").hide()
  $(".su-form").hide()
  
})
var swiper = new Swiper(" .item .mySwiper", {
  slidesPerView: 3,
  spaceBetween: 30,
  freeMode: true,
  pagination: {
    el: ".item .swiper-pagination",
    clickable: true,
  },
});
document.querySelector(".menu .cat").addEventListener("click",function () {
  $(".menu-cat").toggleClass("active");
  
})
$(" .cat-close .fa-circle-xmark").click(function () {
  $(".menu .menu-cat").hide()
})


$(".fa-moon").click(function () {
  $("body").toggleClass("reng")
})