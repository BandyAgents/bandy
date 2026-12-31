const video = document.querySelector('video')
const chapters = document.querySelector('.chapters')
const buttons = [...chapters.querySelectorAll('button')]
const play = () => video.play().catch(() => {
  // Native controls are available if the browser blocks playback.
})

const languages = document.querySelector('#lang-select')
const currentTrack = video.querySelector('track[default]')
if (languages && typeof BandyLanguages !== 'undefined') {
  const pages = { 'zh-CN': 'index', 'zh-TW': 'zh-TW', 'pt-BR': 'pt-BR' }
  BandyLanguages.setup(languages, document.documentElement.lang, lang => {
    const page = pages[lang] || lang.split('-')[0]
    const offset = video.currentTime > 0 ? '#t=' + video.currentTime.toFixed(2) : ''
    location.assign('./' + page + '.html' + offset)
  })
  languages.closest('.language-picker').hidden = false
}
for (const track of video.querySelectorAll('track:not([default])')) {
  track.track.mode = 'disabled'
}
if (currentTrack && currentTrack.track) currentTrack.track.mode = 'showing'

function highlightChapter() {
  const position = video.currentTime
  buttons.forEach((button, index) => {
    const end = buttons[index + 1]?.dataset.start ?? 97.2
    if (position >= Number(button.dataset.start) && position < Number(end)) {
      button.setAttribute('aria-current', 'step')
    } else {
      button.removeAttribute('aria-current')
    }
  })
}

buttons.forEach(button => {
  button.addEventListener('click', () => {
    video.currentTime = Number(button.dataset.start)
    play()
  })
})
video.addEventListener('timeupdate', highlightChapter)
video.addEventListener('seeked', highlightChapter)
chapters.hidden = false

// A language change opens the translated player at the same point in the tour.
const position = /^#t=([0-9]+(?:[.][0-9]+)?)$/.exec(location.hash)
if (position) {
  const resume = () => {
    const target = Number(position[1])
    if (Number.isFinite(target) && target < video.duration) video.currentTime = target
  }
  if (video.readyState >= 1) resume()
  else video.addEventListener('loadedmetadata', resume, { once: true })
}

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) play()
