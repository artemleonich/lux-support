'use strict';
const menu = document.querySelector('.languages');
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.open) {
    menu.open = false;
    menu.querySelector('summary').focus();
  }
});
for (const ev of ['pointerdown', 'focusin']) {
  document.addEventListener(ev, event => {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  });
}

const demo = document.querySelector('.demo');
if (demo) {
  const screen = demo.querySelector('.display');
  const buttons = [...demo.querySelectorAll('[data-view]')];
  const slides = [...screen.querySelectorAll('img')];
  let current = 0;
  function select(index, focus = false) {
    current = (index + slides.length) % slides.length;
    buttons.forEach((button, n) => {
      button.setAttribute('aria-pressed', String(current === n));
            slides[n].hidden = current !== n;
      demo.querySelectorAll(".slide-caption > div")[n].hidden = current !== n;
    });
    if (focus) buttons[current].focus({preventScroll: true});
  }
  buttons.forEach((button, n) => {
    button.addEventListener('click', () => select(n));
    button.addEventListener('keydown', e => {
      const keys = {ArrowRight: n + 1, ArrowLeft: n - 1, Home: 0, End: buttons.length - 1};
      if (Object.hasOwn(keys, e.key)) {
        e.preventDefault();
        select(keys[e.key], true);
      }
    });
  });
  let start;
  screen.addEventListener('touchstart', e => {
    start = e.touches.length === 1 ? e.touches[0] : null;
  }, {passive:true});
  screen.addEventListener('touchcancel', () => {start = null;});
  screen.addEventListener('touchend', e => {
    if (!start || e.touches.length) return;
    const dx = start.clientX - e.changedTouches[0].clientX;
    const dy = start.clientY - e.changedTouches[0].clientY;
    if (Math.abs(dx) > Math.max(36, Math.abs(dy) * 1.4)) select(current + Math.sign(dx));
    start = null;
  }, {passive:true});
  demo.querySelector('.chooser').hidden = false;

  const slider = document.getElementById('kelvin');
  const sample = slider.closest('.interactive');
  const number = new Intl.NumberFormat(document.documentElement.lang);
  // Illustrative display colours for the lighting preview.
  const levels = [[1800,255,143,68],[3200,255,198,140],[4500,255,225,195],
                  [5600,255,244,232],[6500,248,250,255],[10000,163,203,255]];
  function illuminate() {
    const k = slider.valueAsNumber;
    const i = levels.findIndex((v,n) => n > 0 && k <= v[0]);
    const a = levels[i-1], b = levels[i], t = (k - a[0]) / (b[0] - a[0]);
    const rgb = a.slice(1).map((v,c) => Math.round(v + t * (b[c+1] - v)));
    const label = number.format(k) + '\u00a0K';
    slider.setAttribute('aria-valuetext', label);
    sample.querySelector('output').value = label;
    sample.style.setProperty('--light', 'rgb(' + rgb.join(',') + ')');
  }
  illuminate();
  slider.addEventListener('input', illuminate);
  sample.hidden = false;
}

// Directory URLs resolve on GitHub Pages. Finder previews need an explicit filename.
if (location.protocol === 'file:') {
  for (const anchor of document.querySelectorAll('a[href]')) {
    const href = anchor.getAttribute('href');
    if (!href || /^[a-z][a-z0-9+.-]*:|^\/\//i.test(href)) continue;
    const url = new URL(href, document.baseURI);
    if (url.protocol === 'file:' && url.pathname.endsWith('/')) {
      url.pathname += 'index.html';
      anchor.href = url.href;
    }
  }
}


// Preserve normal fragment links and make the answer visible when opening a specific help topic.
function revealTopic() {
  const el = document.getElementById(location.hash.slice(1));
  if (el instanceof HTMLDetailsElement && el.closest('#faq')) el.open = true;
}
window.addEventListener('hashchange', revealTopic);
revealTopic();
