import { modeHelp } from './mode-help.js'
import { cmToEdge, timingPhase, timingResult } from './timing.js'
import { storage, sessionOnly } from './storage.js'
import { replayShot, cameras } from './replay-camera.js'
import { jumpReplay } from './jump-replay.js'
import { hopPad } from './hop-pad.js'
import { jumpScore, formatPoints } from './jump-score.js'
import { showJump, updateTally, showFall, boardLine } from './results.js'
import { highlights } from './cuts.js'
import { playFilm } from './film.js'
import { createArchivedDescent } from './archived-descent.js'
import { createDescent, TOUR_VERSION, LIMIT, remaining } from './wild.js'
import { dailySeed, mountainName, validSeed, createMountain, startFree, stepFree } from './freeride.js'
import { winterMenus } from './menu-snow.js'
import { finishZoom, skateTime, slideAt, runoutTime } from './finish.js'
import { graphics } from './graphics.js'
import { setupRideMusic } from './music.js'
import { makeScene } from './scene.js'
import { createJump, stepJump, EDGE, HILL, jumpWind, jumpField } from './jump.js'
import { models } from './models.js'
import { collision } from './fall.js'
import {
  createRun as race,
  step as ski,
  DT,
  clamp,
  controls,
  LENGTH as raceLength,
  METRE,
  SECOND,
  KPH,
} from './physics.js'
import { modePicker } from './mode-picker.js'
import * as sound from './audio.js'
const menuSnow = winterMenus()
const touch = matchMedia('(pointer: coarse)')
const pad = hopPad()
const $ = (id) => document.getElementById(id)
const all = (q) => [...document.querySelectorAll(q)]
const params = new URLSearchParams(location.search)
// Korean static edition: modes come from query parameters only; the original
// server routes (/hopp, /fri, /tur, /duell) do not exist on a static host.
const home = true
const jump = params.has('hopp')
const free = !jump && params.has('fri')
const endless = free && !(params.has('review') && params.has('legacy'))
const rawSeed = Number(params.get('fri'))
const seed = validSeed(rawSeed) ? rawSeed : dailySeed()
const archive = endless && params.has('review') && params.has('archive')
const version = !endless ? 1 : archive ? Number(params.get('archive')) : TOUR_VERSION
const mountain = endless
  ? version === 1
    ? createArchivedDescent(seed)
    : createDescent(seed, version)
  : free
    ? createMountain(seed)
    : undefined
const LENGTH = mountain?.LENGTH ?? raceLength
const sport = endless ? 'tur' : free ? 'fri' : jump ? 'jump' : 'race'
const legacyDuel = jump && /^\/hopp\/\d+$/.test(location.pathname)
const createRun = free ? (x) => startFree(x, mountain) : jump ? createJump : race,
  step = free ? (r, d) => stepFree(r, d, mountain) : jump ? stepJump : ski
const bestKey = endless
  ? 'frikjoring-v' + version + '-' + seed
  : free
    ? 'fjell-v1-' + seed
    : jump
      ? 'mini-best-points-v1'
      : 'granskaret-v2-best'
let trigger = false,
  quiet = 0,
  lastHit = 0
let scene
all('#sports a')[free ? 2 : +jump].setAttribute('aria-current', 'page')
if (free || jump) $('modeHelp').innerHTML = modeHelp(jump, free && !endless)
if (free) {
  document.body.classList.add('freeride')
  setupRideMusic($('rideMusic'), $('rideVolume'), $('ridePercent'))
  document.querySelector('.meta').innerHTML = '<b>' + mountain.name + '</b> <i></i> 67,2 m'
  $('route').hidden = false
  $('rid').textContent = (seed === dailySeed() ? '오늘의 산' : '산') + ' · ' + seed
  $('reroll').href = '?fri=' + (100000 + ((seed - 100000 + 1 + Math.floor(Math.random() * 899999)) % 900000))
  $('best').textContent = '– p'
  document.querySelector('.record use').setAttribute('href', '#trophy')
  document.querySelector('.record .cap').textContent = '로컬 기록'
}
if (endless) {
  document.querySelector('.meta').innerHTML = '<b>' + mountain.name + '</b> <i></i> 10 min'
}
$('hopKey').hidden = jump
$('pop').hidden = jump
if (jump) {
  document.querySelector('.meta').innerHTML = '<b>Hagehoppet</b> <i></i> 3 m'
  $('slider').step = 1
  $('minus').ariaLabel = '낮은 출발대'
  $('plus').ariaLabel = '높은 출발대'
  $('turnL').textContent = '↓ 올리기'
  $('turnR').textContent = '↑ 내리기'
  $('turnL').ariaLabel = '스키 끝 올리기'
  $('turnR').ariaLabel = '스키 끝 내리기'
  $('wind').hidden = false
  showWind(EDGE)
  $('best').textContent = '– p'
  $('share').lastChild.textContent = '점프 공유'
  $('resultTitle').style.textTransform = 'none'
  $('card').alt = '점프 점수 공유 카드'
  document.querySelector('.stats').innerHTML =
    '<div>최고 속도<b id="top"></b></div><div>도약<b id="jump"></b></div><div>거리<b id="distance"></b></div>'
}
if (!jump && (!free || endless)) {
  const help = document.createElement('li')
  help.innerHTML =
    '<b>눈사태.</b> 가파른 파우더에서 강한 카빙은 스키 아래 눈을 무너뜨릴 수 있습니다. 방향키에서 손을 떼고 자세를 바로 세우거나, 균형을 잃기 전에 스페이스 바로 눈에서 튀어 나오세요.'
  document.querySelector('#info ol').append(help)
}
try {
  scene = makeScene($('view'), jump, mountain)
  graphics(scene)
} catch (e) {
  $('loading').textContent = '게임에는 WebGL 2가 필요합니다. 브라우저에서 하드웨어 가속을 켜보세요.'
  throw e
}
const metres = (cm) => (cm / 100).toFixed(2).replace('.', ',') + ' m'
const clock = (ms, discipline = sport) =>
  discipline === 'tur' || discipline === 'fri'
    ? ms.toLocaleString('ko-KR') + ' p'
    : discipline === 'jump'
      ? formatPoints(ms) + ' p'
      : Math.floor(ms / 60000) +
        ':' +
        String(Math.floor(ms / 1000) % 60).padStart(2, '0') +
        ',' +
        String(ms % 1000).padStart(3, '0')
let resized = true,
  orbitTime = 0,
  lastOrbit = -Infinity
