(function () {
  var root = document.documentElement;
  var btn = document.getElementById('lang-toggle');
  var TITLES = {
    ar: 'hasancraft — ورشة ويب صغيرة',
    en: 'hasancraft — a small web workshop'
  };
  var LABELS = {
    ar: 'Switch to English',
    en: 'التبديل إلى العربية'
  };

  // The browser's own language decides when nobody has chosen one:
  // Arabic for an Arabic browser, English for anything else. The inline
  // script in the head runs the same order before first paint.
  function browserLang() {
    var tags = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < tags.length; i++) {
      var primary = String(tags[i] || '').toLowerCase().split('-')[0];
      if (primary) return primary === 'ar' ? 'ar' : 'en';
    }
    return 'ar';
  }

  function read() {
    var param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'ar' || param === 'en') return param;
    try {
      var stored = localStorage.getItem('hasancraft-lang');
      if (stored === 'ar' || stored === 'en') return stored;
    } catch (e) {}
    return browserLang();
  }

  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.title = TITLES[lang];
    if (btn) btn.setAttribute('aria-label', LABELS[lang]);
  }

  // Each section exists once per language, so an English anchor has its own id.
  var SECTION_IDS = { services: 'services-en', work: 'work-en', contact: 'contact-en' };

  function sectionFor(hash) {
    var base = String(hash || '').replace(/^#/, '').replace(/-en$/, '');
    if (!SECTION_IDS[base]) return null;
    return root.getAttribute('data-lang') === 'en' ? SECTION_IDS[base] : base;
  }

  function jump() {
    var id = sectionFor(window.location.hash);
    if (!id) return;
    var el = document.getElementById(id);
    if (!el) {
      // The section exists only in English (the work section), so show English
      // and go there rather than leaving the click doing nothing.
      apply('en');
      try {
        localStorage.setItem('hasancraft-lang', 'en');
      } catch (e) {}
      // Keep the address bar honest, so a reload shows what is on screen.
      try {
        var url = new URL(window.location.href);
        if (url.searchParams.has('lang')) {
          url.searchParams.set('lang', 'en');
          window.history.replaceState(null, '', url.toString());
        }
      } catch (e) {}
      el = document.getElementById(SECTION_IDS[String(window.location.hash || '').replace(/^#/, '').replace(/-en$/, '')]);
    }
    if (el) el.scrollIntoView();
  }

  apply(read() === 'en' ? 'en' : 'ar');
  jump();

  // Nav links change the hash; jump() decides which language that section
  // lives in and takes you there.
  window.addEventListener('hashchange', jump);

  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-lang') === 'ar' ? 'en' : 'ar';
      try {
        localStorage.setItem('hasancraft-lang', next);
      } catch (e) {}
      apply(next);
      jump();
    });
  }
})();
