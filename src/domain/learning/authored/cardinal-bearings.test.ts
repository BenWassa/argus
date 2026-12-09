import { describe, expect, it } from 'vitest'
import { seedLibrary } from '../../library/catalogSeed'
import { curriculumFor } from '../generatedCurriculum'
import { askedItemIds, checkCurriculum } from '../stages'
import { COMPASS_POINTS, cardinalBearingsCurriculum } from './cardinal-bearings'

const topic = seedLibrary().topics.find(entry => entry.id === 'cardinal-bearings')!
const byId = new Map(topic.items.map(item => [item.id!, item]))
const steps = cardinalBearingsCurriculum.stages.flatMap(stage => stage.steps)
const degreesOf = (id: string) => Number(byId.get(id)!.answer.replace('°', ''))

describe('#323 Compass Bearings authored curriculum (drafted, unregistered)', () => {
  it('is not served yet: the topic keeps its generated lessons until the owner registers it', () => {
    const served = curriculumFor(topic)!
    expect(served).not.toBe(cardinalBearingsCurriculum)
    expect(served.stages.every(stage => /^lesson-\d+$/.test(stage.id))).toBe(true)
  })

  it('passes the shared checks and asks all eight points', () => {
    expect(checkCurriculum(cardinalBearingsCurriculum, new Set(byId.keys()))).toEqual([])
    expect(new Set(steps.flatMap(askedItemIds))).toEqual(new Set(byId.keys()))
    for (const stage of cardinalBearingsCurriculum.stages) {
      expect(stage.title).toMatch(/^[A-Z][a-z]*(?: (?:[A-Z][a-z]*|the|and|to|of))*$/)
      expect(stage.steps.at(-1)?.kind).toBe('checkpoint')
      expect(stage.steps.at(-2)?.kind).toBe('summary')
    }
  })

  it('agrees with the scored items: names, degrees and 45° spacing clockwise from 0°', () => {
    for (const [index, point] of COMPASS_POINTS.entries()) {
      const id = `cardinal-bearings-item-${String(point.ordinal).padStart(2, '0')}`
      expect(byId.get(id)).toMatchObject({ prompt: point.name, answer: `${point.degrees}°` })
      expect(point.degrees).toBe(index * 45)
    }
  })

  it('every degree question keys the scored answer; every dial is drawn at the item bearing', () => {
    for (const step of steps) {
      if (step.kind === 'choose' && step.prompt.startsWith('What bearing')) {
        expect(step.answer).toBe(byId.get(step.itemId)!.answer)
        expect(new Set(step.options).size).toBe(4)
      }
      const visual = (step.kind === 'show' || step.kind === 'choose') ? step.visual : undefined
      if (!visual || step.kind === 'checkpoint') continue
      const figure = visual.source.kind === 'figure' ? visual.source.figure : null
      expect(figure?.kind).toBe('angle-dial')
      if (figure?.kind !== 'angle-dial' || !('itemId' in step)) continue
      expect(figure.pointers).toEqual([{ bearing: degreesOf(step.itemId!) }])
    }
  })

  it('a dial-reading question never names the answer in its picture description', () => {
    const reads = steps.filter(step => step.kind === 'choose' && step.prompt.startsWith('Which compass point'))
    expect(reads).toHaveLength(4)
    for (const step of reads) {
      if (step.kind !== 'choose') continue
      expect(step.answer).toBe(byId.get(step.itemId)!.prompt)
      expect(step.visual!.alt.toLowerCase()).not.toContain(step.answer.toLowerCase())
    }
  })
})