addEventListener('resize', () => {
  resized = true
})
let mode = 'ready',
  start = 0,
  r = createRun(),
  acc = 0,
  last = 0,
  elapsed = 0,
  post = 0,
  paused = false,
  hold = false,
  dir = 0,
  frames = [],
  inputs = [],
  replay = false,
  personal = false,
  authorization,
  runName,
  attempt = 0
let best = Number(storage.getItem(bestKey)) || 0
const bestUI = () => {
  if (best) $('best').textContent = clock(best)
}
bestUI()
function setSound() {
  for (const button of [$('audio'), $('modeSound')]) {
    button.querySelector('use').setAttribute('href', sound.enabled ? '#speaker' : '#silent')
    button.ariaLabel = sound.enabled ? '소리 끄기' : '소리 켜기'
  }
}
setSound()
// One activation on entry. A same-tab mode link replaces the document,
// so carry a single-use destination across the navigation.
const welcome = $('welcome')
const picker = $('modePicker')
const quietMotion = matchMedia('(prefers-reduced-motion: reduce)')
// With storage disabled, a one-use fragment stays in the browser and is
// removed immediately, so a reload or copied link still opens normally.
const silentHandoff = location.hash === '#fortsett-stille'
const handoff = location.hash === '#fortsett' || silentHandoff
if (handoff) {
  if (silentHandoff && sound.enabled) {
    sound.toggle(false)
    setSound()
  }
  history.replaceState(history.state, '', location.pathname + location.search)
}
let continued = handoff
try {
  continued ||= sessionStorage.getItem('next-mode') === location.href
  sessionStorage.removeItem('next-mode')
} catch {}
for (const link of all('#sports a')) {
  link.addEventListener('click', (event) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    try {
      if (!silentHandoff && !sessionOnly('sound')) {
        sessionStorage.setItem('next-mode', link.href)
        return
      }
    } catch {}
    event.preventDefault()
    const target = new URL(link.href)
    target.hash = sound.enabled ? 'fortsett' : 'fortsett-stille'
    location.assign(target)
  })
}
const reviewing = params.has('review')
let pullback = 0
welcome.hidden = reviewing || continued
function startAudio(event) {
  if (welcome.hidden && mode === 'ready' && !document.hidden && !reviewing) sound.unlock(!!event?.isTrusted)
}
function showStart() {
  pullback = quietMotion.matches ? 0 : 0.62
  resized = true
}
function showWelcome() {
  sound.pauseMusic(true)
  sound.ambience()
  welcome.hidden = false
  welcome.focus({ preventScroll: true })
  resized = true
}
const chooseMode = modePicker(picker, all('#sports > a'), quietMotion, showStart, showWelcome)
function enterGame(event) {
  if (welcome.hidden) return
  sound.pauseMusic(false)
  sound.unlock()
  welcome.hidden = true
  if (home && !jump && !free) chooseMode(event)
  else showStart()
}
welcome.onclick = enterGame
if (continued && !reviewing) sound.unlock()
for (const event of ['pointerdown', 'pointerup', 'keydown']) {
  addEventListener(event, startAudio, { capture: true, once: true })
}
$('modeSound').onclick = $('audio').onclick = () => {
  sound.toggle()
  setSound()
}
let selectedModel
function select(type, persist = true) {
  selectedModel = type
  const [name, , original] = models[type]
  const key = 'suit-' + type
  scene.setType(type)
  if (persist) storage.setItem('jumperType', type)
  $('modelIcon').src = 'models/' + type + '.png'
  $('choose').querySelector('span').textContent = name
  $('colors').replaceChildren()
  function dress(color) {
    scene.setColor(color)
    all('#colors button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tint === color))
  }
  for (const [label, color] of [
    ['기본 색상', original],
    ['파랑', '#1351de'],
    ['초록', '#099675'],
    ['검정', '#14243a'],
  ]) {
    const b = document.createElement('button')
    b.ariaLabel = label === '기본 색상' && type === 'modern' ? '빨강' : label
    b.dataset.tint = color
    b.style.setProperty('--suit', color)
    b.innerHTML = '<b></b>'
    b.onclick = () => {
      dress(color)
      storage.setItem(key, color)
    }
    $('colors').append(b)
  }
  dress(storage.getItem(key) || original)
  all('#models button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.id === type))
}
for (const [id, [name, desc]] of Object.entries(models)) {
  const b = document.createElement('button')
  b.dataset.id = id
  b.innerHTML = '<img src="/models/' + id + '.png" alt="">' + name + '<small>' + desc + '</small>'
  b.onclick = () => {
    select(id)
    $('collection').close()
  }
  $('models').append(b)
}
$('choose').onclick = () => {
  clear()
  $('collection').showModal()
}
const stored = storage.getItem('jumperType')
select(Object.hasOwn(models, stored) ? stored : 'modern')
function place(v) {
  if (mode !== 'ready') return
  start = Math.round(clamp(v, -9, 9) * 100) / 100
  if (jump) start = Math.round(start)
  $('slider').value = start
  $('slider').ariaValueText =
    start === 0
      ? '가운데'
      : Math.round(Math.abs(start) * METRE * 100) + ' cm til ' + (start < 0 ? '왼쪽' : '오른쪽')
  if (!jump)
    document.querySelector('.aim label').textContent =
      start === 0 ? '출발 위치 선택' : $('slider').ariaValueText
  if (jump) {
    document.querySelector('.aim label').textContent = $('slider').ariaValueText =
      '출발대 ' + (10 + start) + ' / 19'
  }
  r = createRun(start)
}
place(0)
$('slider').oninput = (e) => place(+e.target.value)
$('music').onclick = () => {
  sound.toggleMusic()
  updateOptions()
}
$('chase').hidden = jump
function updateOptions() {
  $('music').querySelector('span').textContent = '음악 · ' + (sound.music ? 'På' : 'Av')
  $('music').setAttribute('aria-pressed', String(sound.music))
  $('rideVolume').disabled = !sound.music
  $('chase').querySelector('span').textContent = '카메라 · ' + (scene.settings.near ? '근접' : '전경')
  $('voices').querySelector('span').textContent = '넘어질 때 소리 · ' + (sound.voices ? 'På' : 'Av')
  $('voices').setAttribute('aria-pressed', String(sound.voices))
  $('motion').querySelector('span').textContent = '모션 블러 · ' + (scene.settings.blur ? 'På' : 'Av')
  $('motion').setAttribute('aria-pressed', String(scene.settings.blur))
}
$('voices').onclick = () => {
  sound.toggleVoices()
  updateOptions()
}
$('chase').onclick = () => {
  scene.settings.near = !scene.settings.near
  storage.setItem('camera', scene.settings.near ? 'near' : 'wide')
  updateOptions()
}
$('motion').onclick = () => {
  scene.settings.blur = !scene.settings.blur
  storage.setItem('shutter', scene.settings.blur ? 'yes' : 'no')
  updateOptions()
}
updateOptions()
if (touch.matches) {
  const steps = document.querySelectorAll('#info li')
  steps[0].innerHTML = jump
    ? '<b>출발대 선택.</b> 눈 위를 드래그하거나 화살표 키를 사용하세요. 높은 출발대일수록 속도가 빨라집니다. 점퍼 출발을 누르세요.'
    : '<b>라인 선택.</b> 눈 위를 좌우로 드래그하거나 화살표 키를 사용하세요. 점퍼 출발을 누르세요.'
  if (jump) {
    steps[1].innerHTML =
      '<b>도약.</b> 도약 버튼이나 슬로프에서 가장자리 직전에 한 번 누르세요. 이후 얼마나 잘 눌렀는지 확인할 수 있습니다.'
    steps[2].innerHTML =
      '<b>균형 비행.</b> 왼쪽을 길게 눌러 스키 끝을 올리고 오른쪽으로 내리세요. 15°를 겨냥하세요.'
  } else {
    const steerHelp =
      '<b>엄지로 조종.</b> 화면 왼쪽이나 오른쪽을 길게 누르세요. 가운데를 넘어 드래그하면 방향이 바뀝니다. 손을 떼면 바로 섭니다.'
    const popHelp =
      '<b>점프.</b> 눌러서 점프하세요. 길게 누르면 공중에서 스키 끝이 올라갑니다. 위로 드래그하면 내려갑니다. 각도가 맞으면 손을 떼세요.'
    if (free) steps[0].insertAdjacentHTML('afterend', '<li>' + steerHelp + '</li><li>' + popHelp + '</li>')
    else {
      steps[1].innerHTML = steerHelp
      steps[2].innerHTML = popHelp
      steps[3].remove()
    }
    if (!free || endless)
      steps[steps.length - 1].innerHTML =
        '<b>눈사태.</b> 턴을 풀어 자세를 바로 세우거나 점프를 눌러 눈에서 빠져나오세요.'
  }
  if (!free)
    document.querySelector('#info ol+p').textContent =
      '더 많은 옵션은 일시정지를 누르세요. 원형 화살표는 시작 지점으로 돌아갑니다.'
}
if (jump) {
  document
    .querySelector('#info ol')
    .insertAdjacentHTML(
      'beforeend',
      '<li><b>바람.</b> 화살표가 바람 방향을 보여줍니다. 위는 순풍, 아래는 역풍입니다. 역풍은 양력을, 순풍은 추가 점수를 줍니다. 바람은 모두에게 동일합니다.</li><li><b>스타일.</b> 다섯 명의 심판이 도약, 15° 부근의 활공, 부드러운 착지를 평가합니다. 최고점과 최저점은 제외되고, 나머지 세 점수로 최대 60점을 받습니다.</li>',
    )
}
document
  .querySelector('#info ol')
  .insertAdjacentHTML(
    'beforeend',
    '<li><b>최고의 넘어짐.</b> 충격, 구른 거리, 회전으로 점수를 받습니다. 충돌 후 공중에서의 높이와 거리는 보너스입니다. 머리부터 착지하면 넘어짐 점수의 1.5배를 받습니다.</li>',
  )
function showWind(s) {
  const { along, cross } = jumpWind(s)
  const direction = Math.abs(along) < 0.1 ? '측풍' : along < 0 ? '역풍' : '순풍'
  const label = direction + ' · ' + Math.hypot(along, cross).toFixed(1).replace('.', ',') + ' m/s'
  const el = $('wind')
  if (el.querySelector('span').textContent !== label) el.querySelector('span').textContent = label
  el.querySelector('svg').style.transform = 'rotate(' + Math.atan2(cross, along).toFixed(2) + 'rad)'
}
function change(next) {
  sound.setLobby(next === 'ready' || next === 'result')
  pullback = 0
  $('wind').hidden = !jump || !['ready', 'run'].includes(next)
  if (jump && next === 'ready') showWind(EDGE)
  $('steer').classList.remove('learnt')
  mode = next
  if (next !== 'coast') {
    $('hud').style.removeProperty('--zoom')
    $('hud').classList.remove('timed')
  }
  document.body.dataset.mode = mode
  $('hud').hidden = mode === 'ready' || mode === 'result'
  $('fallCombo').hidden = true
  $('liveBonus').hidden = true
  $('liveSpin').dataset.turn = ''
  $('steer').hidden = replay || mode !== 'run' || (jump && !r.took)
  $('takeoff').hidden = !jump || mode !== 'run' || replay || r.took
  $('replayCamera').hidden = !replay || mode !== 'run'
  $('exitReplay').textContent = '리플레이 종료'
  $('exitReplay').hidden = !replay || mode === 'result'
  $('lapLabel').textContent = replay ? '리플레이' : jump ? '가장자리까지' : free ? '점수' : '시간'
}
let cuts = [],
  cancelFilm,
  movieFile
const cameraButton = $('replayCamera')
const cameraNames = Object.keys(cameras)
let cameraChoice = 'auto'
function setReplayCamera(choice) {
  cameraChoice = choice
  const label = cameras[choice]
  cameraButton.querySelector('span').textContent = label
  cameraButton.ariaLabel = '리플레이 카메라 전환, 현재: ' + label
  cameraButton.title = '카메라 전환 (C)'
}
cameraButton.onclick = () =>
  setReplayCamera(cameraNames[(cameraNames.indexOf(cameraChoice) + 1) % cameraNames.length])
function currentShot() {
  if (!replay || mode !== 'run') return ''
  return replayShot(cameraChoice, r, frames, cuts, quietMotion.matches)
}
function clearMovie() {
  movieFile = null
  if ($('saveMovie').href) URL.revokeObjectURL($('saveMovie').href)
  $('saveMovie').removeAttribute('href')
  $('movieLinks').hidden = $('movieNote').hidden = true
  $('movie').disabled = false
}
function exitMovie() {
  cancelFilm?.()
  cancelFilm = null
  $('cinema').close()
  sound.setLobby(true)
  resized = true
  last = performance.now()
}
$('skipMovie').onclick = exitMovie
$('cinema').oncancel = (e) => {
  e.preventDefault()
  exitMovie()
}
document.addEventListener('visibilitychange', () => {
  if (document.hidden && cancelFilm) exitMovie()
})
$('movie').onclick = () => {
  if (!cuts.length || cancelFilm) return
  clearMovie()
  sound.setLobby(false)
  $('cinema').showModal()
  cancelFilm = playFilm({
    scene,
    frames,
    cuts,
    mountain,
    canvas: $('screen'),
    caption: jump ? '하게호페트' : free ? mountain.name : '그란스카레트',
    score: $('resultTitle').textContent,
    done(blob) {
      cancelFilm = null
      exitMovie()
      if (!blob) {
        $('movieNote').hidden = false
        $('movieNote').textContent = '여기서 영상을 볼 수 있지만 이 브라우저는 저장을 지원하지 않습니다.'
        return
      }
      const filename =
        'Lommehopp-' +
        (free ? seed : jump ? '하게호페트' : '그란스카레트') +
        (blob.type.includes('mp4') ? '.mp4' : '.webm')
      movieFile = new File([blob], filename, { type: blob.type })
      $('saveMovie').href = URL.createObjectURL(blob)
      $('saveMovie').download = filename
      $('movieLinks').hidden = false
      $('sendMovie').hidden = !navigator.canShare?.({ files: [movieFile] })
      $('saveMovie').focus()
    },
  })
}
$('sendMovie').onclick = async () => {
  try {
    await navigator.share({ files: [movieFile], title: 'Lommehopp' })
  } catch (e) {
    if (e.name !== 'AbortError') $('saveMovie').focus()
  }
}
function reset() {
  endReplay = null
  delete $('view').dataset.shot
  runningOut = false
  clearMovie()
  cuts = []
  sound.hush()
  attempt++
  all('dialog[open]').forEach((d) => d.close())
  paused = replay = false
  acc = post = 0
  inputs = []
  frames = []
  clear()
  document.activeElement?.blur()
  change('ready')
  place(start)
  sound.ambience()
}
// Korean static edition: no score server, so a run starts directly.
function requestStart() {
  if (mode !== 'ready' || $('drop').disabled) return
  drop()
}
function drop(again = false) {
  runningOut = false
  endReplay = null
  delete $('view').dataset.shot
  podium = 0
  completeAt = 0
  sound.hush()
  document.activeElement?.blur()
  sound.setLobby(false, !again)
  sound.unlock()
  sound.leaveGate()
  clear()
  $('results').close()
  replay = again
  if (replay) setReplayCamera('auto')
  if (!replay) {
    attempt++
    frames = []
    inputs = []
    personal = false
    $('crashScore').hidden = true
    fallDetails = null
  }
  r = createRun(start)
  trigger = false
  quiet = lastHit = 0
  post = dir = 0
  acc = -0.21
  paused = false
  if (jump) {
    $('push').disabled = false
    $('pushLabel').textContent = '도약 · 한 번 누르기'
  }
  change('run')
  if (free) sound.tone(425)
  else if (!replay) sound.raceStart(jump)
}
$('drop').onclick = requestStart
$('again').onclick = reset
$('retry').onclick = reset
$('replay').onclick = () => drop(true)
$('fallReplay').onclick = () => {
  drop(true)
  r = frames[Math.max(0, frames.length - 162)]
  acc = 0
}
function pop() {
  if (!jump && mode === 'run' && !paused && !replay && !r.air) trigger = true
}
// One thumb owns the pad through takeoff. The other can still steer.
const hopButton = $('pop')
if (touch.matches)
  hopButton.setAttribute('aria-description', '길게 눌러 스키 끝을 올리세요. 위로 드래그하면 내려갑니다.')
hopButton.onpointerdown = (e) => {
  if (!touch.matches) return pop()
  if (jump || mode !== 'run' || paused || replay) return
  if (pad.down(e.pointerId, e.clientY, r)) hopButton.setPointerCapture(e.pointerId)
}
hopButton.onpointermove = (e) => pad.move(e.pointerId, e.clientY)
hopButton.onlostpointercapture = release
hopButton.onclick = (e) => {
  if (e.detail) return
  if (touch.matches && r.air && mode === 'run' && !replay && !paused) {
    pad.down('activate', 0, r)
    pad.release('activate', false)
  } else pop()
}
function takeoff() {
  if (jump && !replay && mode === 'run' && !r.took && r.trigger === null) trigger = true
}
$('push').onpointerdown = takeoff
$('push').onclick = takeoff
$('exitReplay').onclick = () => {
  sound.hush()
  if (frames.at(-1)?.status === 'finished' && !endless) post = jump ? 1.46 : 3.8
  else if (frames.at(-1)?.status === 'crash') post = Math.max(post, 0.95)
  finish()
}
all('.back').forEach((b) => (b.onclick = reset))
const isBetter = (score, previous) => !previous || (free || jump ? score > previous : score < previous)
function finish() {
  const result = frames.at(-1)
  if (!result) return
  r = result
  const won = endless ? r.points > 0 : r.status === 'finished'
  sound.ambience()
  clear()
  const points = jump ? jumpScore(r) : null
  const score = free ? r.points : jump ? points?.total : r.ms
  const violent = !!collision(r, mountain)?.dynamic
  $('fallReplay').hidden = !violent
  $('results').classList.toggle('with-fall', violent)
  if (!replay && won && isBetter(score, best)) {
    best = score
    personal = true
    storage.setItem(bestKey, best)
    bestUI()
  }
  $('resultLabel').textContent = won
    ? personal
      ? '새 로컬 기록'
      : jump
        ? '선 채 착지'
        : '결승'
    : jump
      ? '낙하 · 점프 무효'
      : free
        ? '넘어짐 · ' + clock(r.points) + ' 넘어지기 전'
        : '넘어짐, ' + clock(r.ms)
  $('resultTitle').textContent = won ? clock(score) : r.reason
  if (endless) {
    const label = r.status === 'crash' ? r.reason : r.manual ? '주행 종료' : '시간 종료'
    $('resultLabel').textContent = (personal ? '새 로컬 기록 · ' : '') + label
    $('resultTitle').textContent = clock(score)
  }
  $('distance').textContent = metres(Math.round(Math.min(LENGTH, r.s) * METRE * 100))
  $('top').textContent = Math.round(r.top * KPH) + ' km/t'
  $('jump').textContent = metres(Math.round(r.longest * METRE * 100))
  if (jump) {
    $('distance').textContent = metres(r.cm)
    showJump(points, quietMotion.matches)
    const gap = r.trigger === null ? null : Math.round(cmToEdge(r.trigger))
    const angle = Math.round(((0.14 - 0.32 * r.angle) * 180) / Math.PI)
    const cue =
      gap === null
        ? '가장자리 10cm 전에 도약해 보세요.'
        : timingPhase(cmToEdge(r.trigger)) === 'early'
          ? '조금 늦게, 가장자리 10cm 전쯤에 도약하세요.'
          : timingPhase(cmToEdge(r.trigger)) === 'late'
            ? '조금 일찍, 가장자리 10cm 전쯤에 도약하세요.'
            : angle < 14
              ? '활공 중 더 일찍 스키 끝을 15°로 올리세요.'
              : angle > 16
                ? '활공 각도를 조금 낮춰 보세요.'
                : !won
                  ? '더 부드러운 착지를 위해 출발대를 한 단계 낮춰 보세요.'
                  : r.gate < 19
                    ? '같은 타이밍으로 출발대를 한 단계 높여 보세요.'
                    : '좋은 균형입니다. 15°를 더 일찍 잡아 보세요.'
    $('technique').hidden = false
    $('technique').textContent =
      '출발대 ' +
      r.gate +
      ' · ' +
      (gap === null ? '도약 없음' : '도약 ' + gap + 'cm, 가장자리 전') +
      ' · ' +
      angle +
      '° 착지. ' +
      cue
    $('jump').textContent = r.trigger === null ? '없음' : Math.round(r.quality * 100) + ' %'
  }
  if (violent) {
    $('crashScore').hidden = false
    if (!endless) $('resultLabel').textContent = r.reason
    if (!fallDetails && scene.fall?.settled) fallDetails = scene.fall.score()
    showFall(fallDetails, endless)
  }
  $('duelResult').hidden = !won || !targetMs
  if (won && targetMs) {
    if (free || (jump && !legacyDuel))
      $('duelResult').textContent =
        score === targetMs
          ? '무승부!'
          : score > targetMs
            ? '이겼습니다: ' + clock(score - targetMs) + '!'
            : '부족했습니다: ' + clock(targetMs - score) + '.'
    else if (jump) {
      $('duelResult').textContent =
        r.cm === targetMs
          ? '동점!'
          : r.cm > targetMs
            ? '더 멀리 날았습니다: ' + metres(r.cm - targetMs) + ' 더!'
            : '부족했습니다: ' + metres(targetMs - r.cm) + '.'
    } else {
      const seconds = (Math.abs(targetMs - r.ms) / 1000).toFixed(3).replace('.', ',')
      $('duelResult').textContent =
        r.ms === targetMs
          ? '동점!'
          : r.ms < targetMs
            ? '기록 경신: ' + seconds + '초!'
            : '늦었습니다: ' + seconds + '초 뒤.'
    }
  }
  if (!replay) cuts = highlights(frames, mountain)
  orbitTime = 0
  completeAt = 0
  if (!replay && (!points || quietMotion.matches)) completeScore()
  runningOut = jump && won
  change('result')
  resized = true
  $('results').classList.toggle('record-run', personal && !replay)
  $('results').classList.toggle('has-points', !!points)
  if (!replay) $('results').setAttribute('data-burst', '')
  $('results').showModal()
  $('results').scrollTop = 0
  $('again').focus({ preventScroll: true })
}
let pauseOrbit = 0
$('graphics').addEventListener('graphicschange', () => {
  resized = true
})
function pause() {
  if (!['run', 'coast'].includes(mode) || paused) return
  paused = true
  pauseOrbit = 0
  resized = true
  sound.pauseMusic(true)
  sound.hush()
  clear()
  sound.ambience()
  $('bank').hidden = !endless || replay || mode !== 'run' || !r.tick
  $('pauseMenu').showModal()
}
$('bank').onclick = () => {
  if (!endless || replay || mode !== 'run' || !r.tick) return
  r.status = 'finished'
  r.manual = true
  frames[r.tick - 1] = { ...frames.at(-1), status: 'finished', manual: true }
  $('graphics').close()
  $('pauseMenu').close()
  finish()
}
$('stop').onclick = pause
$('pauseMenu').onclose = () => {
  $('bank').hidden = true
  sound.pauseMusic(false)
  paused = false
  last = performance.now()
}
$('guide').onclick = () => {
  $('info').showModal()
  clear()
}
all('.dismiss, .x:not(.back)').forEach((b) => (b.onclick = () => b.closest('dialog').close()))
$('results').oncancel = (e) => {
  e.preventDefault()
  reset()
}
let fallDetails = null

const pressed = new Map()
// Preserve a short tap even if it starts and ends between animation frames.
const taps = new Map()
let drag = null
function steer() {
  const vals = [...pressed.values(), ...taps.values()]
  return Number(vals.includes(1)) - Number(vals.includes(-1))
}
function pitchInput() {
  const thumb = pad.pitch(r)
  if (thumb) return thumb
  const vals = [...pressed.values(), ...taps.values()]
  return Number(vals.includes(4)) - Number(vals.includes(-4))
}
function clear() {
  pad.clear()
  pressed.clear()
  drag = null
  taps.clear()
}
function press(key, d) {
  if (mode === 'ready') place(start + d * (jump ? 1 : 0.4))
  if (mode === 'run' && typeof key === 'number' && !replay) taps.set(key, d)
  pressed.set(key, d)
}
addEventListener('keydown', (e) => {
  if (e.isComposing || e.defaultPrevented || e.altKey || e.metaKey || e.ctrlKey) return
  const code = e.code
  if (!welcome.hidden) {
    if (code === 'Space' || code === 'Enter' || code === 'NumpadEnter') {
      e.preventDefault()
      if (!e.repeat) enterGame()
    }
    return
  }
  const dialog = document.activeElement?.closest('dialog[open]') || document.querySelector('dialog[open]')
  const editing =
    e.target instanceof HTMLElement &&
    (e.target.matches('input:not([type=range]), textarea, select') || e.target.isContentEditable)
  if (editing || e.shiftKey) return
  if ($('cinema').open) {
    if (code === 'Space' || code === 'Escape') {
      e.preventDefault()
      if (!e.repeat) exitMovie()
    }
    return
  }
  if (dialog) {
    if (code === 'KeyB' && !e.repeat && (dialog === $('results') || dialog === $('graphics'))) {
      e.preventDefault()
      $('music').click()
      return
    }
    if (code === 'Escape') {
      if (e.repeat) e.preventDefault()
      return
    } // Native dialog cancellation closes only the top layer.
    if (code === 'Space' && e.target instanceof HTMLButtonElement && e.target !== $('again')) {
      if (e.repeat) e.preventDefault()
      return
    }
    const commands =
      dialog === $('results')
        ? {
            Space: 'again',
            KeyP: 'replay',
            KeyK: 'movie',
            KeyF: 'fallReplay',
            KeyR: 'reset',
          }
        : dialog === $('graphics')
          ? { KeyM: 'motion', KeyC: 'chase' }
          : dialog === $('pauseMenu')
          ? { KeyR: 'reset', KeyG: 'pauseVisual', KeyM: 'motion', KeyB: 'music', KeyC: 'chase' }
          : {}
    const id = commands[code]
    if (id) {
      e.preventDefault()
      if (!e.repeat) {
        if (id === 'reset') reset()
        else if (!$(id).hidden && !$(id).disabled) $(id).click()
      }
    }
    return
  }
  if (code === 'Space' && e.repeat) {
    e.preventDefault()
    return
  }
  if (mode === 'ready' && !e.repeat && ['KeyG', 'KeyT', 'KeyH'].includes(code)) {
    e.preventDefault()
    $({ KeyG: 'visual', KeyT: 'leaders', KeyH: 'guide' }[code]).click()
    return
  }
  if (
    code === 'Space' &&
    e.target instanceof HTMLButtonElement &&
    e.target.matches(':focus-visible') &&
    e.target !== cameraButton &&
    e.target !== $('drop')
  ) {
    if (e.repeat) e.preventDefault()
    return
  }
  if (code === 'KeyC' && !e.repeat) {
    if (!cameraButton.hidden) cameraButton.click()
    else if (!jump && !replay) $('chase').click()
  }
  if (!e.repeat && code === 'KeyB') $('music').click()
  if (!e.repeat && code === 'KeyM') $('motion').click()
  if (['ArrowUp', 'ArrowDown', 'KeyW', 'KeyS'].includes(code)) {
    e.preventDefault()
    if (!e.repeat && mode === 'run') pressed.set(code, code === 'ArrowUp' || code === 'KeyW' ? -4 : 4)
  } else if (['ArrowLeft', 'ArrowRight', 'KeyA', 'KeyD'].includes(code)) {
    e.preventDefault()
    if (!e.repeat) press(code, code === 'ArrowLeft' || code === 'KeyA' ? -1 : 1)
  } else if (code === 'Space' || code === 'Escape' || code === 'KeyR') {
    e.preventDefault()
    if (e.repeat) return
    if ((code === 'Escape' || code === 'Space') && !$('exitReplay').hidden) $('exitReplay').click()
    else if (code === 'KeyR') reset()
    else if (mode === 'ready' && code === 'Space') requestStart()
    else if (code === 'Space') {
      if (jump) takeoff()
      else pop()
    } else pause()
  }
})
addEventListener('keyup', (e) => pressed.delete(e.code))
addEventListener('blur', () => {
  clear()
  pause()
})
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    if (runningOut || mode === 'ready') sound.ambience()
    clear()
    pause()
  } else startAudio()
})
for (const [key, d] of [
  ['minus', -1],
  ['plus', 1],
  ['turnL', -1],
  ['turnR', 1],
  ['lower', -4],
  ['raise', 4],
]) {
  const b = $(key)
  b.onpointerdown = (e) => {
    b.setPointerCapture(e.pointerId)
    press(e.pointerId, d)
  }
  b.onclick = (e) => {
    if (e.detail) return
    if (mode === 'ready') place(start + d * (jump ? 1 : 0.5))
    else if (mode === 'run' && !paused && !replay) taps.set(key, d)
  }
  b.onlostpointercapture = release
}
$('view').onpointerdown = (e) => {
  if (paused || replay || (mode === 'ready' && drag)) return
  if (mode === 'ready') drag = { id: e.pointerId, x: e.clientX, start, span: jump ? 22 : scene.openingSpan() }
  else if (mode === 'run' && jump && !r.took) takeoff()
  else if (mode === 'run') press(e.pointerId, e.clientX < innerWidth / 2 ? -1 : 1)
  e.target.setPointerCapture(e.pointerId)
}
$('view').onpointermove = (e) => {
  if (drag?.id === e.pointerId) place(drag.start + ((e.clientX - drag.x) * drag.span) / innerWidth)
  else if (mode === 'run' && pressed.has(e.pointerId) && Math.abs(e.clientX - innerWidth / 2) > 10)
    press(e.pointerId, e.clientX < innerWidth / 2 ? -1 : 1)
}
$('view').onlostpointercapture = release
function release(e) {
  pad.release(e.pointerId, e.type !== 'pointerup')
  if (e.type === 'pointercancel' || (e.type === 'lostpointercapture' && pressed.has(e.pointerId)))
    taps.delete(e.pointerId)
  if (drag?.id === e.pointerId) drag = null
  pressed.delete(e.pointerId)
}
addEventListener('pointerup', release)
addEventListener('pointercancel', release)
screen.orientation?.addEventListener('change', clear)

