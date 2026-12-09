import type { Curriculum, LessonStep } from '../stages'
import { BEAUFORT, BEAUFORT_AT_SEA, BEAUFORT_ON_LAND } from '../../library/catalogSeed'
import { beaufortPanel, type BeaufortPanelRange } from '../../library/weatherVisuals'

/**
 * #322 Beaufort lessons. DRAFTED, NOT REGISTERED: not in `AUTHORED`
 * (generatedCurriculum.ts), so the generated lessons stay in use until the
 * owner approves registration.
 *
 * Every force, term and knot range is read from the canonical BEAUFORT table
 * (ECCC, force 12 as 64 knots or more per WMO/Met Office), and the observed
 * effects from ECCC's at-sea and on-land arrays, all in catalogSeed.ts. The
 * only pictures are the four approved #129 panels, unchanged and always
 * described as illustrating a range, never one force. Measured-knot questions
 * are formative teaching of the topic's own bands; they add no Test item.
 */
const ID = 'beaufort-wind-scale'
const itemId = (force: number) => `${ID}-item-${String(force + 1).padStart(2, '0')}`
const answer = (force: number) => BEAUFORT[force]![1]
const prompt = (force: number) => BEAUFORT[force]![0]
const term = (force: number) => answer(force).split(' — ')[0]!
const range = (force: number) => answer(force).split(' — ')[1]!

/** Forces sharing words ("Strong breeze", "Strong gale") or neighbours, never the force itself. */
const TRAPS: Record<number, number[]> = { 2: [6], 6: [2, 9], 9: [6], 8: [7, 9], 11: [10, 12] }
function distractors(force: number): number[] {
  const nearest = BEAUFORT.map((_entry, other) => other).filter(other => other !== force)
    .sort((a, b) => Math.abs(a - force) - Math.abs(b - force) || a - b)
  return [...new Set([...(TRAPS[force] ?? []), ...nearest])].slice(0, 3)
}

function show(force: number, panel?: { range: BeaufortPanelRange; forces: string }): LessonStep {
  const picture = panel ? ` The picture illustrates forces ${panel.forces}; a still image cannot diagnose an exact force.` : ''
  return {
    id: `${stageOf(force)}-show-${force}`, kind: 'show', itemId: itemId(force),
    title: `${prompt(force)} — ${term(force)}`,
    body: `${range(force)}. At sea: ${BEAUFORT_AT_SEA[force]} On land: ${BEAUFORT_ON_LAND[force]}${picture}`,
    ...(panel ? { visual: beaufortPanel(panel.range) } : {}),
  }
}

function choose(stage: string, force: number, kind = 'choose'): LessonStep {
  return {
    id: `${stage}-${kind}-${force}`, kind: 'choose', itemId: itemId(force),
    prompt: `What is ${prompt(force)}?`,
    options: [answer(force), ...distractors(force).map(answer)],
    answer: answer(force),
    explain: `${prompt(force)} is ${answer(force)}.`,
  }
}

/** A measured speed → force question, inside the topic's own non-overlapping bands. */
function measured(stage: string, knots: number, force: number): LessonStep {
  const neighbours = [force - 1, force, force + 1].filter(other => other >= 0 && other <= 12)
  return {
    id: `${stage}-measured-${knots}`, kind: 'choose', itemId: itemId(force),
    prompt: `A measured wind of ${knots} knots is which force?`,
    options: [prompt(force), ...neighbours.filter(other => other !== force).map(prompt)],
    answer: prompt(force),
    explain: `${knots} knots falls in ${prompt(force)}, ${range(force)}.${force > 0 ? ` ${prompt(force - 1)} is ${range(force - 1)}.` : ''}`,
  }
}

