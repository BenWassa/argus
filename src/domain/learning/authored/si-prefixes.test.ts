import { describe, expect, it } from 'vitest'
import { seedLibrary } from '../../library/catalogSeed'
import { curriculumFor } from '../generatedCurriculum'
import { askedItemIds, checkCurriculum } from '../stages'
import { SI_PREFIX_KEY, siPrefixesCurriculum, siPrefixesLessonKey } from './si-prefixes'

const topic = seedLibrary().topics.find(entry => entry.id === 'si-prefixes')!
const byId = new Map(topic.items.map(item => [item.id!, item]))
const steps = siPrefixesCurriculum.stages.flatMap(stage => stage.steps)

/** Independent of the lesson data: the BIPM exponents in catalog order. */
const BIPM_EXPONENTS = [30, 27, 24, 21, 18, 15, 12, 9, 6, 3, 2, 1, -1, -2, -3, -6, -9, -12, -15, -18, -21, -24, -27, -30]
const SUPERSCRIPT: Record<string, string> = { '⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-' }
const exponent = (power: string) => Number([...power.slice(2)].map(char => SUPERSCRIPT[char]).join(''))

describe('#325 SI prefixes authored curriculum (drafted, unregistered)', () => {
  it('is not served yet: the topic keeps its generated lessons until the owner registers it', () => {
    const served = curriculumFor(topic)!
    expect(served).not.toBe(siPrefixesCurriculum)
    expect(served.stages.every(stage => /^lesson-\d+$/.test(stage.id))).toBe(true)
  })

  it('passes the shared curriculum checks and asks all 24 scored items', () => {
    expect(topic.items).toHaveLength(24)
    expect(checkCurriculum(siPrefixesCurriculum, new Set(byId.keys()))).toEqual([])
    expect(new Set(steps.flatMap(askedItemIds))).toEqual(new Set(byId.keys()))
  })

  it('uses the seven specified stages with readable ids and short title-case titles', () => {
    expect(siPrefixesCurriculum.stages.map(stage => stage.id)).toEqual([
      'everyday-anchors', 'increasing-magnitudes', 'largest-multiples', 'small-submultiples',
      'smallest-submultiples', 'near-the-base', 'mixed-magnitudes',
    ])
    for (const stage of siPrefixesCurriculum.stages) {
      expect(stage.title.length).toBeLessThanOrEqual(40)
      expect(stage.title).toMatch(/^[A-Z][a-z]*(?: (?:[A-Z][a-z]*|the|and|of))*$/)
      expect(stage.steps.at(-1)?.kind).toBe('checkpoint')
      expect(stage.steps.at(-2)?.kind).toBe('summary')
    }
  })

  it('introduces each prefix exactly once, four per stage, in the spec packets', () => {
    const introduced = siPrefixesLessonKey.map(packet => packet.introduce.map(entry => entry.answer.split(' ')[0]))
    expect(introduced).toEqual([
      ['kilo', 'mega', 'milli', 'micro'], ['giga', 'tera', 'peta', 'exa'],
      ['zetta', 'yotta', 'ronna', 'quetta'], ['nano', 'pico', 'femto', 'atto'],
      ['zepto', 'yocto', 'ronto', 'quecto'], ['deca', 'hecto', 'deci', 'centi'], [],
    ])
  })

  it('matches the catalog strings exactly and the BIPM exponents', () => {
    for (const entry of SI_PREFIX_KEY) {
      const id = `si-prefixes-item-${String(entry.ordinal).padStart(2, '0')}`
      expect(byId.get(id)).toMatchObject({ prompt: entry.power, answer: entry.answer })
      expect(exponent(entry.power)).toBe(BIPM_EXPONENTS[entry.ordinal - 1])
    }
    // The micro SIGN (U+00B5), as in the catalog, never Greek small mu (U+03BC).
    const micro = byId.get('si-prefixes-item-16')!.answer
    expect(micro.codePointAt(micro.indexOf('(') + 1)).toBe(0x00B5)
    expect(JSON.stringify(siPrefixesCurriculum)).not.toContain('μ')
  })

  it('every choice has four distinct catalog answers, one correct, and the right key', () => {
    const answers = new Set(SI_PREFIX_KEY.map(entry => entry.answer))
    const choices = steps.filter(step => step.kind === 'choose')
    expect(choices.length).toBeGreaterThanOrEqual(30)
    for (const step of choices) {
      if (step.kind !== 'choose') continue
      expect(step.options).toHaveLength(4)
      expect(new Set(step.options).size).toBe(4)
      expect(step.options[0]).toBe(step.answer)
      expect(step.answer).toBe(byId.get(step.itemId)!.answer)
      expect(step.prompt).toContain(byId.get(step.itemId)!.prompt)
      for (const option of step.options) expect(answers.has(option)).toBe(true)
      expect(step.explain.startsWith(`${byId.get(step.itemId)!.prompt} is ${step.answer}.`)).toBe(true)
    }
  })

  it('contrasts the case pairs the topic warns about, and explanations agree with the key', () => {
    const contrasts = steps.filter(step => step.kind === 'contrast')
    const pairs = contrasts.map(step => step.kind === 'contrast' ? [...step.itemIds].sort().join('+') : '')
    for (const [a, b] of [['09', '15'], ['06', '18'], ['01', '24'], ['02', '23'], ['12', '13']]) {
      expect(pairs).toContain(`si-prefixes-item-${a}+si-prefixes-item-${b}`)
    }
    for (const step of contrasts) {
      if (step.kind !== 'contrast') continue
      expect(step.itemIds).toContain(step.answerItemId)
      const answer = byId.get(step.answerItemId)!
      expect(step.prompt).toContain(answer.answer)
      expect(step.explain).toContain(answer.prompt)
    }
  })

  it('every show cue states its own power and symbol', () => {
    for (const packet of siPrefixesLessonKey) for (const entry of packet.introduce) {
      expect(entry.cue).toContain(entry.power)
      const symbol = entry.answer.slice(entry.answer.indexOf('(') + 1, -1)
      expect(entry.cue).toContain(symbol)
    }
  })
})
