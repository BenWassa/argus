import type { Curriculum, LessonStep } from '../stages'
import { CAF_RANK_LEVELS, cafRankEquivalenciesTopic, type CafRankLevel } from '../../military/cafRankTopic'

/**
 * #325 CAF rank equivalency lessons. DRAFTED, NOT REGISTERED: not in
 * `AUTHORED` (generatedCurriculum.ts), so the generated lessons stay in use
 * until the owner approves registration.
 *
 * Text only. Every prompt, answer and option is an existing scored item string
 * from cafRankEquivalenciesTopic(); show steps restate CAF_RANK_LEVELS and the
 * topic's own Learn bullets. No insignia, image, command, seniority or
 * qualification claim (#178 insignia licence remains closed).
 */
interface Band {
  id: string
  title: string
  levels: number[]
  contrast: { levels: [number, number]; answer: number; explain: string }
  takeaway: string
  /** Earlier levels re-asked in this band's checkpoint. */
  review: number[]
}

const BANDS: readonly Band[] = [
  {
    id: 'junior-ranks', title: 'Junior Ranks', levels: [19, 18, 17, 16],
    contrast: { levels: [16, 17], answer: 16, explain: 'Master Sailor is the appointment corresponding to Master Corporal; Sailor 1st Class corresponds to substantive Corporal.' },
    takeaway: 'MCpl/MS is an appointment: the underlying rank remains Corporal/Sailor 1st Class.',
    review: [],
  },
  {
    id: 'sergeants-to-chiefs', title: 'Sergeants to Chiefs', levels: [15, 14, 13, 12],
    contrast: { levels: [13, 12], answer: 13, explain: 'Chief Petty Officer 2nd Class matches Master Warrant Officer; Chief Petty Officer 1st Class matches Chief Warrant Officer.' },
    takeaway: 'Sergeant and the warrant officers match the RCN petty officers and chief petty officers, in order.',
    review: [16, 17],
  },
  {
    id: 'cadets-and-junior-officers', title: 'Cadets and Junior Officers', levels: [11, 10, 9, 8],
    contrast: { levels: [8, 9], answer: 9, explain: 'Sub-Lieutenant matches Lieutenant; Lieutenant(N) matches Captain.' },
    takeaway: 'The RCN Lieutenant(N) sits level with Army and RCAF Captain, not Lieutenant.',
    review: [13, 15],
  },
  {
    id: 'senior-officers', title: 'Senior Officers', levels: [7, 6, 5],
    contrast: { levels: [5, 8], answer: 5, explain: 'Captain(N) matches Colonel, not Captain. Army and RCAF Captain matches Lieutenant(N).' },
    takeaway: 'Colonel matches Captain(N), not Captain.',
    review: [8, 9],
  },
  {
    id: 'general-and-flag-officers', title: 'General and Flag Officers', levels: [4, 3, 2, 1],
    contrast: { levels: [3, 4], answer: 3, explain: 'Rear-Admiral matches Major-General; Commodore matches Brigadier-General.' },
    takeaway: 'Army and RCAF generals match the RCN Commodore and admirals.',
    review: [5, 7],
  },
]

const MIXED_LEVELS = [5, 8, 9, 16, 17, 18, 13, 3]

const topic = cafRankEquivalenciesTopic()
const itemsById = new Map(topic.items.map(item => [item.id!, item]))
const pair = (level: number) => String(level).padStart(2, '0')
const toNavy = (level: number) => `caf-rank-equivalencies-item-${pair(level)}-land-air-to-rcn`
const toLandAir = (level: number) => `caf-rank-equivalencies-item-${pair(level)}-rcn-to-land-air`
const levelOf = (level: number): CafRankLevel => CAF_RANK_LEVELS[level - 1]!
const item = (id: string) => {
  const found = itemsById.get(id)
  if (!found) throw new Error(`Unknown CAF item ${id}`)
  return found
}

