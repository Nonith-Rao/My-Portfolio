/* Basic page-view analytics. No cookies, visitor identifiers or browser storage. */
(() => {
  if (!['my-portfolio-xi-virid-42.vercel.app'].includes(location.hostname)) return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1' || navigator.webdriver) return;
  const page = location.pathname.replace(/\.html$/, '').replace(/\/$/, '') || '/';
  const path = page === '/index' ? '/' : page;
  if (!['/', '/ux-portfolio', '/privacy'].includes(path)) return;
  const ref = new URLSearchParams(location.search).get('ref');
  const body = JSON.stringify({page_path: path,
    application_ref: ref && /^[a-zA-Z0-9_-]{1,64}$/.test(ref) ? ref : null});
  let timer = null, sent = false;
  function visible() {
    if (timer !== null) { clearTimeout(timer); timer = null; }
    if (sent || document.visibilityState !== 'visible') return;
    timer = setTimeout(() => {
      if (sent || document.visibilityState !== 'visible') return;
      sent = true;
      document.removeEventListener('visibilitychange', visible);
      fetch('/api/visit', {method: 'POST', headers: {'Content-Type': 'application/json'},
        body, credentials: 'same-origin', keepalive: true}).catch(() => {});
    }, 2000);
  }
  document.addEventListener('visibilitychange', visible);
  visible();
})();
