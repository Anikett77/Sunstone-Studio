// Check if device is mobile
const isMobile = window.innerWidth <= 768;

// Only initialize Locomotive Scroll on desktop
if (!isMobile) {
  const scroll = new LocomotiveScroll({
    el: document.querySelector('#main'),
    smooth: true
  });

  window.addEventListener("load", () => {
    scroll.update();
  });
}

window.addEventListener("load", () => {
  scroll.update();
});


var elemC = document.querySelector("#elem-container")
var fixed = document.querySelector("#fixed-image")
elemC.addEventListener("mouseenter",function(){
    fixed.style.display = "block"
})

elemC.addEventListener("mouseleave",function(){
    fixed.style.display = "none"
})

var elems = document.querySelectorAll(".elem")
elems.forEach(function(e){
    e.addEventListener("mouseenter",function(){
        var image = e.getAttribute("data-image")
        fixed.style.backgroundImage = `url(${image})`
    })
})


function swiperAnimation() {
  var swiper = new Swiper(".mySwiper", {
    slidesPerView: "auto",
    centeredSlides: false,
    spaceBetween: 50,
    grabCursor: true,
    freeMode: true,
    slidesOffsetBefore: 60,  
    slidesOffsetAfter: 10,   
  });
}

window.addEventListener('resize', function() {
  const newIsMobile = window.innerWidth <= 768;
  if (newIsMobile !== isMobile) {
    location.reload();
  }
});

document.addEventListener("DOMContentLoaded", function () {
  swiperAnimation();
});

function loaderAnimation() {
  var loader = document.querySelector("#loader")
  if (loader) {
    // Wait for all text animations to complete (3s delay + 1s duration = 4s total)
    // Then add a small buffer and move the loader up
    setTimeout(function () {
        loader.classList.add('moving-up')
        loader.style.top = "-100%"
        // Hide the loader completely after animation
        setTimeout(function() {
            loader.style.display = "none"
        }, 1000)
    }, 4500)
  }
}

// Move all function calls inside DOMContentLoaded
document.addEventListener("DOMContentLoaded", function () {
  swiperAnimation();
  loaderAnimation();
});