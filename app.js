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

  function read() {
    var param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'ar' || param === 'en') return param;
    try {
      return localStorage.getItem('hasancraft-lang');
    } catch (e) {
      return null;
    }
  }

  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.title = TITLES[lang];
    if (btn) btn.setAttribute('aria-label', LABELS[lang]);
  }

  apply(read() === 'en' ? 'en' : 'ar');

  if (btn) {
    btn.addEventListener('click', function () {
      var next = root.getAttribute('data-lang') === 'ar' ? 'en' : 'ar';
      try {
        localStorage.setItem('hasancraft-lang', next);
      } catch (e) {}
      apply(next);
    });
  }
})();
