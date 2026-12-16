import { formatPoints } from './jump-score.js'

const el = (id) => document.getElementById(id)
const distance = (cm) => (cm / 100).toFixed(2).replace('.', ',') + ' m'
const signed = (n) => (n > 0 ? '+' : '') + formatPoints(n).replace('-', '−')
const stat = (label, text) => {
  const cell = document.createElement('div')
  cell.textContent = label
  const b = document.createElement('b')
  b.textContent = text
  cell.append(b)
  return cell
}

// Keep the final score in the heading for screen readers and instant film
// export. Only its painted value counts up, on the game's existing clock.
const reveal = 940,
  duration = 650
let tally
export function updateTally(now, reduced) {
  if (!tally) return
  const title = el('resultTitle')
  tally.start ??= now
  const t = (now - tally.start - reveal) / duration
  if (reduced || t >= 1) {
    title.removeAttribute('data-count')
    title.removeAttribute('aria-label')
    tally = null
    return true
  } else if (t >= 0) {
    const value = Math.floor(tally.total * (1 - (1 - t) ** 2))
    title.dataset.count = formatPoints(value) + ' p'
  }
}

export function showJump(score, reduced) {
  updateTally(0, true)
  el('marks').hidden = !score
  if (!score) return
  if (!reduced) {
    const title = el('resultTitle')
    title.setAttribute('aria-label', title.textContent)
    title.dataset.count = '– p'
    el('results').style.setProperty('--total-at', reveal + duration + 'ms')
    tally = { total: score.total }
  }
  el('pointsSplit').replaceChildren(
    stat('거리', formatPoints(score.distance)),
    stat('스타일', formatPoints(score.style)),
    stat('바람', signed(score.wind)),
  )
  const judges = score.marks.map((mark, i) => {
    const dropped = score.dropped.includes(i)
    const cell = document.createElement(dropped ? 's' : 'b')
    cell.textContent = formatPoints(mark)
    cell.setAttribute(
      'aria-label',
      '심판 ' + (i + 1) + ', ' + cell.textContent + (dropped ? ', 제외' : ''),
    )
    cell.style.setProperty('--i', i)
    return cell
  })
  el('judges').replaceChildren(...judges)
}

export function showFall(score, free) {
  el('fallAir').hidden = score?.airBonus == null
  el('headBonus').hidden = !score?.headFirst
  if (!score) {
    el('fallTitle').textContent = '넘어짐 점수'
    el('fallData').replaceChildren()
    return
  }
  if (!free) {
    el('resultTitle').textContent = score.total + ' fallpoeng'
  }
  el('fallTitle').textContent = free
    ? score.total + ' fallpoeng'
    : score.headFirst
      ? score.base + ' grunnpoeng'
      : score.degrees >= 360
        ? '공중제비!'
        : '넘어짐 분석'
  if (score.airBonus != null)
    el('fallAir').replaceChildren(
      stat('최고 높이', score.heightCm + ' cm'),
      stat('공중 체공', score.airCm + ' cm'),
      stat('공중 보너스', '+' + score.airBonus + ' p'),
    )
  el('fallData').replaceChildren(
    stat('구른 거리', distance(score.cm)),
    stat('충격', (score.speed / 10).toFixed(1).replace('.', ',') + ' km/t'),
    stat('회전', score.degrees + '°'),
  )
}

export function boardLine(row, details, fall) {
  const line = document.createElement('div')
  line.className = 'breakdown'
  line.textContent = fall
    ? [
        details.course,
        distance(details.cm),
        details.degrees + '°',
        ...(details.airBonus
          ? [
              '높이 ' + details.heightCm + ' cm',
              '공중에서 ' + details.airCm + ' cm',
              '+' + details.airBonus + ' p',
            ]
          : []),
        ...(details.headFirst ? ['헤드다이브 ×1.5'] : []),
      ].join(' · ')
    : [distance(details.cm), '스타일 ' + formatPoints(details.style), '바람 ' + signed(details.wind)].join(
        ' · ',
      )
  row.append(line)
}
