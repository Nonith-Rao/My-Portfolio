(() => {
  'use strict';
  if (typeof window.answerResume !== 'function') return;
  const get = id => document.getElementById('ask-' + id);
  const launch = get('launch'), panel = get('dialog'), clear = get('clear');
  const feed = get('feed'), log = get('log'), welcome = get('welcome');
  const form = get('form'), input = get('question'), follow = get('follow');
  const send = form.querySelector('button');
  const desktop = matchMedia('(pointer:fine)');
  let topic = '';

  // Only the résumé and the owner's public contact and project links can be offered.
  const links = {
    email: ['Email Nonith','mailto:nonithrao@icloud.com'],
    phone: ['Call Nonith','tel:+918309406465'],
    github: ['GitHub','https://github.com/Nonith-Rao'],
    resume: ['Résumé PDF','assets/studio/Nonith-Rao-Resume.pdf'],
    svgforge: ['Visit SvgForge','https://www.svgforge.in/'],
    trapcult: ['Visit Trapcult','https://www.trapcult.in/'],
    dsc: ['Google DSC','https://www.instagram.com/gdgcmlrit/'],
    projects: ['Selected work','#projects'],
    posters: ['View posters','#visuals'],
    experience: ['Experience','#experience'],
    lab: ['AI lab','#ai-tools']
  };

  function element(tag, text, name) {
    const node = document.createElement(tag);
    if (name) node.className = name;
    if (text) node.textContent = text;
    return node;
  }
  function makeLink(id) {
    const [caption, href] = links[id];
    const link = element('a', caption);
    link.href = href;
    if (id === 'resume') link.download = 'Nonith-Rao-Resume.pdf';
    if (href.startsWith('https:')) {
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
    }
    if (href.startsWith('#')) link.addEventListener('click', () => panel.close());
    return link;
  }
  function resizeInput() {
    send.disabled = !input.value.trim();
    input.style.height = 'auto';
    input.style.height = input.scrollHeight + 'px';
  }
  function showLatest() {
    const turn = log.lastElementChild;
    if (!turn) return;
    feed.scrollTop = Math.min(turn.offsetTop - 12, feed.scrollHeight - feed.clientHeight);
  }
  function ask(value) {
    const question = value.trim();
    if (!question) return;
    const answer = window.answerResume(question, topic);
    topic = answer.topic;
    welcome.hidden = true;
    clear.hidden = false;
    const turn = element('div', null, 'ask-turn');
    const bubble = element('div', null, 'ask-reply');
    bubble.append(element('p', answer.text));
    const actions = element('div', null, 'ask-links');
    for (const id of answer.links) {
      if (Object.hasOwn(links, id)) actions.append(makeLink(id));
    }
    if (actions.childElementCount) bubble.append(actions);
    turn.append(element('p', question, 'ask-user'), bubble);
    log.append(turn);
    if (log.childElementCount > 30) log.firstElementChild.remove();
    follow.replaceChildren(...answer.suggestions.map(text => element('button', text)));
    input.value = '';
    resizeInput();
    if (desktop.matches) input.focus({preventScroll:true});
    else if (document.activeElement !== input) feed.focus({preventScroll:true});
    showLatest();
  }
  function suggestion(event) {
    const button = event.target.closest('button');
    if (button) ask(button.textContent);
  }

  // Keep the composer above the on-screen keyboard on phones.
  function fitPanel() {
    if (!panel.open) return;
    const viewport = window.visualViewport;
    if (viewport) {
      panel.style.setProperty('--available', viewport.height + 'px');
      panel.style.setProperty('--lift', Math.max(0, innerHeight - viewport.height - viewport.offsetTop) + 'px');
    }
    resizeInput();
  }
  launch.hidden = false;
  launch.addEventListener('click', () => {
    panel.showModal();
    fitPanel();
    if (desktop.matches) input.focus({preventScroll:true});
  });
  window.visualViewport?.addEventListener('resize', fitPanel);
  window.visualViewport?.addEventListener('scroll', fitPanel);
  get('close').addEventListener('click', () => panel.close());
  panel.addEventListener('click', event => {
    if (event.target !== panel) return;
    const rect = panel.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) panel.close();
  });
  clear.addEventListener('click', () => {
    topic = '';
    log.replaceChildren();
    follow.replaceChildren();
    clear.hidden = true;
    welcome.hidden = false;
    input.value = '';
    resizeInput();
    feed.scrollTop = 0;
    (desktop.matches ? input : feed).focus({preventScroll:true});
  });
  get('start').addEventListener('click', suggestion);
  follow.addEventListener('click', suggestion);
  input.addEventListener('input', resizeInput);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter' && !event.shiftKey && !event.isComposing) {
      event.preventDefault();
      ask(input.value);
    }
  });
  form.addEventListener('submit', event => {event.preventDefault(); ask(input.value);});
})();
