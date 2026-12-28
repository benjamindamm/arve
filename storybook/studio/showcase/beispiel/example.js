const precise = new URLSearchParams(location.search).get('wording') === 'precise'
const label = document.querySelector('#label')
const message = document.querySelector('#body')
const cancel = document.querySelector('#cancel')
const remove = document.querySelector('#delete')
function show() {
  label.textContent = precise ? '«Entwurf.pdf» löschen?' : 'Datei löschen?'
  message.textContent = precise
    ? 'Die Datei wird für alle im Team gelöscht. Das lässt sich nicht rückgängig machen.'
    : 'Möchtest du die Datei «Entwurf.pdf» wirklich löschen?'
  cancel.textContent = 'Abbrechen'
  remove.textContent = precise ? 'Datei löschen' : 'Löschen'
  remove.hidden = false
}
function result(confirmed) {
  label.textContent = confirmed ? 'Löschen bestätigt' : 'Abgebrochen'
  message.textContent = 'Beispiel beendet. Die Datei bleibt erhalten.'
  cancel.textContent = 'Erneut ausprobieren'
  remove.hidden = true
  cancel.focus()
}
show()
message.setAttribute('role', 'status')
cancel.addEventListener('click', () => (remove.hidden ? show() : result(false)))
remove.addEventListener('click', () => result(true))
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !remove.hidden) result(false)
})