/** Known traps first, then the nearest levels; never the target itself. */
const TRAPS: Record<number, number[]> = { 5: [8], 8: [5], 9: [8], 16: [17], 17: [16], 18: [19], 19: [18] }
function distractorLevels(level: number): number[] {
  const nearest = CAF_RANK_LEVELS.map(entry => entry.level).filter(other => other !== level)
    .sort((a, b) => Math.abs(a - level) - Math.abs(b - level) || a - b)
  return [...new Set([...(TRAPS[level] ?? []), ...nearest])].slice(0, 3)
}

function note(level: CafRankLevel): string {
  if (level.status === 'appointment') return ' MCpl/MS is an appointment held at the rank of Corporal/Sailor 1st Class.'
  if (level.status === 'junior classification') return ' Private/Aviator is one rank, shown at Basic and Trained classifications.'
  return ''
}

function choose(stage: string, id: string, level: number): LessonStep {
  const target = item(id)
  const reverse = id.endsWith('rcn-to-land-air')
  const others = distractorLevels(level).map(other => item(reverse ? toLandAir(other) : toNavy(other)).answer)
  return {
    id: `${stage}-${reverse ? 'to-land-air' : 'to-rcn'}-${level}`, kind: 'choose', itemId: id,
    prompt: `Which matches ${target.prompt}?`,
    options: [target.answer, ...others], answer: target.answer,
    explain: `${target.prompt} matches ${target.answer}.${note(levelOf(level))}`,
  }
}

function show(stage: string, level: number): LessonStep {
  const entry = levelOf(level)
  const landAir = entry.army === entry.rcaf
    ? `Army and RCAF: ${entry.army} (${entry.armyAbbr})`
    : `Army: ${entry.army} (${entry.armyAbbr}) · RCAF: ${entry.rcaf} (${entry.rcafAbbr})`
  return {
    id: `${stage}-show-${level}`, kind: 'show', itemId: toNavy(level),
    title: `Level ${level}`,
    body: `${landAir} · RCN: ${entry.rcn} (${entry.rcnAbbr}).${note(entry)}`,
  }
}

export const cafRankLessonBands = BANDS
export const cafRankMixedLevels = MIXED_LEVELS

export const cafRankEquivalenciesCurriculum: Curriculum = {
  stages: [
    ...BANDS.map(band => {
      const steps: LessonStep[] = band.levels.map(level => show(band.id, level))
      for (const level of band.levels) steps.push(choose(band.id, toNavy(level), level), choose(band.id, toLandAir(level), level))
      const navy = item(toNavy(band.contrast.answer)).answer
      steps.push({
        id: `${band.id}-contrast-${band.contrast.answer}`, kind: 'contrast',
        itemIds: band.contrast.levels.map(toNavy), answerItemId: toNavy(band.contrast.answer),
        prompt: `Which matches ${navy}?`, explain: band.contrast.explain,
      })
      steps.push({ id: `${band.id}-summary`, kind: 'summary', text: band.takeaway })
      steps.push({
        id: `${band.id}-checkpoint`, kind: 'checkpoint',
        itemIds: [...band.levels.flatMap(level => [toNavy(level), toLandAir(level)]), ...band.review.map(toLandAir)],
      })
      return { id: band.id, title: band.title, steps }
    }),
    {
      id: 'mixed-hierarchy', title: 'Mixed Hierarchy',
      steps: [
        ...MIXED_LEVELS.map((level, index) => choose('mixed-hierarchy', index % 2 ? toLandAir(level) : toNavy(level), level)),
        {
          id: 'mixed-hierarchy-contrast-18', kind: 'contrast',
          itemIds: [toNavy(18), toNavy(19)], answerItemId: toNavy(18),
          prompt: `Which matches ${item(toNavy(18)).answer}?`,
          explain: 'Sailor 2nd Class matches the Trained classification; Sailor 3rd Class matches Basic.',
        },
        { id: 'mixed-hierarchy-summary', kind: 'summary', text: 'QR&O 3.01 defines 17 statutory ranks; this practical table shows 19 levels.' },
        { id: 'mixed-hierarchy-checkpoint', kind: 'checkpoint', itemIds: MIXED_LEVELS.map((level, index) => index % 2 ? toNavy(level) : toLandAir(level)) },
      ],
    },
  ],
}
