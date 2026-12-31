import { describe, expect, it } from 'vitest'
import { seedLibrary } from '../../library/catalogSeed'
import { curriculumFor } from '../generatedCurriculum'
import { askedItemIds, checkCurriculum } from '../stages'
import { BEAUFORT_THRESHOLDS, beaufortWindScaleCurriculum } from './beaufort-wind-scale'

const topic = seedLibrary().topics.find(entry => entry.id === 'beaufort-wind-scale')!
const byId = new Map(topic.items.map(item => [item.id!, item]))
const steps = beaufortWindScaleCurriculum.stages.flatMap(stage => stage.steps)

/** Independent of the lesson code: parse the scored bands, force 12 open-ended. */
function band(force: number): [number, number] {
  const answer = topic.items[force]!.answer
  if (force === 0) return [0, 0]
  if (force === 12) return [64, Infinity]
  const [low, high] = answer.match(/(\d+)–(\d+) knots/)!.slice(1).map(Number)
  return [low!, high!]
}
const forceFor = (knots: number) => [...Array(13).keys()].find(force => knots >= band(force)[0] && knots <= band(force)[1])

describe('#322 Beaufort authored curriculum (drafted, unregistered)', () => {
  it('is not served yet: the topic keeps its generated lessons until the owner registers it', () => {
    const served = curriculumFor(topic)!
    expect(served).not.toBe(beaufortWindScaleCurriculum)
    expect(served.stages.every(stage => /^lesson-\d+$/.test(stage.id))).toBe(true)
  })

  it('passes the shared checks and asks all 13 forces', () => {
    expect(topic.items).toHaveLength(13)
    expect(checkCurriculum(beaufortWindScaleCurriculum, new Set(byId.keys()))).toEqual([])
    expect(new Set(steps.flatMap(askedItemIds))).toEqual(new Set(byId.keys()))
    for (const stage of beaufortWindScaleCurriculum.stages) {
      expect(stage.title).toMatch(/^[A-Z][a-z]*(?: (?:[A-Z][a-z]*|the|and|to|of))*$/)
      expect(stage.steps.at(-1)?.kind).toBe('checkpoint')
      expect(stage.steps.at(-2)?.kind).toBe('summary')
    }
  })

  it('force → answer choices use the exact scored strings', () => {
    const forward = steps.filter(step => step.kind === 'choose' && step.prompt.startsWith('What is'))
    expect(forward.length).toBeGreaterThanOrEqual(13)
    const answers = topic.items.map(item => item.answer)
    for (const step of forward) {
      if (step.kind !== 'choose') continue
      const item = byId.get(step.itemId)!
      expect(step.prompt).toBe(`What is ${item.prompt}?`)
      expect(step.answer).toBe(item.answer)
      expect(step.options[0]).toBe(item.answer)
      expect(step.options).toHaveLength(4)
      for (const option of step.options) expect(answers).toContain(option)
    }
    expect(byId.get('beaufort-wind-scale-item-13')!.answer).toBe('Hurricane — 64 knots or more')
  })

  it('measured-knot questions agree with the scored bands, including each boundary', () => {
    for (const [knots, force] of BEAUFORT_THRESHOLDS) expect(forceFor(knots)).toBe(force)
    const measured = steps.filter(step => step.kind === 'choose' && step.prompt.startsWith('A measured wind'))
    expect(measured.length).toBe(BEAUFORT_THRESHOLDS.length + 2)
    for (const step of measured) {
      if (step.kind !== 'choose') continue
      const knots = Number(step.prompt.match(/(\d+) knots/)![1])
      expect(step.answer).toBe(`Force ${forceFor(knots)}`)
      expect(step.itemId).toBe(`beaufort-wind-scale-item-${String(forceFor(knots)! + 1).padStart(2, '0')}`)
    }
  })

  it('shows ECCC effects verbatim and uses only the four approved panels, as range illustrations', () => {
    const shows = steps.filter(step => step.kind === 'show')
    expect(shows).toHaveLength(13)
    const pictured = shows.filter(step => step.kind === 'show' && step.visual)
    expect(pictured.map(step => step.kind === 'show' && step.visual?.assetId)).toEqual(['beaufort-0-3', 'beaufort-4-6', 'beaufort-7-9', 'beaufort-10-12'])
    for (const step of pictured) if (step.kind === 'show') expect(step.body).toContain('a still image cannot diagnose an exact force')
    for (const step of steps) if (step.kind === 'choose') expect(step.visual).toBeUndefined()
  })
})
