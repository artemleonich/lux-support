// Public site statistics only. No remote scripts, persistent visitor IDs or navigation delays.
(() => {
  'use strict';
  const website = 'f9a7c90e-ad2b-4743-be98-992747ee3bde';
  const app = 'lux';
  const storeId = '6759823028';
  const host = 'artemleonich.github.io';
  const prefix = '/' + app + '-support/';
  const origin = 'https://' + host;
  const key = 'leonov-sites:skip-count';
  if (location.origin !== origin || !location.pathname.startsWith(prefix) ||
      self !== top || document.querySelectorAll('script[src="' + prefix + 'visits.js"]').length !== 1) return;
  const canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) return;
  const page = new URL(canonical.href);
  if (page.origin !== origin || !page.pathname.startsWith(prefix)) return;

  const blocked = () => navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' ||
    window.doNotTrack === '1' || navigator.webdriver === true;
  function skip() {
    try { return blocked() || localStorage.getItem(key) === '1'; }
    catch { return true; } // Respect browsers that have disabled site storage.
  }
  const control = document.querySelector('#site-stats-optout');
  if (control) {
    const sync = () => {
      control.checked = skip();
      control.disabled = blocked();
      try { localStorage.getItem(key); } catch { control.disabled = true; }
    };
    sync();
    control.closest('label').hidden = false;
    control.addEventListener('change', () => {
      try {
        if (control.checked) localStorage.setItem(key, '1');
        else localStorage.removeItem(key);
      } catch { /* storage can be disabled by the browser */ }
      sync();
    });
    window.addEventListener('storage', sync);
    window.addEventListener('pageshow', sync);
  }

  function source() {
    if (!document.referrer) return '';
    try {
      const ref = new URL(document.referrer);
      if (!['http:', 'https:'].includes(ref.protocol) || ref.hostname === host ||
          ref.username || ref.password || !/^[a-z0-9.-]+\.[a-z]{2,24}$/.test(ref.hostname) ||
          /\.(local|internal|lan|home|localhost|test|invalid|example|arpa)$/.test(ref.hostname)) return '';
      // Never send referring paths, ports, query strings, fragments or arbitrary subdomains.
      const levels = /\.(co|com|net|org|gov|ac)\.[a-z]{2}$/.test(ref.hostname) ? 3 : 2;
      const domain = ref.hostname.split('.').slice(-levels).join('.');
      return ref.protocol + '//' + domain + '/';
    } catch { return ''; }
  }

  function send(name) {
    if (skip() || document.prerendering || typeof fetch !== 'function') return;
    const payload = {
      website, hostname: host, tag: app, url: page.pathname,
      referrer: source(), language: navigator.language
    };
    if (name) payload.name = name;
    // Umami's public collection endpoint. No dashboard credentials in this script.
    try {
      fetch('https://gateway.umami.is/api/send', {
        method: 'POST', keepalive: true, credentials: 'omit', referrerPolicy: 'no-referrer',
        redirect: 'error', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'event', payload })
      }).catch(() => {});
    } catch { /* The site and its links work independently of analytics. */ }
  }

  let viewed = false;
  function view() {
    if (viewed || document.visibilityState !== 'visible' || document.prerendering) return;
    viewed = true;
    send();
  }
  view();
  document.addEventListener('visibilitychange', view);
  document.addEventListener('prerenderingchange', view, { once: true });
  window.addEventListener('pageshow', event => {
    if (event.persisted) { viewed = false; view(); }
  });

  function storeClick(event) {
    if (!event.isTrusted || event.defaultPrevented ||
        event.button !== (event.type === 'auxclick' ? 1 : 0)) return;
    const link = event.target.closest?.('a[href]');
    if (!link || link.hasAttribute('download')) return;
    let dest;
    try { dest = new URL(link.href); } catch { return; }
    if (dest.origin === 'https://apps.apple.com' &&
        dest.pathname.split('/').includes('id' + storeId)) send('App Store · Lux');
  }
  document.addEventListener('click', storeClick, { passive: true });
  document.addEventListener('auxclick', storeClick, { passive: true });
})();
