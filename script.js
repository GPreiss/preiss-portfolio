// Show one photo at a time. No automatic movement or external libraries.
document.querySelectorAll('.photo-carousel').forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll('figure'));
  const controls = carousel.querySelector('.carousel-controls');
  const status = carousel.querySelector('[data-photo-status]');
  const previous = carousel.querySelector('[data-photo-previous]');
  const next = carousel.querySelector('[data-photo-next]');
  let current = 0;

  function showPhoto(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, position) => {
      slide.hidden = position !== current;
      slide.setAttribute('role', 'group');
      slide.setAttribute('aria-roledescription', 'slide');
      slide.setAttribute('aria-label', `${position + 1} of ${slides.length}`);
    });
    status.textContent = `Photo ${current + 1} of ${slides.length}`;
  }

  if (slides.length > 1) {
    previous.addEventListener('click', () => showPhoto(current - 1));
    next.addEventListener('click', () => showPhoto(current + 1));
    showPhoto(0);
    controls.hidden = false;
  }
});
