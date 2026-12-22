(() => {
  'use strict';
  const requested = new URLSearchParams(location.search).get('lang') || navigator.language || 'zh-CN';
  const locale = /^zh-(?:TW|HK|MO|Hant)/i.test(requested) ? 'zh-TW' :
    /^zh/i.test(requested) ? 'zh-CN' : /^ja/i.test(requested) ? 'ja-JP' : 'en-US';
  document.documentElement.lang = locale;
  document.documentElement.classList.add('localized');
  document.addEventListener('DOMContentLoaded', () => {
    const heading = document.getElementById(locale).querySelector('h1');
    document.title = 'Bandy · ' + heading.textContent;
  });
})();