// Always read the pose just drawn. Server confirmation may arrive while
// slow motion is still playing and must never give away the final score.
function liveCrash(fall) {
  const { total, speed, cm, degrees, headFirst, airCm, heightCm, airBonus } = fall.score()
  $('fallCombo').hidden = false
  $('cue').hidden = true
  $('liveFall').textContent = total + ' fallpoeng'
  $('liveBonus').hidden = !headFirst
  $('liveImpact').textContent = '충격 ' + (speed / 10).toFixed(1).replace('.', ',') + ' km/t'
  $('liveSlide').textContent = metres(cm)
  $('liveAir').hidden = !airBonus
  if (airBonus)
    $('liveAir').textContent = '높이 ' + heightCm + 'cm · 공중에서 ' + airCm + 'cm · +' + airBonus + ' p'
  const spin = $('liveSpin')
  const turn = String(Math.floor(degrees / 180))
  if (spin.dataset.turn !== turn) {
    spin.dataset.turn = turn
    const mark = document.createElement('b')
    spin.replaceChildren(mark)
  }
  spin.firstChild.textContent = degrees + '°'
  $('pace').textContent = Math.round(fall.speed * KPH)
}
function updateHud() {
  $('clock').textContent = clock(free ? r.points : r.ms)
  $('pace').textContent = Math.round(Math.hypot(r.vx, r.v, r.vy) * KPH)
  const progress = jump
    ? clamp(r.took ? r.flight / (110 * HILL) : r.s / EDGE)
    : endless
      ? 1 - r.tick / LIMIT
      : clamp(r.s / LENGTH)
  $('fraction').style.transform = 'scaleX(' + progress + ')'
  if (endless) {
    const left = remaining(r.tick)
    $('lapLabel').textContent =
      (replay ? '리플레이' : '점수') +
      ' · ' +
      Math.floor(left / 60) +
      ':' +
      String(left % 60).padStart(2, '0')
  }
  const inFlight = !jump && r.air > 0.025 && r.s > 1
  if (!jump) {
    hopButton.hidden = !touch.matches && inFlight
    const pitch = pad.pitch(r)
    const state = pitch > 0 ? 'lift' : pitch < 0 ? 'lower' : inFlight ? 'air' : 'ground'
    if (hopButton.dataset.state !== state) hopButton.dataset.state = state
  }
  $('steer').classList.toggle('learnt', !jump && !inFlight && r.tick > 490)
  $('tilt').hidden = touch.matches || !inFlight
  document.querySelector('#steer .cap').hidden = !jump
  $('lower').classList.toggle('held', pitchInput() < 0)
  $('raise').classList.toggle('held', pitchInput() > 0)
  $('cue').classList.remove('ok')
  if (!jump && !endless) {
    $('hud').style.setProperty('--zoom', finishZoom(r.s - LENGTH + raceLength))
    if (r.s >= LENGTH - 11) $('lapLabel').textContent = replay ? '리플레이 · ⅛×' : '슬로모션 · ⅛×'
  }
  let cue = r.air > 0.38 && r.s > 3 ? '점프 · ' + metres(Math.round(r.flight * METRE * 100)) : ''
  if (jump) {
    showWind(r.s)
    $('lapLabel').textContent = (replay ? '리플레이 · ' : '') + (r.took ? '거리' : '가장자리까지')
    $('clock').textContent = r.took
      ? metres(r.cm || Math.round(r.flight * METRE * 100))
      : Math.round(cmToEdge(r.s)) + ' cm'
    $('takeoff').hidden = r.took || replay
    $('steer').hidden = !r.took || replay || mode !== 'run'
    const cm = cmToEdge(r.trigger ?? r.s)
    const locked = r.trigger !== null
    if (!r.took && !replay) {
      if ($('push').disabled !== locked) {
        $('push').disabled = locked
        $('pushLabel').textContent = locked ? '도약 입력됨' : '도약 · 한 번 누르기'
      }
    }
    const trim = Math.round(((0.14 - 0.32 * r.angle) * 180) / Math.PI)
    document.querySelector('#steer .cap').textContent = '각도 ' + trim + '° / 15°'
    const feedback = r.took && r.airSteps < 30
    if (feedback || (!r.took && locked)) cue = timingResult(r.trigger)
    else if (!r.took) cue = ''
    else if (r.air < 3 * HILL && r.flight > 10 * HILL) cue = '착지 · ⅒×'
    else if (trim > 21) cue = '너무 높음'
    else if (trim < 5) cue = '스키 끝 올리기'
    else cue = trim >= 14 && trim <= 16 ? '좋은 자세' : '← 올리기 · 내리기 →'
    $('cue').classList.toggle(
      'ok',
      r.took && !feedback ? trim >= 14 && trim <= 16 : locked && timingPhase(cm) === 'hit',
    )
  }
  if (free && !cue && !r.chain && r.s < 25) cue = '턴하고 부드럽게 착지해 점수를 얻으세요'
  if (free && r.chain && r.tick - r.lastMove <= 325 && !cue) {
    cue =
      r.trick +
      ' +' +
      r.award +
      (r.chain > 1 ? ' · ×' + (1 + (r.chain - 1) * 0.25).toLocaleString('ko-KR') : '')
    $('cue').classList.add('ok')
  }
  if (mode === 'run' && r.snowLoad > 0.38 && !r.air) {
    $('cue').classList.remove('ok')
    cue = Math.abs(r.lean) > 0.45 ? '눈사태 · 자세 바로' : '눈사태'
  }
  $('cue').hidden = !cue
  $('cue').textContent = cue
  const side = jump ? -pitchInput() || steer() : steer()
  $('turnL').classList.toggle('held', side < 0)
  $('turnR').classList.toggle('held', side > 0)
}
function advance() {
  if (replay) {
    r = frames[r.tick]
    return
  }
  const input = jump
    ? trigger
      ? 2
      : r.took
        ? -pitchInput() || steer()
        : 0
    : controls(steer(), pitchInput(), pad.takeImpulse() || trigger)
  trigger = false
  if (input !== dir) {
    inputs.push([r.tick, input])
    dir = input
  }
  taps.clear()
  step(r, dir)
  if (dir >= 11) {
    if (!r.air) pad.clear()
    dir -= 16
  }
  if (dir === 2) dir = 0
  frames.push({ ...r, support: null, windTime: elapsed })
}
function coast() {
  // Persist before the crash camera or finish animation can be skipped or closed.
  change('coast')
  if (!jump && r.status === 'finished') {
    $('lapLabel').textContent = replay ? '리플레이 · 결승' : free ? '계곡 도착 · +100' : '최종 시간'
    $('hud').classList.add('timed')
    $('cue').hidden = true
  }
  if (collision(r, mountain)?.dynamic) {
    $('lapLabel').textContent = replay ? '리플레이' : r.swept ? '눈사태' : '충돌 카메라'
    if (replay) return
    $('exitReplay').hidden = false
    $('exitReplay').textContent = '건너뛰기'
  }
}
let runningOut = false,
  endReplay = null,
  podium = 0,
  completeAt = 0
