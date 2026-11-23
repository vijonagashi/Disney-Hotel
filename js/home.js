const slidesWrapper = document.querySelector("#slides-wrapper");
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const prevButton = document.querySelector("#prev-slide");
const nextButton = document.querySelector("#next-slide");

let currentIndex = 0;

function goToSlide(index) {
  if (index < 0) {
    currentIndex = slides.length - 1;
  } else if (index >= slides.length) {
    currentIndex = 0;
  } else {
    currentIndex = index;
  }

  slidesWrapper.style.transform = "translateX(-" + currentIndex * 100 + "%)";

  dots.forEach(function (dot, i) {
    dot.classList.toggle("active", i === currentIndex);
  });
}

if (prevButton && nextButton) {
  prevButton.addEventListener("click", function () {
    goToSlide(currentIndex - 1);
  });

  nextButton.addEventListener("click", function () {
    goToSlide(currentIndex + 1);
  });
}

dots.forEach(function (dot) {
  dot.addEventListener("click", function () {
    const index = Number(dot.dataset.index);
    goToSlide(index);
  });
});


setInterval(function () {
  goToSlide(currentIndex + 1);
}, 6000);


