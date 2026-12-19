const video = document.querySelector('video')
const chapters = document.querySelector('.chapters')
const buttons = [...chapters.querySelectorAll('button')]
const play = () => video.play().catch(() => {
  // Native controls are available if the browser blocks playback.
})

const currentTrack = video.querySelector('track[default]')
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

if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) play()