function completeScore() {
  sound.reward('score')
  completeAt = elapsed + 0.66
}
let repeatWait = 0,
  lastIdle = -Infinity
function loop(now) {
  requestAnimationFrame(loop)
  const dt = clamp((now - last) / 1000, 0, 0.12)
  last = now
  // The three small clips replace the live scene while the picker is open.
  if (picker.open && !document.hidden) {
    sound.gateWind(jump, free, start)
    if ($('board').open) menuSnow(now)
    if (!resized) return
  } else if (!document.hidden) menuSnow(now)
  if (hold || document.hidden || cancelFilm) return
  if (paused) {
    if (!quietMotion.matches) pauseOrbit += dt
    if (!resized && (quietMotion.matches || now - lastIdle < 32)) return
    resized = false
    lastIdle = now
    scene.draw(r, 'paused', elapsed, post, replay, frames, '', pauseOrbit)
    return
  }
  elapsed += dt
  // Leave the physics loop at full cadence. Limit GPU work only while idle.
  if (touch.matches && !resized && (mode === 'ready' || mode === 'result')) {
    const menu = document.querySelector('dialog[open]:not(#results):not(#graphics)')
    if ((menu && !runningOut) || (mode === 'ready' && !pressed.size && !drag && now - lastIdle < 32)) return
    lastIdle = now
  }
  if (mode !== 'result' && (!touch.matches || mode === 'run')) scene.adapt(dt)
  if (mode === 'ready') {
    if (welcome.hidden) sound.gateWind(jump, free, start)
    pullback = Math.max(0, pullback - dt)
    const d = steer()
    if (jump) {
      repeatWait = d ? repeatWait + dt : 0
      if (repeatWait > 0.29) {
        place(start + d)
        repeatWait = 0.19
      }
    } else if (d) place(start + d * dt * 6.5)
    $('minus').classList.toggle('held', d < 0)
    $('plus').classList.toggle('held', d > 0)
  } else if (mode === 'run') {
    const macroCut = currentShot() === 'macro'
    const slow = macroCut || (jump ? r.took && r.flight > 10 * HILL && r.air < 3 * HILL : r.s >= LENGTH - 11)
    // Score in actual SI time. Keep the inrun rate through takeoff. Only slow the landing.
    const rate = macroCut ? 0.075 : jump ? (slow ? 0.1 : 0.24) : slow ? 0.125 : 0.5
    acc += (dt * rate) / SECOND
    if (!jump && !replay) $('lapLabel').textContent = free ? '점수' : '시간'
    while (acc >= DT && r.status === 'running') {
      const airborne = r.air > 0
      const onTable = jump && !r.took
      advance()
      if (onTable && r.took) sound.releaseSki(r)
      for (const e of r.brushes) if (e.tick === r.tick) sound.branch(e)
      // Detect touchdown in the 120 Hz loop. Several steps can be batched
      // into one animation frame and the last jump step ends the run.
      if (airborne && r.air === 0) {
        pad.clear()
        for (const [id, d] of pressed) if (typeof id === 'number' && Math.abs(d) === 4) pressed.delete(id)
        if (r.status !== 'crash') sound.land(r, slow)
      }
      acc -= DT
    }
    sound.ambience(r, slow, mountain)
    updateHud()
    if (r.status !== 'running') {
      if (r.status === 'finished' && !endless) {
        if (!replay && !jump) {
          sound.tone(523, 0.45)
          sound.reward('line')
        }
      } else if (r.status === 'crash') sound.hit(r, collision(r, mountain))
      if (endless && r.status === 'finished') {
        finish()
        return
      }
      coast()
      sound.stopMotion()
    }
  } else if (mode === 'coast') {
    post += dt
    const stopped =
      r.status === 'finished'
        ? jump
          ? slideAt(frames.at(-1), runoutTime(post), jumpField)
          : slideAt(frames.at(-1), skateTime(post), mountain)
        : null
    sound.coast(stopped || r, scene.fall, post)
    if (stopped) $('pace').textContent = Math.round(Math.hypot(stopped.v, stopped.vx, stopped.vy) * KPH)
    if (scene.fall) {
      if (scene.impact > 1.25 && post > lastHit + 0.19) {
        sound.thump(scene.impact, scene.fall, scene.impactPoint)
        lastHit = post
      }
      if (scene.fall.settled) quiet += dt
      if (quiet > 0.55) finish()
    } else if (stopped ? (jump ? post > 0.72 : stopped.stoppedFor > 0.49 || post > 4.25) : post > 0.88)
      finish()
  }
  let broadcast
  if (mode === 'result') {
    if (jump && updateTally(now, quietMotion.matches) && !replay) completeScore()
    if (!replay && podium && completeAt && elapsed >= completeAt) {
      sound.reward(podium)
      podium = 0
      completeAt = 0
    }
    const gliding = runningOut
    if (gliding) {
      post += dt
      const glide = slideAt(frames.at(-1), runoutTime(post), jumpField)
      if (glide.stoppedFor > 0.36) {
        runningOut = false
        sound.ambience()
        if (!replay && !quietMotion.matches) endReplay = jumpReplay(frames)
      } else sound.coast(glide, null, post)
    } else if (endReplay && !quietMotion.matches) {
      broadcast = endReplay(dt)
      if (broadcast?.release) sound.releaseSki(broadcast.frame)
      if (!broadcast) {
        endReplay = null
        delete $('view').dataset.shot
      } else if ($('view').dataset.shot !== broadcast.shot) $('view').dataset.shot = broadcast.shot
    } else if (!quietMotion.matches) orbitTime += dt
    if (!resized && !gliding && !broadcast && (quietMotion.matches || now - lastOrbit < 32)) return
    lastOrbit = now
  }
  resized = false
  const shot = broadcast?.shot ?? currentShot()
  const lift = mode === 'run' && acc < 0
  const snowMix = scene.draw(
    broadcast ? broadcast.frame : lift ? { ...r, y: r.y - 0.48 * (acc / 0.21) ** 2 } : r,
    mode,
    elapsed,
    broadcast ? broadcast.post : post,
    replay || !!broadcast,
    frames,
    shot,
    mode === 'result' ? orbitTime : 0,
    welcome.hidden && !picker.open ? pullback / 0.62 : 1,
  )
  if (mode === 'coast' && scene.fall) liveCrash(scene.fall)
  sound.avalanche(snowMix, mode === 'coast' || shot === 'macro')
  $('loading').hidden = true
}
if (import.meta.env.DEV) {
  window.__THREE_GAME_DIAGNOSTICS__ = {
    get renderer() {
      return { ...scene.renderer.info.render, ...scene.renderer.info.memory }
    },
    get state() {
      return {
        ...r,
        mode,
        paused,
        replay,
        shot: currentShot(),
        settled: scene.fall?.settled,
        fallSpeed: scene.fall?.speed,
      }
    },
  }
  window.__THREE_GAME_TEST_HOOKS__ = {
    setPausedForScreenshot(b) {
      hold = b
    },
    setState(name) {
      reset()
      place(free && name === 'fall' ? -6 : name === 'fall' ? 5 : name === 'crash' ? 9 : 0)
      if (name !== 'ready') {
        const goal = jump
          ? { 'active-play': 19, air: 40, finish: 51, fall: 80 }[name]
          : {
              fall: 420,
              'active-play': 154,
              trace: 33,
              air: 93,
              finish: endless ? 190 : LENGTH - 4,
              crash: 420,
            }[name]
        if (!goal) throw Error(name)
        runName = ''
        drop()
        while (r.s < goal && r.status === 'running') {
          if (jump && name === 'fall' && r.took) pressed.set('test', 1)
          advance()
        }
        if (name === 'fall') {
          coast()
          post = 1.85
          scene.draw(r, mode, elapsed, post, replay, frames)
        }
        if (name === 'crash' && r.status === 'crash') {
          post = 0.8
          finish()
        } else updateHud()
      }
      scene.draw(r, mode, elapsed, post, replay, frames)
      return { state: name }
    },
  }
}
requestAnimationFrame(loop)


const targetMs = Number(document.body.dataset.target)
if (targetMs) {
  $('target').textContent = '목표: ' + (legacyDuel ? metres(targetMs) : clock(targetMs))
  $('target').hidden = false
}
