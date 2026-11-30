const menuToggle = document.getElementById('menu-toggle');
const mainNav = document.getElementById('main-nav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });
}

const slidesWrapper = document.getElementById('slides-wrapper');
const slides = document.querySelectorAll('.slide');
const prevBtn = document.getElementById('prev-slide');
const nextBtn = document.getElementById('next-slide');
const dots = document.querySelectorAll('.dot');

let currentIndex = 0;

function updateSlider(index) {
  if (!slidesWrapper || slides.length === 0) return;

  if (index < 0) {
    currentIndex = slides.length - 1;
  } else if (index >= slides.length) {
    currentIndex = 0;
  } else {
    currentIndex = index;
  }

  slidesWrapper.style.transform = `translateX(-${currentIndex * 100}%)`;

  slides.forEach((slide, i) => {
    slide.classList.toggle('active', i === currentIndex);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === currentIndex);
  });
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => updateSlider(currentIndex - 1));
}

if (nextBtn) {
  nextBtn.addEventListener('click', () => updateSlider(currentIndex + 1));
}

dots.forEach((dot) => {
  dot.addEventListener('click', () => {
    const index = Number(dot.dataset.index);
    updateSlider(index);
  });
});



const faqButtons = document.querySelectorAll(".faq-question");

faqButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const item = button.parentElement;
    const icon = button.querySelector(".faq-icon");
    const isOpen = item.classList.toggle("open");

    button.setAttribute("aria-expanded", isOpen);
    if (icon) {
      icon.textContent = isOpen ? "−" : "+";
    }
  });
});