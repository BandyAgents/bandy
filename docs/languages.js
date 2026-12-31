// The desktop app uses the same BCP 47 tags. Keep the labels in each language.
const BandyLanguages = (() => {
  'use strict';
  const names = {
    'zh-CN': '简体中文', 'zh-TW': '繁體中文', 'en-US': 'English', 'ja-JP': '日本語',
    'ko-KR': '한국어', 'de-DE': 'Deutsch', 'es-ES': 'Español', 'fr-FR': 'Français',
    'pt-BR': 'Português (Brasil)', 'ru-RU': 'Русский'
  };
  const storageKey = 'bandy.language';

  function resolve(raw) {
    const tag = String(raw || '').trim().toLowerCase().replaceAll('_', '-');
    const prefix = tag.split('-')[0];
    if (prefix === 'zh') return /^zh-(?:hant|tw|mo|hk)(?:-|$)/.test(tag) ? 'zh-TW' : 'zh-CN';
    return Object.keys(names).find(code => code.split('-')[0] === prefix);
  }

  function preferred(fallback = 'zh-CN') {
    let saved;
    try { saved = localStorage.getItem(storageKey); } catch { /* Storage is optional. */ }
    return resolve(new URL(location.href).searchParams.get('lang')) || resolve(saved) ||
      (navigator.languages || []).map(resolve).find(Boolean) || resolve(navigator.language) || fallback;
  }

  function setup(select, current, onChange) {
    for (const [code, name] of Object.entries(names)) {
      const option = new Option(name, code);
      option.lang = code;
      select.add(option);
    }
    select.value = current;
    select.addEventListener('change', () => {
      const code = select.value;
      if (!Object.hasOwn(names, code)) return;
      try { localStorage.setItem(storageKey, code); } catch { /* Storage is optional. */ }
      onChange(code);
    });
  }

  return { names, resolve, preferred, setup };
})();
