/* GoInfo redesign — shared behaviour (preview). Vanilla JS, no frameworks. */
(function () {
  'use strict';
  var d = document, root = d.documentElement;

  /* sticky header shadow */
  var header = d.querySelector('.gn-header');
  function onScroll() { if (header) header.classList.toggle('is-stuck', window.scrollY > 4); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  /* mobile menu */
  var menuBtn = d.querySelector('.gn-menu-btn');
  var nav = d.getElementById('gn-nav');
  function closeMenu() { if (!menuBtn || !nav) return; menuBtn.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('is-open', !open);
    });
    d.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closeMenu(); } });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) closeMenu(); });
    window.addEventListener('resize', function () { if (window.innerWidth > 960) closeMenu(); });
  }

  /* subtle reveal on scroll */
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = d.querySelectorAll('.reveal');
  if (!reduce && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -40px 0px', threshold: 0.05 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* footer year */
  d.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });

  /* visitor counter: counts each visitor once per day (same logic and day flag as the previous live site).
     Aggregate count only; no IP or tracking data sent. */
  var counter = d.querySelector('[data-gn-counter]');
  if (counter && window.fetch) {
    var KEY = 'goinfo-visitor-counted';
    var now = new Date();
    var today = now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0') + '-' + String(now.getDate()).padStart(2, '0');
    var counted = false;
    try { counted = !!(window.localStorage && localStorage.getItem(KEY) === today); } catch (e) {}
    if (!counted) counted = document.cookie.split(';').some(function (c) { return c.trim() === KEY + '=' + today; });
    function markCounted() {
      try { if (window.localStorage) localStorage.setItem(KEY, today); } catch (e) {}
      var midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      var maxAge = Math.max(60, Math.floor((midnight - now) / 1000));
      document.cookie = KEY + '=' + today + '; Max-Age=' + maxAge + '; Path=/; SameSite=Lax' + (location.protocol === 'https:' ? '; Secure' : '');
    }
    fetch('/api/goinfo-visitor-count.php', {
      method: counted ? 'GET' : 'POST',
      credentials: 'same-origin',
      headers: { 'Accept': 'application/json' },
      cache: 'no-store'
    })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || typeof j.count !== 'number' || !isFinite(j.count)) return;
        if (!counted) markCounted();
        counter.textContent = 'Visitors: ' + j.count.toLocaleString('en-US');
        counter.hidden = false;
      }).catch(function () {});
  }
})();

/* Homepage search: site cards + Daily Diary posts + Google site: fallback.
   Mirrors the search box added on 14 Dec 2026, restyled for the new design. */