const STAGES = [
  { id: 'calm-to-gentle', title: 'Calm to Gentle', forces: [0, 1, 2, 3], panels: { 0: { range: '0-3', forces: '0–3' } } },
  { id: 'breeze-builds', title: 'Breeze Builds', forces: [4, 5, 6], panels: { 4: { range: '4-6', forces: '4–6' } } },
  { id: 'gale-and-storm', title: 'Gale and Storm', forces: [7, 8, 9, 10, 11, 12], panels: { 7: { range: '7-9', forces: '7–9' }, 10: { range: '10-12', forces: '10–12' } } },
] as const satisfies readonly { id: string; title: string; forces: readonly number[]; panels: Partial<Record<number, { range: BeaufortPanelRange; forces: string }>> }[]

function stageOf(force: number): string {
  return STAGES.find(stage => (stage.forces as readonly number[]).includes(force))!.id
}

/** Measured examples either side of a boundary, as the #322 ledger lists them. */
export const BEAUFORT_THRESHOLDS: readonly [number, number][] = [
  [10, 3], [11, 4], [16, 4], [17, 5], [27, 6], [28, 7], [33, 7], [34, 8], [40, 8], [41, 9], [63, 11], [64, 12],
]

const SUMMARIES: Record<string, string> = {
  'calm-to-gentle': 'Forces 0 to 3 run from calm, under 1 knot, to a gentle breeze of 7–10 knots.',
  'breeze-builds': 'Forces 4 to 6 are the breezes, 11–27 knots; whitecaps become common.',
  'gale-and-storm': 'Force 8 is a gale from 34 knots; force 12 is hurricane force, 64 knots or more.',
}

export const beaufortWindScaleCurriculum: Curriculum = {
  stages: [
    ...STAGES.map(stage => {
      const panels = stage.panels as Partial<Record<number, { range: BeaufortPanelRange; forces: string }>>
      const steps: LessonStep[] = stage.forces.map(force => show(force, panels[force]))
      for (const force of stage.forces) steps.push(choose(stage.id, force))
      if (stage.id === 'breeze-builds') steps.push(measured(stage.id, 17, 5), measured(stage.id, 22, 6))
      if (stage.id === 'calm-to-gentle') steps.push({
        id: 'calm-to-gentle-contrast-3', kind: 'contrast', itemIds: [itemId(2), itemId(3)], answerItemId: itemId(3),
        prompt: `Which is ${term(3)}?`, explain: `${prompt(3)} is ${answer(3)}; ${prompt(2)} is ${answer(2)}.`,
      })
      if (stage.id === 'gale-and-storm') steps.push({
        id: 'gale-and-storm-contrast-9', kind: 'contrast', itemIds: [itemId(6), itemId(9)], answerItemId: itemId(9),
        prompt: `Which is ${term(9)}?`, explain: `${prompt(9)} is ${answer(9)}; ${prompt(6)} is ${answer(6)}.`,
      })
      steps.push({ id: `${stage.id}-summary`, kind: 'summary', text: SUMMARIES[stage.id]! })
      steps.push({ id: `${stage.id}-checkpoint`, kind: 'checkpoint', itemIds: stage.forces.map(itemId) })
      return { id: stage.id, title: stage.title, steps }
    }),
    {
      id: 'thresholds', title: 'Thresholds',
      steps: [
        ...BEAUFORT_THRESHOLDS.map(([knots, force]) => measured('thresholds', knots, force)),
        { id: 'thresholds-summary', kind: 'summary', text: 'The bands do not overlap: read a measured speed into exactly one force. A picture alone cannot.' },
        { id: 'thresholds-checkpoint', kind: 'checkpoint', itemIds: [3, 4, 5, 7, 8, 12].map(itemId) },
      ],
    },
    {
      id: 'mixed-wind-scale', title: 'Mixed Wind Scale',
      steps: [
        ...[6, 9, 2, 11, 8, 0, 12, 4].map(force => choose('mixed-wind-scale', force, 'mix')),
        { id: 'mixed-wind-scale-summary', kind: 'summary', text: 'A memory aid, not a forecast: use current marine forecasts and warnings.' },
        { id: 'mixed-wind-scale-checkpoint', kind: 'checkpoint', itemIds: [6, 9, 2, 11, 8, 0, 12, 4].map(itemId) },
      ],
    },
  ],
}
