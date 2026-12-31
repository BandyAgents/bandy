(() => {
  'use strict';
  if (typeof BandyLanguages === 'undefined') return;
  const home = document.querySelector('header .brand');
  const select = document.querySelector('#lang-select');
  const html = document.documentElement;
  const current = BandyLanguages.preferred('en-US');

  function render(lang) {
    const article = document.getElementById(lang);
    if (!article) return;
    for (const node of document.querySelectorAll('article')) node.hidden = node !== article;
    html.lang = lang;
    home.href = '../?lang=' + lang;
    select.setAttribute('aria-label', article.dataset.language);
    document.title = 'Bandy · ' + article.querySelector('h1').textContent;
  }

  BandyLanguages.setup(select, current, lang => {
    render(lang);
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    url.hash = '';
    try { history.replaceState(null, '', url); } catch { /* Local previews may be read-only. */ }
  });
  render(current);
})();