(function () {
  'use strict';
  var form = document.getElementById('home-search');
  if (!form) return;
  var base = form.getAttribute('data-base') || '/';
  var input = document.getElementById('home-search-input');
  var clearBtn = form.querySelector('.gs-clear');
  var panel = document.getElementById('home-search-panel');
  var siteList = document.getElementById('home-search-site');
  var diaryList = document.getElementById('home-search-diary');
  var status = document.getElementById('home-search-status');
  var google = document.getElementById('home-search-google');
  var googleLink = document.getElementById('home-search-google-link');
  var DIARY_MAX = 6;

  var index = Array.prototype.map.call(document.querySelectorAll('[data-search]'), function (el) {
    var titleEl = el.querySelector('h2, h3');
    return {
      el: el,
      href: el.getAttribute('href'),
      title: titleEl ? titleEl.textContent.trim() : el.textContent.trim(),
      text: el.textContent + ' ' + (el.getAttribute('data-search') || '') + ' ' + (el.getAttribute('href') || '')
    };
  });
  var posts = null, postsState = 'idle', pending = [];
  function loadDiary(done) {
    done = done || function () {};
    if (postsState === 'loaded' || postsState === 'failed') { done(); return; }
    pending.push(done);
    if (postsState === 'loading') return;
    postsState = 'loading';
    function finish(state, data) { postsState = state; posts = data; var cbs = pending; pending = []; cbs.forEach(function (cb) { cb(); }); }
    try {
      fetch('/diary/posts.json', { credentials: 'same-origin' })
        .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then(function (data) { finish('loaded', Array.isArray(data) ? data : (data && Array.isArray(data.posts) ? data.posts : [])); })
        .catch(function () { finish('failed', null); });
    } catch (e) { finish('failed', null); }
  }
  function norm(s) { s = String(s || '').toLowerCase(); try { s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); } catch (e) {} return s; }
  function terms(q) { return norm(q).split(/\s+/).filter(Boolean); }
  function matches(text, ts) { var t = norm(text); return ts.every(function (w) { return t.indexOf(w) !== -1; }); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function postText(p) {
    var parts = [p.headline, p.title, p.shortTitle, p.category, p.source, (p.tags || []).join(' '), (p.points || []).join(' ')];
    (p.sections || []).forEach(function (s) { parts.push(s.heading, (s.points || []).join(' ')); });
    return parts.join(' ');
  }
  function filterCards(ts) {
    var shown = 0;
    index.forEach(function (it) {
      var ok = !ts.length || matches(it.text, ts);
      it.el.classList.toggle('is-hidden', !ok);
      if (ok) shown++;
    });
    return shown;
  }
  function renderDiary(ts) {
    diaryList.innerHTML = '';
    if (!ts.length) return 0;
    if (postsState === 'failed') { diaryList.innerHTML = '<li class="none">Diary posts could not be loaded right now.</li>'; return 0; }
    var hits = (posts || []).filter(function (p) { return p && p.id && matches(postText(p), ts); });
    diaryList.innerHTML = hits.length
      ? hits.slice(0, DIARY_MAX).map(function (p) {
          var m = [p.dateShort || p.date, p.category].filter(Boolean).join(' · ');
          return '<li><a href="https://goinfo.info/diary/#' + encodeURIComponent(p.id) + '"><span class="t">' + esc(p.headline || p.shortTitle || p.title || p.id) + '</span><span class="m">' + esc(m) + '</span></a></li>';
        }).join('') + (hits.length > DIARY_MAX ? '<li class="none"><a href="https://goinfo.info/diary/">See all ' + hits.length + ' matching diary posts</a></li>' : '')
      : '<li class="none">No diary posts match.</li>';
    return hits.length;
  }

  function render(q) {
    q = q.trim();
    var ts = terms(q);
    clearBtn.hidden = !input.value;
    var cardHits = filterCards(ts);
    if (!ts.length) { panel.hidden = true; google.hidden = true; status.textContent = ''; return; }
    panel.hidden = false;
    googleLink.href = 'https://www.google.com/search?q=' + encodeURIComponent('site:goinfo.info ' + q);
    google.hidden = false;
    var siteHits = index.filter(function (it) { return matches(it.text, ts); });
    siteList.innerHTML = siteHits.length
      ? siteHits.map(function (it) { return '<li><a href="' + esc(it.href) + '"><span class="t">' + esc(it.title) + '</span><span class="m">Open</span></a></li>'; }).join('')
      : '<li class="none">No matching cards on this page.</li>';
    if (postsState === 'idle' || postsState === 'loading') { status.textContent = 'Searching…'; diaryList.innerHTML = '<li class="none">Loading diary posts…</li>'; }
    loadDiary(function () {
      if (input.value.trim() !== q) return;
      var diaryHits = renderDiary(ts);
      if (!cardHits && !diaryHits) {
        status.textContent = postsState === 'failed' ? 'No results on this page for “' + q + '”. Diary posts could not be loaded.' : 'No results for “' + q + '”.';
      } else {
        status.textContent = cardHits + ' on this page · ' + (postsState === 'failed' ? 'diary unavailable' : diaryHits + ' diary post' + (diaryHits === 1 ? '' : 's'));
      }
    });
  }

  input.addEventListener('input', function () { render(input.value); });
  input.addEventListener('focus', function () { loadDiary(); if (input.value.trim()) render(input.value); });
  clearBtn.addEventListener('click', function () { input.value = ''; render(''); input.focus(); });
  input.addEventListener('keydown', function (e) { if (e.key === 'Escape') { input.value = ''; render(''); } });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var q = input.value.trim();
    if (!q) { input.focus(); return; }
    var ts = terms(q);
    render(q);
    var vis = index.filter(function (it) { return !it.el.classList.contains('is-hidden'); })[0];
    var first = diaryList.querySelector('a');
    var target = (vis && vis.el) || first;
    if (target && input.value.trim()) target.focus({ preventScroll: true });
  });
  form.querySelectorAll('.gs-chips button').forEach(function (b) {
    b.addEventListener('click', function () { input.value = b.getAttribute('data-q') || b.textContent; render(input.value); input.focus(); });
  });
})();

/* Card filter (topic chips + text) on home and hub pages */
(function () {
  'use strict';
  var bar = document.querySelector('[data-filter-bar]');
  if (!bar) return;
  var cards = Array.prototype.slice.call(document.querySelectorAll('[data-filter-group] [data-topic]'));
  var line = document.querySelector('[data-filter-line]');
  var empty = document.querySelector('[data-filter-empty]');
  var current = 'all';
  function apply() {
    var n = 0;
    cards.forEach(function (c) {
      var ok = current === 'all' || (c.getAttribute('data-topic') || '').split(/\s+/).indexOf(current) !== -1;
      c.classList.toggle('is-hidden', !ok); if (ok) n++;
    });
    if (line) line.textContent = n + ' item' + (n === 1 ? '' : 's');
    if (empty) empty.classList.toggle('show', n === 0);
  }
  bar.querySelectorAll('button[data-filter]').forEach(function (b) {
    b.addEventListener('click', function () {
      current = b.getAttribute('data-filter');
      bar.querySelectorAll('button[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      apply();
    });
  });
  apply();
})();

/* Homepage diary band: show the latest diary posts (read-only) */
(function () {
  'use strict';
  var list = document.getElementById('diary-latest');
  if (!list || !window.fetch) return;
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  fetch('/diary/posts.json', { credentials: 'same-origin' })
    .then(function (r) { return r.ok ? r.json() : []; })
    .then(function (d) {
      var arr = Array.isArray(d) ? d : (d && Array.isArray(d.posts) ? d.posts : []);
      if (!arr.length) return;
      var sorted = arr.slice().sort(function (a, b) { return String(b.id || '').localeCompare(String(a.id || '')); });
      list.innerHTML = sorted.slice(0, 4).map(function (p) {
        return '<li><a href="https://goinfo.info/diary/#' + encodeURIComponent(p.id) + '"><span>' + esc(p.headline || p.shortTitle || p.title || p.id) + '</span><span class="m">' + esc(p.dateShort || p.date || '') + '</span></a></li>';
      }).join('');
    }).catch(function () {});
})();
