(() => {
  const track = document.querySelector('.chat-track');
  if (!track) return;
  const find = selector => track.querySelector(selector);
  const chat = find('.chat');
  const body = find('.chat-body');
  const rows = [...track.querySelectorAll('.chat-tools li')];
  const images = [...track.querySelectorAll('.chat-results figure')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const timers = [];
  function reveal(element) { element.classList.add('on'); }
  function follow() { body.scrollTop = body.scrollHeight; }
  function connect() {
    reveal(find('.chat-switch'));
    reveal(find('.chat-mcp em'));
  }
  function finish() {
    timers.forEach(clearTimeout);
    find('.chat-popup').hidden = true;
    chat.classList.remove('thinking');
    connect();
    for (const el of track.querySelectorAll('.chat-user, .chat-say, .chat-tools li, .chat-results figure')) reveal(el);
    rows.forEach(row => row.classList.add('ok'));
  }
  function at(time, action) { timers.push(setTimeout(action, time)); }
  function play() {
    track.classList.add('is-open');
    if (motion.matches) { finish(); return; }
    reveal(find('.chat-user'));
    at(350, () => { connect(); find('.chat-popup').hidden = false; });
    at(1550, () => {
      find('.chat-popup').hidden = true;
      chat.classList.add('thinking');
      reveal(find('.chat-say'));
    });
    rows.forEach((row, index) => {
      at(1800 + index * 520, () => {
        reveal(row);
        body.scrollTop += Math.max(0, row.getBoundingClientRect().bottom - body.getBoundingClientRect().bottom);
      });
      at(2260 + index * 520, () => row.classList.add('ok'));
    });
    const resultsStart = 1800 + rows.length * 520;
    at(resultsStart, () => chat.classList.remove('thinking'));
    images.forEach((image, index) => at(resultsStart + index * 230, () => {
      reveal(image);
      follow();
    }));
    at(resultsStart + images.length * 230, () => { reveal(find('.chat-done')); follow(); });
  }
  if (!('IntersectionObserver' in window)) { finish(); return; }
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    play();
  }, { threshold: 0.12 });
  observer.observe(chat);
  motion.addEventListener('change', () => { if (motion.matches) { observer.disconnect(); finish(); } });
})();
