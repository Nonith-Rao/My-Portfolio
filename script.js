(() => {
  'use strict';
  const $ = (sel, target = document) => target.querySelector(sel);
  const $$ = (sel, target = document) => [...target.querySelectorAll(sel)];
  const root = document.documentElement;
  const projects = window.studioWork;
  const byId = new Map(projects.map(project => [project.id, project]));
  const icon = name => '<svg class="i i-' + name + '" viewBox="0 0 24 24" aria-hidden="true"><use href="#i-' + name + '"/></svg>';
  function label(button, text) {
    button.setAttribute('aria-label', text);
    button.title = text;
  }

  const clock = $('#clock');
  const localTime = new Intl.DateTimeFormat('en-IN', {timeZone: 'Asia/Kolkata', hour:'2-digit', minute:'2-digit', hour12:true});
  function tick() {clock.textContent = localTime.format(new Date()) + ' IST';}
  tick();
  setInterval(tick, 15000);

  const menu = $('#menu'), nav = $('#nav');
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    label(menu, open ? 'Close navigation' : 'Open navigation');
    nav.classList.toggle('open', open);
  }
  menu.addEventListener('click', () => toggleMenu(!nav.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!menu.contains(event.target)) toggleMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('.site-head')) toggleMenu(false);
  });
  const sections = $$('#nav a[href^="#"]').map(el => [el, $(el.hash)]);
  function scrollSpy() {
    const current = sections.filter(([link, section]) => {
      if (link.hash === '#about' && innerWidth > 860 && location.hash !== '#about') return false;
      return section.getBoundingClientRect().top <= 132;
    }).pop();
    for (const pair of sections) {
      if (current === pair && $('#contact').getBoundingClientRect().top > innerHeight * .55) pair[0].setAttribute('aria-current', 'location');
      else pair[0].removeAttribute('aria-current');
    }
  }
  window.addEventListener('scroll', scrollSpy, {passive:true});
  window.addEventListener('hashchange', scrollSpy);
  scrollSpy();

  const sky = $('#sky');
  sky.addEventListener('click', () => {
    const goDark = root.dataset.sky === 'sunset';
    root.dataset.sky = goDark ? 'night' : 'sunset';
    label(sky, goDark ? 'Switch to sunset' : 'Switch to moonlight');
  });

  // Only the skyline changes. Both city scenes share the same desk and clock.
  const cycle = $('#cycle'), citySwitch = $('#city-switch');
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let paused = motion.matches;
  let rotation;
  let heroInView = true;
  function changeCity() {
    const toBangalore = root.dataset.city !== 'bangalore';
    root.dataset.city = toBangalore ? 'bangalore' : 'hyderabad';
    $('#city-name').textContent = toBangalore ? 'Bangalore' : 'Hyderabad';
    citySwitch.title = toBangalore ? 'Show Hyderabad' : 'Show Bangalore';
  }
  function scheduleCity() {
    clearInterval(rotation);
    cycle.dataset.paused = String(paused);
    label(cycle, paused ? 'Resume city rotation' : 'Pause city rotation');
    if (!paused && !document.hidden && heroInView) rotation = setInterval(changeCity, 3000);
  }
  cycle.addEventListener('click', () => {paused = !paused; scheduleCity();});
  citySwitch.addEventListener('click', () => {changeCity(); scheduleCity();});
  motion.addEventListener('change', () => {paused = motion.matches; scheduleCity();});
  document.addEventListener('visibilitychange', scheduleCity);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      if (heroInView === entry.isIntersecting) return;
      heroInView = entry.isIntersecting;
      scheduleCity();
    }).observe($('#hero'));
  }
  scheduleCity();
  const music = $('#music'), sound = $('#sound');
  music.volume = .25;
  function soundState() {
    sound.setAttribute('aria-pressed', String(!music.paused));
    label(sound, music.paused ? 'Play music' : 'Pause music');
  }
  music.addEventListener('play', soundState);
  music.addEventListener('pause', soundState);
  sound.addEventListener('click', async () => {
    if (!music.paused) music.pause();
    else {try {await music.play();} catch {label(sound, 'Audio unavailable. Try again');}}
  });
  const cat = $('#cat');
  cat.addEventListener('click', () => {
    cat.classList.remove('loved');
    void cat.offsetWidth;
    cat.classList.add('loved');
  });
  cat.addEventListener('animationend', () => cat.classList.remove('loved'));
  let copyTimeout;
  $('#copy').addEventListener('click', async () => {
    const email = $('.email-line a');
    try {
      await navigator.clipboard.writeText(email.textContent);
      $('#copy-msg').textContent = 'Email copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(email);
      const sel = window.getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      $('#copy-msg').textContent = 'Email selected. Copy to clipboard.';
    }
    clearTimeout(copyTimeout);
    copyTimeout = setTimeout(() => {$('#copy-msg').textContent = '';}, 3200);
  });

  // The desktop folders drive both the monitor and the matching full gallery.
  const files = $$('.folder');
  const formats = $$('[data-size]');
  const screenArt = $('#project-screen');
  const objects = $$('.object');
  const previews = new Map(projects.map(project => [project.id, project.slides.filter(slide => slide.preview)]));
  // Warm the small WebP previews as the desk approaches. The gallery keeps
  // the full-resolution files for zooming.
  if ('IntersectionObserver' in window) {
    const warm = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      warm.disconnect();
      for (const slides of previews.values()) {
        for (const slide of slides) {
          const preview = new Image();
          preview.fetchPriority = 'low';
          preview.src = slide.preview;
        }
      }
    }, {rootMargin:'240px'});
    warm.observe($('#projects'));
  }
  let selected = 0, activeObject = 0;
  function count(index, items) {return String(index + 1).padStart(2,'0') + ' / ' + String(items.length).padStart(2,'0');}
  function img(src, alt = '') {
    const image = new Image();
    image.alt = alt;
    image.src = src;
    return image;
  }
  function setFormat(size) {
    const all = size === 'all';
    formats.forEach(btn => btn.setAttribute('aria-pressed',String(btn.dataset.size === size)));
    const samples = byId.get('svgforge').slides.slice(-5);
    screenArt.className = all ? 'spread' : 'one-size';
    $('#dimensions').textContent = all ? '' : samples[Number(size)].caption.split('· ').pop();
    const ids = all ? [0,3,2] : [Number(size)];
    screenArt.replaceChildren(...ids.map(id => img(samples[id].src, samples[id].alt)));
  }
  // The gallery keeps the animated Hacktoberfest piece next to the original.
  // On the TV, show the four posters together and the other four as a second set.
  const posterSets = [[0,1,2,4], [5,6,7,3]];
  const posterBoard = $('#poster-board'), setButtons = $$('#poster-sets button');
  function showPosterSet(set) {
    const slides = byId.get('visuals').slides;
    setButtons.forEach((button, i) => button.setAttribute('aria-pressed', String(set === i)));
    posterBoard.classList.toggle('banners', set === 1);
    posterBoard.replaceChildren(...posterSets[set].map(index => {
      const slide = slides[index];
      const button = document.createElement('button');
      button.type = 'button';
      label(button, 'Open ' + slide.caption);
      button.append(img(slide.video ? slides[2].preview : slide.preview, slide.alt));
      if (slide.video) button.className = 'motion-preview';
      button.addEventListener('click', () => {
        lastFocus = button;
        go('visuals', index);
      });
      return button;
    }));
  }
  setButtons.forEach((button, index) => button.addEventListener('click', () => showPosterSet(index)));
  function chooseFile(index) {
    selected = (index + projects.length) % projects.length;
    const current = projects[selected];
    const sf = current.id === 'svgforge';
    files.forEach(btn => btn.setAttribute('aria-pressed',String(current.id === btn.dataset.file)));
    $('#work-number').textContent = count(selected, projects);
    $('#active-work').textContent = current.title;
    const posters = current.id === 'visuals';
    $('#work-desc').textContent = posters
      ? 'Four posters, two banners, a flyer and an animation. Pick any piece on the TV for a closer look.'
      : current.description;
    $('#formats').hidden = !sf;
    $('.desktop').classList.toggle('wide-tv', posters);
    $('#poster-sets').hidden = posterBoard.hidden = !posters;
    $('a.monitor').hidden = posters;
    $('a.monitor').setAttribute('aria-label','Open ' + current.title + ' gallery');
    $('.read-case span').textContent = posters ? 'View all ' + current.slides.length + ' pieces' : 'Open project';
    for (const el of $$('.desktop [data-project]')) {
      el.dataset.project = current.id;
      el.setAttribute('href','#' + current.id);
    }
    const live = $('#work-live');
    live.hidden = !current.links.length;
    if (current.links.length) live.href = current.links[0].url;
    if (posters) showPosterSet(0);
    else if (sf) setFormat('all');
    else {
      screenArt.className = 'show-' + current.id;
      screenArt.replaceChildren(...previews.get(current.id).map(slide => img(slide.preview, slide.alt)));
    }
  }
  // Each folder owns a stretch of the page. Native scrolling handles touch,
  // trackpads, keyboard navigation and the transition out of the last folder.
  const track = $('#projects'), stage = $('.exhibit'), header = $('.site-head');
  const tour = matchMedia('(min-height:550px) and (prefers-reduced-motion:no-preference), (min-width:600px) and (min-height:350px) and (prefers-reduced-motion:no-preference)');
  const folderBar = $('.folders');
  let start = 0, step = 0, frame = 0, pinned = false, progress = 0;
  function syncWork() {
    frame = 0;
    if (!step || $('#project').open) return;
    progress = (window.scrollY - start) / step;
    const wasPinned = pinned;
    pinned = progress >= 0 && progress < projects.length;
    const index = Math.min(projects.length - 1, Math.max(0, Math.floor(progress)));
    if (pinned || wasPinned || index !== selected) {
      folderBar.style.setProperty('--progress', Math.max(0, Math.min(1, progress / projects.length)));
    }
    if (index !== selected) chooseFile(index);
  }
  function followScroll() {
    if (!frame) frame = requestAnimationFrame(syncWork);
  }
  function measureWork() {
    track.classList.toggle('tour', tour.matches && CSS.supports('width', '1cqh'));
    const top = track.getBoundingClientRect().top + window.scrollY - header.offsetHeight;
    const stride = track.classList.contains('tour') ? (track.offsetHeight - stage.offsetHeight) / projects.length : 0;
    if (pinned && stride > 0 && (start !== top || step !== stride) && !$('#project').open) {
      window.scrollTo({top:top + progress * stride, behavior:'instant'});
    }
    start = top;
    step = stride;
    if (!step) pinned = false;
    syncWork();
  }
  function selectFile(index) {
    chooseFile(index);
    if (step) {
      window.scrollTo({top:start + (selected + .5) * step, behavior:'instant'});
      syncWork();
    }
  }
  track.style.setProperty('--files', projects.length);
  chooseFile(0);
  measureWork();
  window.addEventListener('scroll', followScroll, {passive:true});
  window.addEventListener('pageshow', measureWork);
  tour.addEventListener('change', measureWork);
  const geometry = new ResizeObserver(measureWork);
  [header, $('#hero'), track, stage].forEach(el => geometry.observe(el));
  files.forEach(button => button.addEventListener('click', () => selectFile(projects.indexOf(byId.get(button.dataset.file)))));
  formats.forEach(btn => btn.addEventListener('click', () => {
    setFormat(btn.dataset.size);
    if (!step && screenArt.getBoundingClientRect().top < 64) $('.display-set').scrollIntoView({block:'start'});
  }));
  $('.work-prev').addEventListener('click', () => selectFile(selected-1));
  $('.work-next').addEventListener('click', () => selectFile(selected+1));
  function pickObject(index) {
    activeObject = (index + objects.length) % objects.length;
    const name = objects[activeObject].dataset.object;
    objects.forEach((btn,i) => btn.setAttribute('aria-pressed',String(i === activeObject)));
    $$('[data-note]').forEach(note => {note.hidden = note.dataset.note !== name;});
    $('#lab-number').textContent = count(activeObject, objects);
  }
  objects.forEach((button,i) => button.addEventListener('click', () => pickObject(i)));
  $('.lab-prev').addEventListener('click', () => pickObject(activeObject-1));
  $('.lab-next').addEventListener('click', () => pickObject(activeObject+1));
  for (const [items, select, columns] of [[files,selectFile,0],[objects,pickObject,3]]) {
    items.forEach((button,i) => button.addEventListener('keydown', e => {
      const step = {ArrowLeft:-1,ArrowRight:1,ArrowUp:-columns,ArrowDown:columns}[e.key];
      if (!step) return;
      e.preventDefault();
      select(i+step);
      items[(i+step+items.length)%items.length].focus({preventScroll:true});
    }));
  }

  // Project links have stable fragments, including the original SvgForge demo link.
  const modal = $('#project'), pane = $('.case-body'), gallery = $('.gallery');
  const thumbs = $('#thumbnails'), media = $('#media'), zoom = $('#expand');
  const nextCase = $('#next-case');
  let current, item = 0, lastFocus;
  const magnify = $('#magnify');
  function closeUp(on) {
    if (!modal.classList.contains('zoomed')) on = false;
    media.classList.toggle('close-up', on);
    label(magnify, on ? 'Fit to screen' : 'Zoom in');
    if (on) {
      const image = $('img',media);
      if (!image?.naturalWidth) return closeUp(false);
      const factor = Math.min(media.clientWidth / image.naturalWidth, media.clientHeight / image.naturalHeight);
      const large = Math.max(innerWidth < 630 ? 2.5 : 1.8, Math.min(4, media.clientHeight / (image.naturalHeight * factor)));
      image.style.width = Math.round(factor * large * image.naturalWidth) + 'px';
      image.style.height = Math.round(factor * large * image.naturalHeight) + 'px';
      media.scrollLeft = (media.scrollWidth - media.clientWidth) / 2;
      media.scrollTop = (media.scrollHeight - media.clientHeight) / 2;
      media.tabIndex = 0;
      media.focus({preventScroll:true});
    } else {
      const image = $('img',media);
      if (image) { image.style.removeProperty('width'); image.style.removeProperty('height'); }
      media.removeAttribute('tabindex');
    }
  }
  magnify.addEventListener('click', () => closeUp(!media.classList.contains('close-up')));
  function setZoom(active) {
    closeUp(false);
    magnify.hidden = !active;
    modal.classList.toggle('zoomed', active);
    label(zoom, active ? 'Return to project' : 'Enlarge image');
    if (active) pane.scrollTop = 0;
  }
  function switchSlide(index) {
    closeUp(false);
    const slides = current.slides;
    item = (index + slides.length) % slides.length;
    const data = slides[item];
    const visual = document.createElement(data.video ? 'video' : 'img');
    if (data.video) {
      setZoom(false);
      visual.controls = true;
      visual.playsInline = true;
      visual.preload = 'none';
      visual.poster = 'assets/poster4.jpg';
      visual.setAttribute('aria-label', data.alt);
    } else {
      visual.alt = data.alt;
      visual.addEventListener('click', () => {
        if (media.classList.contains('close-up')) closeUp(false);
        else zoom.click();
      });
    }
    visual.src = data.src;
    media.replaceChildren(visual);
    zoom.hidden = !!data.video;
    $('#fraction').textContent = String(item + 1).padStart(2,'0') + ' / ' + String(slides.length).padStart(2,'0');
    $('#legend').textContent = data.caption;
    const options = $$('button',thumbs);
    options.forEach((btn,i) => btn.setAttribute('aria-pressed',String(i === item)));
    const thumb = options[item];
    thumbs.scrollLeft = thumb.offsetLeft - thumbs.offsetLeft - (thumbs.clientWidth-thumb.clientWidth)/2;
  }
  function renderStory(data) {
    const left = document.createElement('div');
    left.innerHTML = '<p class="role-label"></p><p class="story-lead"></p><div class="story-links"></div>';
    $('.role-label',left).textContent = data.role;
    $('.story-lead',left).textContent = data.description;
    for (const link of data.links) {
      const a = document.createElement('a');
      a.href = link.url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.className = 'text-link';
      a.textContent = link.label;
      a.insertAdjacentHTML('beforeend',icon('out'));
      $('.story-links',left).append(a);
    }
    $('#story').replaceChildren(left, ...data.story.map(part => {
      const block = document.createElement('div');
      const title = document.createElement('h3'), text = document.createElement('p');
      title.textContent = part.title;
      text.textContent = part.text;
      block.append(title,text);
      return block;
    }));
  }
  function show(data, demo = false) {
    current = data;
    setZoom(false);
    $('#project-name').textContent = data.title;
    $('#demo').hidden = data.id !== 'svgforge';
    renderStory(data);
    thumbs.replaceChildren(...data.slides.map((slide, i) => {
      const btn = document.createElement('button');
      label(btn, 'Slide ' + (i+1) + ' · ' + slide.caption);
      if (slide.video) btn.textContent = '▶';
      else {
        const image = new Image();
        image.alt = '';
        image.loading = 'lazy';
        image.src = 'assets/studio/thumbs/' + data.id + '-' + i + '.webp';
        btn.append(image);
      }
      btn.addEventListener('click', () => switchSlide(i));
      return btn;
    }));
    const next = projects[(projects.indexOf(data) + 1) % projects.length];
    $('strong',nextCase).textContent = next.title;
    nextCase.dataset.id = next.id;
    if (!modal.open) modal.showModal();
    $('#close').focus({preventScroll:true});
    pane.scrollTop = 0;
    switchSlide(history.state?.studio && Number.isInteger(history.state.slide) ? history.state.slide : 0);
    if (demo) requestAnimationFrame(() => $('#demo').scrollIntoView({block:'start'}));
  }
  function route() {
    const id = location.hash.slice(1);
    const experiment = objects.findIndex(button => button.dataset.object === id);
    if (experiment !== -1) {
      pickObject(experiment);
      $('#ai-tools').scrollIntoView();
    }
    const data = byId.get(id === 'svgforge-chat' ? 'svgforge' : id);
    if (data) {
      if (!step && projects[selected].id !== data.id) chooseFile(projects.indexOf(data));
      show(data,id === 'svgforge-chat');
    }
    else {
      if (modal.open) modal.close();
      const target = document.getElementById(id);
      if (target?.tagName === 'DETAILS') target.open = true;
    }
  }
  function go(id, slide = 0) {
    const state = {studio:true, slide};
    history[modal.open && history.state?.studio ? 'replaceState' : 'pushState'](state,'','#'+id);
    route();
  }
  function dismiss() {
    if (history.state?.studio) history.back();
    else {
      history.replaceState(null,'',location.pathname+location.search+'#projects');
      modal.close();
      if (step) selectFile(projects.indexOf(current));
      else track.scrollIntoView();
    }
  }
  for (const link of $$('[data-project]')) link.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    lastFocus = link;
    go(link.dataset.project);
  });
  window.addEventListener('hashchange', route);
  window.addEventListener('popstate', () => { if (modal.open && !history.state?.studio) modal.close(); });
  $('#next').addEventListener('click', () => switchSlide(item+1));
  $('#prev').addEventListener('click', () => switchSlide(item-1));
  nextCase.addEventListener('click', () => go(nextCase.dataset.id));
  zoom.addEventListener('click', () => {setZoom(!modal.classList.contains('zoomed'));zoom.focus({preventScroll:true});});
  $('#close').addEventListener('click', dismiss);
  modal.addEventListener('cancel', event => {
    event.preventDefault();
    if (modal.classList.contains('zoomed')) setZoom(false);
    else dismiss();
  });
  modal.addEventListener('close', () => {
    media.replaceChildren();
    syncWork();
    lastFocus?.focus({preventScroll:true});
  });
  modal.addEventListener('click', event => {
    if (event.target !== modal) return;
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dismiss();
  });
  document.addEventListener('keydown',event => {
    if (!modal.open) {
      if (event.key === 'Escape' && nav.classList.contains('open')) {toggleMenu(false);menu.focus();}
      return;
    }
    if (media.classList.contains('close-up') || event.target.tagName === 'VIDEO' || event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      switchSlide(item + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let swipeStart;
  gallery.addEventListener('touchstart', event => {
    swipeStart = !media.classList.contains('close-up') && event.touches.length === 1 && event.target.matches('#media img') ? event.touches[0] : null;
  },{passive:true});
  gallery.addEventListener('touchend', event => {
    if (!swipeStart || !event.changedTouches.length) return;
    const dx = event.changedTouches[0].clientX - swipeStart.clientX;
    const dy = event.changedTouches[0].clientY - swipeStart.clientY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy)*2) switchSlide(item + (dx<0 ? 1 : -1));
    swipeStart = null;
  },{passive:true});
  route();
})();
