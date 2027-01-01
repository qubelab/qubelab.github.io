/* Academy film: plays silently while it is in view; the button turns the music on.
   Visitors who ask for less motion see the still picture until they press play. */
(() => {
  const film = document.getElementById('academyFilm'), button = document.getElementById('academySound');
  if (!film) return;
  if (button) {
    const show = () => {
      const on = !film.muted && film.volume > 0;
      button.textContent = on ? '♪ SOUND OFF' : '♪ SOUND ON';
      button.dataset.on = on;
    };
    let first = true;
    button.hidden = false;
    button.addEventListener('click', () => {
      film.muted = !film.muted;
      if (film.muted) return;
      if (!film.volume) film.volume = 1;
      if (first) { first = false; film.currentTime = 0; }  // hear the music from its start
      film.play().catch(() => {});
    });
    film.addEventListener('volumechange', show);
    show();
  }
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let mine = false, stopped = false;
  film.addEventListener('pause', () => { if (!mine && !film.ended) stopped = true; mine = false; });
  film.addEventListener('play', () => { stopped = false; });
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!stopped && film.paused) film.play().catch(() => {}); }
    else if (!film.paused) { mine = true; film.pause(); }
  }, { threshold: .5 }).observe(film);
})();
