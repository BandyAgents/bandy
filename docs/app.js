// Switch to 'released' only after all named assets and SHA256SUMS.txt are public.
const RELEASE_CONFIG = {
  status: 'released',
  unsignedPrerelease: true,
  version: '0.1.0-beta.1',
  mirror: 'https://pan.baidu.com/s/15-KxrRpSrXXppSQlf07iEg?pwd=v2hd',
  mirrorVersion: '0.1.0-beta.1',
  files: {
    arm: 'Bandy-{version}-mac-arm64.dmg',
    intel: 'Bandy-{version}-mac-x64.dmg',
    win: 'Bandy-Setup-{version}-x64.exe'
  }
};

(() => {
  'use strict';
  const repo = 'https://github.com/BandyAgents/bandy';
  const stamps = [9.6, 16.8, 49.2, 61.8, 76.8];
  const drawings = ['import', 'review', 'parallel', 'inline', 'handoff'];
  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));
  const film = $('#video');
  const lightbox = $('#lightbox');
  const storageKey = 'bandy.language';
  const version = RELEASE_CONFIG.version;
  const released = RELEASE_CONFIG.status === 'released';
  let locale, copy, activeStep = 1;
  let previousFocus;
  const narrow = matchMedia('(max-width: 950px)');
  function orientTabs() {
    $('#steps').setAttribute('aria-orientation', narrow.matches ? 'horizontal' : 'vertical');
  }
  orientTabs();
  narrow.addEventListener('change', orientTabs);

  function el(tag, text, css) {
    const node = document.createElement(tag);
    if (css) node.className = css;
    if (text !== undefined) node.textContent = text;
    return node;
  }

  // The copy contains only the two inline styles used in the READMEs.
  function paragraph(text) {
    const p = el('p');
    for (const part of text.split(/(\*\*[^*]+\*\*|\x60[^\x60]+\x60)/g)) {
      if (part.startsWith('**')) p.append(el('strong', part.slice(2, -2)));
      else if (part.startsWith('\x60')) p.append(el('code', part.slice(1, -1)));
      else p.append(part);
    }
    return p;
  }

  function resolveLang(value) {
    const tag = (value || '').trim().toLowerCase().replaceAll('_', '-');
    if (/^zh-(?:hant|tw|mo|hk)(?:-|$)/.test(tag)) return 'zh-TW';
    if (/^zh(?:-|$)/.test(tag)) return 'zh-CN';
    if (/^ja(?:-|$)/.test(tag)) return 'ja-JP';
    if (/^en(?:-|$)/.test(tag)) return 'en-US';
  }

  function preferredLanguage() {
    let saved;
    try { saved = localStorage.getItem(storageKey); } catch { /* Storage may be disabled. */ }
    return resolveLang(new URL(location.href).searchParams.get('lang')) ||
      resolveLang(saved) || resolveLang(navigator.language) || 'zh-CN';
  }

  function selectLanguage(lang) {
    if (lang !== locale) render(lang);
    const url = new URL(location.href);
    url.searchParams.set('lang', lang);
    try { history.replaceState(null, '', url); } catch { /* Allow local file previews. */ }
    try { localStorage.setItem(storageKey, lang); } catch { /* Keep the selection in this tab. */ }
  }

  function showCommand() {
    const key = $('#verify-file').value;
    const file = RELEASE_CONFIG.files[key].replace('{version}', version);
    $('#command').textContent = key === 'win'
      ? "Get-FileHash -LiteralPath '.\\" + file.replaceAll("'", "''") + "' -Algorithm SHA256"
      : "shasum -a 256 " + file;
    $('#copy').textContent = copy.copy;
  }
  $('#verify-file').addEventListener('change', showCommand);

  function renderRelease() {
    const unsigned = released && RELEASE_CONFIG.unsignedPrerelease;
    $('#version').textContent = 'v' + version;
    $('#status').textContent = unsigned ? copy.unsigned : released ? copy.released : copy.coming;
    $('.release').classList.toggle('live', released);
    $('.release').classList.toggle('unsigned', unsigned);
    $('#risk').hidden = !unsigned;
    $('#downloads').hidden = $('#checksums').hidden = $('#hash-list').hidden = !released;
    const tag = 'v' + encodeURIComponent(version);
    $('#progress').href = repo + '/releases' + (released ? '/tag/' + tag : '');
    $('#progress span').textContent = released ? copy.notes : copy.progress;
    if (!released) return;

    const base = repo + '/releases/download/' + tag + '/';
    const winFirst = /Windows/i.test(navigator.userAgent);
    const macFirst = /Macintosh/i.test(navigator.userAgent) && !/iPad|iPhone/.test(navigator.userAgent);
    const options = [
      ['arm', 'macOS', copy.arm],
      ['intel', 'macOS', 'Intel'],
      ['win', 'Windows', 'x64']
    ];
    if (winFirst) options.unshift(options.pop());
    const box = $('#downloads');
    const picker = $('#verify-file');
    const previous = picker.value;
    box.replaceChildren();
    picker.replaceChildren();
    for (const [key, system, chip] of options) {
      const file = RELEASE_CONFIG.files[key].replace('{version}', version);
      const primary = key === 'win' ? winFirst : macFirst;
      const link = el('a', undefined, 'btn ' + (primary ? 'primary' : 'secondary'));
      link.append(el('span', '↓ ' + system), el('span', chip));
      link.setAttribute('aria-label', copy.downloads + ' · ' + system + ' · ' + chip);
      link.dataset.platform = key;
      link.href = base + encodeURIComponent(file);
      const shell = key === 'win' ? 'PowerShell' : copy.terminal;
      picker.add(new Option(shell + ' · ' + chip, key));
      link.addEventListener('click', () => {
        picker.value = key;
        showCommand();
      });
      box.append(link);
    }
    if (previous) picker.value = previous;
    showCommand();
    if (RELEASE_CONFIG.mirrorVersion === version && /^https:\/\/[^/]/i.test(RELEASE_CONFIG.mirror)) {
      const url = new URL(RELEASE_CONFIG.mirror);
      const code = url.searchParams.get('pwd');
      const label = code ? copy.mirror + ' · ' + copy.mirrorCode + ' ' + code : copy.mirror;
      const mirror = el('a', undefined, 'text-link');
      mirror.append(el('span', label + ' ↗'), el('small', copy.mirrorHint));
      mirror.href = url.href;
      mirror.rel = 'noreferrer';
      box.append(mirror);
    }
    $('#hash-list').href = base + 'SHA256SUMS.txt';
  }

  function revealChecksums() {
    const panel = $('#checksums');
    if (released && location.hash === '#checksums') {
      panel.open = true;
      requestAnimationFrame(() => panel.scrollIntoView({ block: 'center', behavior: 'instant' }));
    }
  }
  window.addEventListener('hashchange', revealChecksums);

  $('#copy').addEventListener('click', async () => {
    const command = $('#command');
    try {
      await navigator.clipboard.writeText(command.textContent);
      $('#copy').textContent = copy.copied;
    } catch {
      const range = document.createRange();
      range.selectNodeContents(command);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      $('#copy').textContent = copy.select;
    }
  });

  function play() {
    film.controls = true;
    film.play().catch(() => { $('#cover-play').hidden = true; });
  }

  function cue(time, scroll) {
    if (Number.isFinite(time)) film.currentTime = time;
    play();
    if (scroll) {
      const room = innerHeight - $('.bar').offsetHeight;
      const target = $('#demo').offsetHeight > room ? film : $('#demo');
      target.scrollIntoView({ block: 'center' });
      film.focus({ preventScroll: true });
    }
  }

  function showChapter() {
    const t = film.currentTime;
    $$('.chapters button').forEach((button, index) => {
      if (t >= stamps[index] && t < (stamps[index + 1] ?? 97.2)) button.setAttribute('aria-current', 'step');
      else button.removeAttribute('aria-current');
    });
  }

  function renderFilm() {
    const media = copy.media;
    const time = film.currentTime;
    const playing = !film.paused && !film.ended;
    const ended = film.ended;
    const changed = film.getAttribute('src') !== media.video;
    film.poster = media.agents;
    $('#demo-cover').src = media.agents;
    $('#demo-cover').alt = copy.agentsAlt;
    $('#player').href = media.player;
    $('#watch').href = '#demo';
    if (changed) {
      film.src = media.video;
      if (time > 0 && !ended) film.currentTime = time;
    }
    // One track per locale keeps the browser from auto-enabling two Chinese variants.
    const track = el('track');
    track.kind = 'subtitles';
    track.src = media.captions;
    track.srclang = media.track;
    track.label = $('[data-lang="' + locale + '"]').textContent;
    track.default = true;
    film.replaceChildren(track);
    track.track.mode = 'showing';
    if (changed && playing) play();
    const chapters = copy.features.map(([label], i) => {
      const seconds = Math.round(stamps[i]);
      const timeLabel = [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':');
      const btn = el('button');
      btn.type = 'button';
      btn.dataset.start = stamps[i];
      btn.append(el('span', timeLabel, 'time'), el('span', label));
      btn.addEventListener('click', () => cue(stamps[i], false));
      return btn;
    });
    $('.chapters').replaceChildren(...chapters);
    showChapter();
  }
  film.addEventListener('play', () => { $('#cover-play').hidden = true; });
  film.addEventListener('ended', () => {
    film.controls = false;
    $('#cover-play').hidden = false;
  });
  for (const event of ['timeupdate', 'seeked']) film.addEventListener(event, showChapter);
  $('#watch').addEventListener('click', event => {
    event.preventDefault();
    cue(film.ended ? 0 : undefined, true);
  });
  $('#cover-play').addEventListener('click', () => {
    cue(film.ended ? 0 : undefined, false);
    film.focus({ preventScroll: true });
  });

  function selectStep(index, focus = false) {
    activeStep = index;
    $$('#steps button').forEach((button, i) => {
      const selected = i === index;
      button.setAttribute('aria-selected', String(selected));
      button.tabIndex = selected ? 0 : -1;
      $('#story-' + i).hidden = !selected;
      if (selected && focus) button.focus();
    });
  }

  function renderFlows() {
    const steps = $('#steps');
    const stories = $('#stories');
    steps.replaceChildren();
    stories.replaceChildren();
    copy.features.forEach(([title, headline, p1, p2], i) => {
      const tab = el('button');
      tab.type = 'button';
      tab.id = 'step-' + i;
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-controls', 'story-' + i);
      tab.append(el('span', '0' + (i + 1), 'num'), el('span', title));
      if (i === 1) tab.append(el('span', copy.star, 'badge'));
      tab.addEventListener('click', () => selectStep(i));
      steps.append(tab);
      const story = el('article', undefined, 'story');
      story.id = 'story-' + i;
      story.setAttribute('role', 'tabpanel');
      story.setAttribute('aria-labelledby', tab.id);
      const drawing = el('img', undefined, 'chapter-art');
      drawing.src = './media/chapter-' + drawings[i] + '.png';
      drawing.alt = '';
      drawing.width = 329;
      drawing.height = 273;
      drawing.loading = 'lazy';
      const body = el('div', undefined, 'story-text');
      body.append(el('h3', headline), paragraph(p1), paragraph(p2));
      const jump = el('button', copy.jump + ' ↗', 'jump');
      jump.type = 'button';
      jump.dataset.start = stamps[i];
      jump.addEventListener('click', () => cue(stamps[i], true));
      story.append(drawing, body);
      if (i === 2) {
        const zoom = el('button', undefined, 'zoom');
        zoom.type = 'button';
        zoom.setAttribute('aria-haspopup', 'dialog');
        const shot = el('img');
        shot.loading = 'lazy';
        shot.src = copy.media.poster;
        shot.alt = copy.shotAlt;
        shot.width = 2352;
        shot.height = 1224;
        zoom.append(shot, el('span', copy.zoom + ' ⤢'));
        zoom.addEventListener('click', () => {
          previousFocus = zoom;
          $('#large-shot').src = copy.media.poster;
          $('#large-shot').alt = copy.shotAlt;
          lightbox.showModal();
          $('#close').focus();
        });
        story.append(zoom);
      }
      story.append(jump);
      stories.append(story);
    });
    selectStep(activeStep);
  }

  $('#steps').addEventListener('keydown', event => {
    const n = stamps.length;
    const keys = {
      ArrowUp: (activeStep + n - 1) % n, ArrowLeft: (activeStep + n - 1) % n,
      ArrowDown: (activeStep + 1) % n, ArrowRight: (activeStep + 1) % n, Home: 0, End: n - 1
    };
    if (!Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    selectStep(keys[event.key], true);
  });
  $('#close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', event => {
    if (event.target === lightbox) lightbox.close();
  });
  lightbox.addEventListener('close', () => {
    previousFocus?.focus({ preventScroll: true });
  });

  function renderSections() {
    $('#agent-art').src = copy.media.agents;
    $('#agent-art').alt = copy.agentsAlt;
    const families = ['Codex · Claude Code · Antigravity', 'DeepSeek · Qwen Code · Kimi Code', 'ACP · PTY'];
    $('#agent-groups').replaceChildren(...copy.tools.map((group, i) => {
      const row = el('div');
      row.append(el('dt', group), el('dd', families[i]));
      return row;
    }));
    const open = $$('#questions details').map(item => item.open);
    $('#questions').replaceChildren(...copy.questions.map(([title, ...answers], i) => {
      const item = el('details');
      item.open = open[i] ?? true;
      const question = el('summary');
      question.append(el('span', '0' + (i + 1), 'num'), el('span', title));
      item.append(question, ...answers.map(paragraph));
      return item;
    }));
    $('#plan').replaceChildren(...copy.plan.map(([week, title, detail]) => {
      const item = el('li');
      item.append(el('span', week, 'num'), el('h3', title), el('p', detail));
      return item;
    }));
  }

  function render(lang) {
    locale = lang;
    copy = BANDY_I18N[lang];
    document.documentElement.lang = lang;
    document.title = copy.pageTitle;
    $('meta[name=description]').content = copy.sub + ' ' + copy.promise;
    $('#guide').href = locale === 'zh-CN' ? repo : repo + '/blob/main/' + copy.media.readme;
    $$('[data-lang]').forEach(btn => btn.setAttribute('aria-pressed', String(btn.dataset.lang === lang)));
    $$('[data-i18n]').forEach(node => { node.textContent = copy[node.dataset.i18n]; });
    $$('[data-label]').forEach(node => node.setAttribute('aria-label', copy[node.dataset.label]));
    $$('#headline span').forEach((part, i) => { part.textContent = copy.headline[i]; });
    renderRelease();
    renderFilm();
    renderFlows();
    renderSections();
  }

  $$('[data-lang]').forEach(button => button.addEventListener('click', () => selectLanguage(button.dataset.lang)));
  render(preferredLanguage());
  document.documentElement.classList.add('ready');
  revealChecksums();
  // Anchor targets below the video become visible once their localized content is mounted.
  if (['#agents', '#faq', '#workflows', '#roadmap', '#demo'].includes(location.hash)) {
    requestAnimationFrame(() => $(location.hash).scrollIntoView({ block: 'start', behavior: 'instant' }));
  }
})();
