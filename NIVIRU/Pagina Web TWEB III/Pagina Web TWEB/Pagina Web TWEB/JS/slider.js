const track = document.querySelector('.slides-track');
const slides = document.querySelectorAll('.slides');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');

let index = 0;

function showSlide() {
  const total = slides.length;
  if (index >= total) index = 0;
  if (index < 0) index = total - 1;
  track.style.transform = `translateX(-${index * 200}px)`;
}

next.addEventListener('click', () => {
  index++;
  showSlide();
});

prev.addEventListener('click', () => {
  index--;
  showSlide();
});
