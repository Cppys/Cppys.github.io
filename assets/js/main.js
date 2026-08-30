/* ═══════════════════════════════════════════════════════════════════════
   Kenfeng Huang — academic homepage
   Theme toggle · scroll-spy · reveal-on-scroll · BibTeX copy · back-to-top
   No dependencies. Every feature degrades gracefully without JS.
   ═══════════════════════════════════════════════════════════════════════ */
(function () {
  'use strict';

  var root = document.documentElement;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Theme ─────────────────────────────────────────────────────────── */
  var toggle = document.getElementById('themeToggle');
  var media = window.matchMedia('(prefers-color-scheme: dark)');

  function setTheme(theme, persist) {
    root.dataset.theme = theme;
    if (persist) {
      try { localStorage.setItem('theme', theme); } catch (e) { /* private mode */ }
    }
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true);
    });
  }

  // Follow the OS only while the visitor hasn't made an explicit choice.
  var onSystemChange = function (e) {
    var chosen = null;
    try { chosen = localStorage.getItem('theme'); } catch (err) { /* ignore */ }
    if (!chosen) setTheme(e.matches ? 'dark' : 'light', false);
  };
  if (media.addEventListener) media.addEventListener('change', onSystemChange);
  else if (media.addListener) media.addListener(onSystemChange);

  /* ── Language ──────────────────────────────────────────────────────── */
  // Every translatable string exists twice in the markup, tagged
  // data-lang="en" / "zh"; CSS keys off <html lang> to show one of them.
  var META = {
    en: {
      title: 'Kenfeng Huang',
      desc: 'Kenfeng Huang — final-year undergraduate in Software Engineering at South China ' +
            'University of Technology, working on LLM agents, large language models and NLP.'
    },
    zh: {
      // TODO: put your Chinese name here, e.g. '黄某某 | Kenfeng Huang'
      title: 'Kenfeng Huang',
      desc: '华南理工大学软件学院软件工程专业大四本科生，研究方向为大模型智能体、大语言模型与自然语言处理。'
    }
  };

  var langToggle = document.getElementById('langToggle');
  var descTag = document.querySelector('meta[name="description"]');

  function setLang(lang, persist) {
    root.lang = lang;
    var meta = META[lang] || META.en;
    document.title = meta.title;
    if (descTag) descTag.setAttribute('content', meta.desc);
    if (persist) {
      try { localStorage.setItem('lang', lang); } catch (e) { /* private mode */ }
    }
  }

  setLang(root.lang === 'zh' ? 'zh' : 'en', false);   // sync <title> with the pre-paint choice

  if (langToggle) {
    langToggle.addEventListener('click', function () {
      setLang(root.lang === 'zh' ? 'en' : 'zh', true);
    });
  }

  /* ── Sticky top bar shadow ─────────────────────────────────────────── */
  var topbar = document.getElementById('topbar');
  var toTop = document.getElementById('toTop');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (topbar) topbar.classList.toggle('is-stuck', y > 24);
    if (toTop) toTop.hidden = y < 500;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toTop) {
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
  }

  /* ── Scroll-spy: highlight the section currently in view ───────────── */
  var links = Array.prototype.slice.call(document.querySelectorAll('.topbar__nav a[href^="#"]'));
  var sections = links
    .map(function (a) { return document.querySelector(a.getAttribute('href')); })
    .filter(Boolean);

  if (sections.length && 'IntersectionObserver' in window) {
    var visible = new Set();

    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) visible.add(entry.target.id);
        else visible.delete(entry.target.id);
      });

      // Of everything on screen, mark the one nearest the top of the document.
      var current = sections
        .filter(function (s) { return visible.has(s.id); })
        .map(function (s) { return s.id; })[0];

      if (!current) return;
      links.forEach(function (a) {
        a.classList.toggle('is-active', a.getAttribute('href') === '#' + current);
      });
    }, { rootMargin: '-88px 0px -55% 0px', threshold: 0 });

    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ── Reveal sections as they enter the viewport ────────────────────── */
  var revealables = document.querySelectorAll('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('is-static'); });
  } else {
    var revealer = new IntersectionObserver(function (entries, obs) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        obs.unobserve(entry.target);            // animate once, then stop watching
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });

    revealables.forEach(function (el) { revealer.observe(el); });

    // Anything already on screen at load should appear immediately.
    window.addEventListener('load', function () {
      revealables.forEach(function (el) {
        if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
      });
    });
  }

  /* ── Footer year ───────────────────────────────────────────────────── */
  var thisYear = String(new Date().getFullYear());
  document.querySelectorAll('.year').forEach(function (el) { el.textContent = thisYear; });
})();
