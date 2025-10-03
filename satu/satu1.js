// slider.js
document.addEventListener('DOMContentLoaded', () => {
  const slider = document.querySelector('.slider');
  const list = document.querySelector('.list');
  const thumbnail = document.querySelector('.thumbnail');
  const btnNext = document.querySelector('#next');
  const btnPrev = document.querySelector('#prev');

  const TRANSITION_MS = 2000; // cocok dengan animasi .loading-bar di CSS

  function go(direction) {
    // cegah klik ganda saat animasi berjalan
    if (slider.classList.contains('next') || slider.classList.contains('prev')) return;

    const slides = list.querySelectorAll('.item');
    const thumbs = thumbnail.querySelectorAll('.item');
    if (slides.length < 2 || thumbs.length < 2) return;

    if (direction === 'next') {
      // kirim slide & thumbnail pertama ke paling belakang
      list.appendChild(slides[0]);
      thumbnail.appendChild(thumbs[0]);
      slider.classList.add('next');
    } else {
      // tarik slide & thumbnail terakhir ke paling depan
      const last = slides.length - 1;
      list.prepend(slides[last]);
      thumbnail.prepend(thumbs[last]);
      slider.classList.add('prev');
    }

    // lepas state setelah animasi selesai
    setTimeout(() => {
      slider.classList.remove('next', 'prev');
    }, TRANSITION_MS);
  }

  btnNext?.addEventListener('click', () => go('next'));
  btnPrev?.addEventListener('click', () => go('prev'));

  // (opsional) navigasi keyboard
  document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') go('next');
    if (e.key === 'ArrowLeft') go('prev');
  });
});