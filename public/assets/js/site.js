// AVR-Flash website: download links from release.js, navigation, screenshots, manual contents.
(() => {
  'use strict';
  const R = window.AVRFLASH_RELEASE || { files: {} };
  const C = window.AVRFLASH_CONFIG || {};
  // an explicit githubRepo in config.js wins over the repository detected during the Vercel build
  const repo = String(C.githubRepo || window.AVRFLASH_REPO || '')
    .trim().replace(/^https?:\/\/github\.com\//i, '').replace(/\.git$/, '').replace(/\/+$/, '');
  const tag = C.releaseTag || 'latest';
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const fmtSize = b => (b >= 1048576 ? (b / 1048576).toFixed(b >= 10485760 ? 0 : 1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB');
  const releaseUrl = name => {
    if (!repo) return null;
    const where = tag === 'latest' ? 'latest/download' : 'download/' + encodeURIComponent(tag);
    return `https://github.com/${repo}/releases/${where}/${encodeURIComponent(name)}`;
  };
  const fileUrl = f => (f.path ? f.path : releaseUrl(f.name));

  // ------------------------------------------------------------ downloads
  $$('[data-dl]').forEach(a => {
    const f = R.files[a.dataset.dl];
    if (!f) return;
    const url = fileUrl(f);
    if (url) {
      a.href = url;
      if (f.path) a.setAttribute('download', f.name);
      a.removeAttribute('aria-disabled');
    } else {
      a.href = '#download';
      a.title = 'The Windows files are attached to the GitHub Release of this website (see README.md).';
    }
  });
  $$('[data-size]').forEach(el => { const f = R.files[el.dataset.size]; if (f) el.textContent = fmtSize(f.bytes); });
  $$('[data-sha]').forEach(el => { const f = R.files[el.dataset.sha]; if (f) el.textContent = f.sha256; });
  $$('[data-file]').forEach(el => { const f = R.files[el.dataset.file]; if (f) el.textContent = f.name; });
  $$('[data-version]').forEach(el => {
    const v = el.dataset.version === 'firmware' ? R.firmwareVersion : R.appVersion;
    if (v) el.textContent = v;
  });
  $$('[data-release-date]').forEach(el => {
    if (!R.date) return;
    const d = new Date(R.date + 'T12:00:00');
    el.textContent = d.toLocaleDateString('en', { year: 'numeric', month: 'long', day: 'numeric' });
  });
  $$('[data-gh]').forEach(a => {
    if (!repo) { a.hidden = true; return; }
    const part = { repo: '', releases: '/releases', issues: '/issues' }[a.dataset.gh] || '';
    a.href = `https://github.com/${repo}${part}`;
  });
  $$('[data-needs-repo]').forEach(el => { el.hidden = !repo; });
  $$('[data-no-repo]').forEach(el => { el.hidden = !!repo; });

  // copy a checksum
  $$('.copy').forEach(btn => btn.addEventListener('click', async () => {
    const code = btn.parentElement.querySelector('code');
    if (!code) return;
    try {
      await navigator.clipboard.writeText(code.textContent.trim());
      const old = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(() => { btn.textContent = old; }, 1400);
    } catch (e) {
      const range = document.createRange();
      range.selectNodeContents(code);
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
    }
  }));

  // ------------------------------------------------------------ the visitor's system
  const ua = navigator.userAgent || '';
  const os = /Android/i.test(ua) ? 'android'
    : /iPhone|iPad|iPod/i.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ? 'ios'
      : /Windows/i.test(ua) ? 'windows'
        : /Mac OS X|Macintosh/i.test(ua) ? 'mac'
          : /Linux|CrOS/i.test(ua) ? 'linux' : 'other';
  document.documentElement.dataset.os = os;
  const card = os === 'android' ? 'android' : os === 'windows' ? 'windows' : (os === 'mac' || os === 'linux') ? 'browser' : '';
  const rec = card && document.querySelector(`[data-os-card="${card}"]`);
  if (rec) {
    rec.classList.add('recommended');
    const b = document.createElement('span');
    b.className = 'badge-rec';
    b.textContent = 'For this device';
    rec.prepend(b);
  }
  const hero = document.getElementById('heroPrimary');
  const heroSecondary = document.getElementById('heroSecondary');
  if (hero && os === 'android') {
    const f = R.files.android;
    hero.href = fileUrl(f);
    hero.setAttribute('download', f.name);
    hero.querySelector('.btn-label').textContent = 'Download for Android';
    hero.querySelector('.btn-sub').textContent = 'APK · ' + fmtSize(f.bytes) + ' · Android 6.0+';
    hero.querySelector('use').setAttribute('href', '#i-android');
    // the second button would offer Android again: point it to the other downloads instead
    if (heroSecondary) {
      heroSecondary.href = '#download';
      heroSecondary.querySelector('use').setAttribute('href', '#i-windows');
      heroSecondary.querySelector('.btn-label').textContent = 'Windows & other systems';
      heroSecondary.querySelector('.btn-sub').textContent = 'PC app · browser version';
    }
  } else if (hero && os !== 'windows' && os !== 'other') {
    hero.href = '#download';
    hero.removeAttribute('download');
    hero.querySelector('.btn-label').textContent = 'Get the app';
    hero.querySelector('.btn-sub').textContent = 'Windows · Android · browser version';
  }

  // ------------------------------------------------------------ header and mobile navigation
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', e => {
      if (e.target.closest('a')) { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
    addEventListener('keydown', e => {
      if (e.key === 'Escape' && links.classList.contains('open')) { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); toggle.focus(); }
    });
  }

  // ------------------------------------------------------------ screenshots: phone / PC tabs, PC thumbnails
  $$('[data-tabs]').forEach(group => {
    const tabs = $$('[role="tab"]', group);
    tabs.forEach(tab => tab.addEventListener('click', () => {
      tabs.forEach(t => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        const panel = document.getElementById(t.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
      });
    }));
  });
  $$('[data-shot]').forEach(btn => btn.addEventListener('click', () => {
    const img = document.getElementById(btn.dataset.target);
    if (!img) return;
    img.src = btn.dataset.shot;
    img.alt = btn.dataset.alt || img.alt;
    const cap = document.getElementById(btn.dataset.target + 'Cap');
    if (cap) cap.textContent = btn.dataset.alt || '';
    $$('[data-shot]', btn.parentElement).forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  }));

  // ------------------------------------------------------------ manual: highlight the section in the contents
  const sections = $$('.doc section[id]');
  if (sections.length && 'IntersectionObserver' in window) {
    const tocLinks = $$('.toc a[href^="#"]');
    const setActive = id => tocLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    const visible = new Map();
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => visible.set(en.target.id, en.isIntersecting ? en.boundingClientRect.top : null));
      const shown = sections.filter(s => visible.get(s.id) !== null && visible.get(s.id) !== undefined);
      if (shown.length) setActive(shown[0].id);
    }, { rootMargin: '-80px 0px -60% 0px', threshold: 0 });
    sections.forEach(s => io.observe(s));
    const mobileToc = document.querySelector('.toc-mobile');
    if (mobileToc) mobileToc.addEventListener('click', e => { if (e.target.closest('a')) mobileToc.open = false; });
  }
  $$('[data-print]').forEach(b => b.addEventListener('click', () => print()));
  $$('[data-year]').forEach(el => { el.textContent = String(new Date().getFullYear()); });
})();
