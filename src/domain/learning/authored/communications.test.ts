import { describe, expect, it } from 'vitest'
import { seedLibrary } from '../../library/catalogSeed'
import { curriculumFor } from '../generatedCurriculum'
import { askedItemIds, checkCurriculum, type Curriculum } from '../stages'
import { NATO_SPELLINGS, natoPhoneticCurriculum } from './nato-phonetic'
import { radiotelephonyNumbersCurriculum } from './radiotelephony-numbers'

const topics = seedLibrary().topics
const cases: [string, Curriculum][] = [['nato-phonetic', natoPhoneticCurriculum], ['radiotelephony-numbers', radiotelephonyNumbersCurriculum]]

describe.each(cases)('#324 %s authored curriculum (drafted, unregistered)', (topicId, curriculum) => {
  const topic = topics.find(entry => entry.id === topicId)!
  const byId = new Map(topic.items.map(item => [item.id!, item]))
  const steps = curriculum.stages.flatMap(stage => stage.steps)

  it('is not served yet', () => {
    const served = curriculumFor(topic)!
    expect(served).not.toBe(curriculum)
    expect(served.stages.every(stage => /^lesson-\d+$/.test(stage.id))).toBe(true)
  })

  it('passes the shared checks, asks every item and follows the stage rules', () => {
    expect(checkCurriculum(curriculum, new Set(byId.keys()))).toEqual([])
    expect(new Set(steps.flatMap(askedItemIds))).toEqual(new Set(byId.keys()))
    for (const stage of curriculum.stages) {
      expect(stage.title).toMatch(/^[A-Z][a-z]*(?: (?:[A-Z][a-z]*|the|and|to|of|on|It|[A-Z]))*$/)
      expect(stage.steps.at(-1)?.kind).toBe('checkpoint')
      expect(stage.steps.at(-2)?.kind).toBe('summary')
    }
  })

  it('every item question keys the exact scored answer, answer-first, with four distinct options', () => {
    for (const step of steps) {
      if (step.kind !== 'choose' || !/^(Which code word|How is .* written)/.test(step.prompt)) continue
      const item = byId.get(step.itemId)!
      expect(step.prompt).toContain(item.prompt)
      expect(step.answer).toBe(item.answer)
      expect(step.options[0]).toBe(item.answer)
      expect(step.options).toHaveLength(4)
      expect(new Set(step.options).size).toBe(4)
    }
    for (const step of steps) if (step.kind === 'show' && step.itemId) {
      expect(step.title).toBe(`${byId.get(step.itemId)!.prompt} — ${byId.get(step.itemId)!.answer}`)
    }
  })
})

describe('#324 specific keys', () => {
  const steps = (curriculum: Curriculum) => curriculum.stages.flatMap(stage => stage.steps)
  it('NATO traps the common misspellings and spells words from the catalog list', () => {
    const a = steps(natoPhoneticCurriculum).find(step => step.id === 'letters-a-to-e-choose-a')
    expect(a?.kind === 'choose' && a.options).toContain('Alpha')
    const j = steps(natoPhoneticCurriculum).find(step => step.id === 'letters-f-to-j-choose-j')
    expect(j?.kind === 'choose' && j.options).toContain('Juliet')
    const words = topics.find(topic => topic.id === 'nato-phonetic')!.items.map(item => item.answer)
    for (const word of NATO_SPELLINGS) {
      const step = steps(natoPhoneticCurriculum).find(entry => entry.id === `spell-it-out-${word.toLowerCase()}`)
      expect(step?.kind === 'order' && step.blocks).toEqual([...word].map(letter => words[letter.charCodeAt(0) - 65]))
    }
  })

  it('Radio Numbers traps the plain English word and keeps the grouping examples to the Learn bullets', () => {
    const three = steps(radiotelephonyNumbersCurriculum).find(step => step.id === 'zero-to-three-choose-4')
    expect(three?.kind === 'choose' && three.options).toContain('THREE')
    const learn = JSON.stringify(topics.find(topic => topic.id === 'radiotelephony-numbers')!.learn)
    for (const phrase of ['seven five', 'five eight zero zero', 'one one thousand', 'one two one decimal five']) expect(learn).toContain(phrase)
  })
})
