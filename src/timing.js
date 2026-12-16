import { EDGE } from './jump.js'
import { METRE } from './physics.js'

export const cmToEdge = (s) => (EDGE - s) * METRE * 100
export const timingPhase = (cm) => (cm > 16 ? 'early' : cm < 5 ? 'late' : 'hit')
export function timingResult(trigger) {
  if (trigger === null) return '도약 없음'
  const cm = cmToEdge(trigger)
  const label = {
    early: '너무 이름',
    hit: Math.abs(cm - 10) <= 1.5 ? '완벽한 도약' : '좋은 도약',
    late: '너무 늦음',
  }
  return label[timingPhase(cm)] + ' · ' + Math.round(cm) + ' cm'
}
