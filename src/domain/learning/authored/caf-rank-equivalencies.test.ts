import { describe, expect, it } from 'vitest'
import { seedLibrary } from '../../library/catalogSeed'
import { CAF_RANK_LEVELS } from '../../military/cafRankTopic'
import { curriculumFor } from '../generatedCurriculum'
import { askedItemIds, checkCurriculum } from '../stages'
import { cafRankEquivalenciesCurriculum, cafRankLessonBands } from './caf-rank-equivalencies'

const topic = seedLibrary().topics.find(entry => entry.id === 'caf-rank-equivalencies')!
const byId = new Map(topic.items.map(item => [item.id!, item]))
const steps = cafRankEquivalenciesCurriculum.stages.flatMap(stage => stage.steps)

describe('#325 CAF rank equivalencies authored curriculum (drafted, unregistered)', () => {
  it('is not served yet: the topic keeps its generated lessons until the owner registers it', () => {
    const served = curriculumFor(topic)!
    expect(served).not.toBe(cafRankEquivalenciesCurriculum)
    expect(served.stages.every(stage => /^lesson-\d+$/.test(stage.id))).toBe(true)
  })

  it('passes the shared checks and asks all 38 directional items', () => {
    expect(topic.items).toHaveLength(38)
    expect(checkCurriculum(cafRankEquivalenciesCurriculum, new Set(byId.keys()))).toEqual([])
    expect(new Set(steps.flatMap(askedItemIds))).toEqual(new Set(byId.keys()))
  })

  it('teaches the five specified bands once each, then a mixed stage', () => {
    expect(cafRankLessonBands.map(band => band.levels)).toEqual([[19, 18, 17, 16], [15, 14, 13, 12], [11, 10, 9, 8], [7, 6, 5], [4, 3, 2, 1]])
    expect(cafRankLessonBands.flatMap(band => band.levels).sort((a, b) => a - b)).toEqual(CAF_RANK_LEVELS.map(level => level.level))
    expect(cafRankEquivalenciesCurriculum.stages.at(-1)!.id).toBe('mixed-hierarchy')
    for (const stage of cafRankEquivalenciesCurriculum.stages) {
      expect(stage.title.length).toBeLessThanOrEqual(40)
      expect(stage.title).toMatch(/^[A-Z][a-z]*(?: (?:[A-Z][a-z]*|the|and|to|of))*$/)
      expect(stage.steps.at(-1)?.kind).toBe('checkpoint')
      expect(stage.steps.at(-2)?.kind).toBe('summary')
    }
  })

  it('uses only scored item strings as options, with the scored answer as the key', () => {
    const choices = steps.filter(step => step.kind === 'choose')
    expect(choices.length).toBe(38 + 8)
    for (const step of choices) {
      if (step.kind !== 'choose') continue
      const target = byId.get(step.itemId)!
      const sameDirection = topic.items.filter(item => item.id!.endsWith(step.itemId.slice(-15))).map(item => item.answer)
      expect(step.answer).toBe(target.answer)
      expect(step.prompt).toBe(`Which matches ${target.prompt}?`)
      expect(step.options).toHaveLength(4)
      expect(new Set(step.options).size).toBe(4)
      expect(step.options[0]).toBe(step.answer)
      for (const option of step.options) expect(sameDirection).toContain(option)
      expect(step.explain.startsWith(`${target.prompt} matches ${target.answer}.`)).toBe(true)
    }
  })

  it('sets the specified traps: Colonel/Captain, MCpl/Cpl and Basic/Trained', () => {
    const find = (id: string) => steps.find(step => step.kind === 'choose' && step.itemId === id)
    const colonel = find('caf-rank-equivalencies-item-05-rcn-to-land-air')
    expect(colonel?.kind === 'choose' && colonel.options).toContain('Army / RCAF — Captain')
    const mcpl = find('caf-rank-equivalencies-item-16-land-air-to-rcn')
    expect(mcpl?.kind === 'choose' && mcpl.options).toContain('RCN — Sailor 1st Class')
    expect(mcpl?.kind === 'choose' && mcpl.explain).toContain('appointment')
    const trained = find('caf-rank-equivalencies-item-18-land-air-to-rcn')
    expect(trained?.kind === 'choose' && trained.options).toContain('RCN — Sailor 3rd Class')
    for (const step of steps) if (step.kind === 'contrast') {
      expect(step.itemIds).toContain(step.answerItemId)
      expect(step.prompt).toBe(`Which matches ${byId.get(step.answerItemId)!.answer}?`)
    }
  })

  it('show steps restate the ladder row and add no insignia or command claim', () => {
    for (const step of steps) if (step.kind === 'show') {
      const level = CAF_RANK_LEVELS[Number(step.id.split('-').at(-1)) - 1]!
      expect(step.body).toContain(`${level.rcn} (${level.rcnAbbr})`)
      expect(step.body).toContain(`${level.army} (${level.armyAbbr})`)
      expect(step.body).toContain(`${level.rcaf} (${level.rcafAbbr})`)
      expect(step).not.toHaveProperty('visual')
    }
    expect(JSON.stringify(cafRankEquivalenciesCurriculum)).not.toMatch(/insignia|command authority|qualif/i)
  })
})
