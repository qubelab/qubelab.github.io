/* Academy film: plays without sound while it is in view. Visitors who ask for
   less motion, or who pause it themselves, see the still picture or the controls. */
(() => {
  const film = document.getElementById('academyFilm');
  if (!film || !('IntersectionObserver' in window)) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let mine = false, stopped = false;
  film.addEventListener('pause', () => { if (!mine && !film.ended) stopped = true; mine = false; });
  film.addEventListener('play', () => { stopped = false; });
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting) { if (!stopped && film.paused) film.play().catch(() => {}); }
    else if (!film.paused) { mine = true; film.pause(); }
  }, { threshold: .5 }).observe(film);
})();
