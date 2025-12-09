window.addEventListener('load', () => {
  // 2.5 saniyə sonra loading ekranı gizlənir, əsas kontent görünür
  setTimeout(() => {
    const loadingScreen = document.getElementById('loading-screen');
    const mainContent = document.getElementById('main-content');
    if (loadingScreen) loadingScreen.style.display = 'none';
    if (mainContent) mainContent.style.display = 'block';
  }, 2500); // 2500 ms = 2.5 saniyə
});

document.querySelector("ul .log-li").addEventListener("click",function () {
  document.querySelector(".modal").style.display="flex"
  document.querySelector(".fa-xmark").addEventListener("click", function () {
    document.querySelector(".modal").style.display="none"
  })
})

var swiper = new Swiper(".mySwiper", {
  slidesPerView: 1,
  spaceBetween: 10,
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  breakpoints: {
    640: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 4,
      spaceBetween: 40,
    },
    1024: {
      slidesPerView: 5,
      spaceBetween: 50,
    },
  },
});



window.addEventListener("scroll",function () {
  if (window.scrollY > 100) {
    document.querySelector("nav").style.backgroundImage = "url('GS.jpeg')"
    document.querySelector("nav").style.backgroundPositionY = "bottom"
    document.querySelector("nav").style.backgroundSize = "cover"
    document.querySelector("nav").style.opacity= "1"
    
  }  
  
  else{
    document.querySelector("nav").style.backgroundImage = ""
    document.querySelector("nav").style.backgroundSize = ""
    document.querySelector("nav").style.opacity= "0.5"
    
    
  }  
  
  
  
  
})
var array = ["Fransa.jpg","Italy_Country_Guide.webp","thailand1.jpg"]
let currentIndex=0;
var olcu=100;
var a;
function sekildeyis() {
  clearInterval(a)
  a = setInterval(ekransekili,10)
  olcu = 100
  if (currentIndex == 2) {
    currentIndex = 0
  }
  else{
    currentIndex++
  }
  document.querySelector("#section1").style.backgroundImage = ` linear-gradient( to right, rgba(0, 0, 0, 0.4) , rgba(0, 0, 0, 0.4)), 
  url(${array[currentIndex]})` 
}
setInterval(sekildeyis,2000);


function ekransekili() {
  olcu+=0.1
  document.querySelector("#section1").style.backgroundSize=  olcu + "%"
}


//hundurluk
document.querySelector(".hotel-btn").addEventListener("click",function () {
  alert()
  const box = document.querySelector(".hotel-search");

  box.classList.toggle("hundurluk")

})




