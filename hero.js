(() => {
  const film = document.querySelector('.hero-film');
  const video = film.querySelector('video');
  const toggle = film.querySelector('button');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function update() {
    const playing = !video.paused;
    toggle.classList.toggle('playing', playing);
    toggle.setAttribute('aria-label', playing ? 'Video pausieren' : 'Video abspielen');
  }

  function play() {
    video.play().catch(update);
  }

  function fallback() {
    toggle.hidden = true;
    video.controls = false;
    video.removeAttribute('src');
    video.load();
  }

  video.controls = false;
  video.muted = true;
  toggle.hidden = false;
  toggle.addEventListener('click', () => video.paused ? play() : video.pause());
  video.addEventListener('play', update);
  video.addEventListener('pause', update);
  video.addEventListener('error', fallback, {once: true});
  motion.addEventListener('change', () => {
    if (motion.matches) video.pause();
  });
  if (video.error) fallback();
  else if (!motion.matches) play();
})();
