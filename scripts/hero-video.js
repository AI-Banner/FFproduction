(() => {
  const video = document.querySelector('.hero-video');
  const toggle = document.querySelector('.hero-play-toggle');
  if (!video || !toggle) return;
  let loaded = false;
  const load = () => {
    if (loaded) return;
    video.querySelectorAll('source[data-src]').forEach(source => {
      source.src = source.dataset.src;
    });
    loaded = true;
    video.load();
  };
  const sync = () => {
    toggle.textContent = video.paused ? '배경 영상 재생' : '배경 영상 일시정지';
  };
  const play = () => {
    load();
    video.play().catch(() => { toggle.hidden = false; sync(); });
  };
  toggle.addEventListener('click', () => {
    if (video.paused) play();
    else video.pause();
  });
  video.addEventListener('play', sync);
  video.addEventListener('pause', sync);
  const manual = matchMedia('(max-width: 768px)').matches ||
    matchMedia('(prefers-reduced-motion: reduce)').matches ||
    navigator.connection?.saveData;
  if (manual) toggle.hidden = false;
  else play();
})();
