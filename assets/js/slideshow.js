document.querySelectorAll('.slideshow').forEach(function (show) {
  const slides  = show.querySelectorAll('.slide');
  const caption = show.querySelector('.caption');
  let current = 0;

  function showSlide(n) {
    slides[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    if (caption) caption.textContent = slides[current].alt + '  (' + (current + 1) + ' / ' + slides.length + ')';
  }

  show.querySelector('.prev').addEventListener('click', function () { showSlide(current - 1); });
  show.querySelector('.next').addEventListener('click', function () { showSlide(current + 1); });
  showSlide(0);
});
