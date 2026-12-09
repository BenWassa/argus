import { describe, expect, it } from 'vitest'
import type { MorseLetter } from '../code'
import {
  newMorseRecognition, recognitionPriority, recordRecognitionOutcome, selectRecognitionLetter,
  type MorseRecognition, type RecognitionStream,
} from './progress'

/** #279 Slice 3: closed-loop review of the live MC4 store. Each simulated
 * learner answers through selectRecognitionLetter → recordRecognitionOutcome,
 * exactly as LetterPracticeRun does, so priority reflects the real record. */

function seeded(seed: number): () => number {
  let state = seed >>> 0
  return () => { state = (1664525 * state + 1013904223) >>> 0; return state / 0x1_0000_0000 }
}

type Learner = (glyph: MorseLetter, draw: number) => { correct: boolean; elapsedMs: number | null }

function run(stream: RecognitionStream, roster: readonly MorseLetter[], learner: Learner, prompts: number, seed = 7) {
  const rng = seeded(seed)
  let state: MorseRecognition = newMorseRecognition()
  const recent: MorseLetter[] = []
  const counts = new Map<MorseLetter, number>(roster.map(glyph => [glyph, 0]))
  const late = new Map<MorseLetter, number>(roster.map(glyph => [glyph, 0]))
  for (let draw = 0; draw < prompts; draw += 1) {
    const selected = selectRecognitionLetter(state, stream, roster, { rng, recent: recent.slice(-2) })
    const glyph = selected.letter!
    state = selected.progress
    const answer = learner(glyph, draw)
    state = recordRecognitionOutcome(state, stream, glyph, answer.correct, {
      independent: true, choices: 4, presentedSequence: state.streams[stream]!.sequence, elapsedMs: answer.elapsedMs,
    })
    recent.push(glyph)
    counts.set(glyph, counts.get(glyph)! + 1)
    if (draw >= prompts / 2) late.set(glyph, late.get(glyph)! + 1)
  }
  return { state, counts, late }
}

const ROSTER: MorseLetter[] = ['E', 'T', 'A', 'N', 'I', 'M', 'Y', 'K']

describe('#279 Slice 3 adaptive speed weighting against the live store', () => {
  it('slow-but-correct E is asked a little more than fluent letters; fast-but-wrong Y dominates', () => {
    const learner: Learner = glyph =>
      glyph === 'E' ? { correct: true, elapsedMs: 9500 } :
      glyph === 'Y' ? { correct: false, elapsedMs: 700 } :
      { correct: true, elapsedMs: 900 }
    const { state, late } = run('read/speed', ROSTER, learner, 400)

    const e = recognitionPriority(state, 'read/speed', 'E')
    const y = recognitionPriority(state, 'read/speed', 'Y')
    const fluent = recognitionPriority(state, 'read/speed', 'T')
    expect(y).toBe(10)
    expect(e).toBeGreaterThan(fluent)
    expect(e / fluent).toBeLessThanOrEqual(1.5 + 1e-9)
    expect(y).toBeGreaterThan(e * 5)

    const fluentLate = (['T', 'A', 'N', 'I', 'M', 'K'] as const).map(glyph => late.get(glyph)!)
    const meanFluent = fluentLate.reduce((sum, value) => sum + value, 0) / fluentLate.length
    expect(late.get('Y')!).toBeGreaterThan(late.get('E')!)
    expect(late.get('E')!).toBeGreaterThanOrEqual(meanFluent)
    // 1-in-4 oldest-coverage draws keep every letter in play.
    for (const value of fluentLate) expect(value).toBeGreaterThan(0)
  })

  it('a wrong answer outranks any amount of slowness: errors stay primary', () => {
    const learner: Learner = glyph =>
      glyph === 'E' ? { correct: true, elapsedMs: 300_000 } :
      glyph === 'Y' ? { correct: false, elapsedMs: 200 } :
      { correct: true, elapsedMs: 1200 }
    const { state } = run('read/speed', ROSTER, learner, 200, 11)
    // 5 minutes ≡ 10 s: the saturated E contributes the same as a 10 s answer.
    expect(state.streams['read/speed']!.characters.E!.recentCorrectMs.every(ms => ms === 10_000)).toBe(true)
    expect(recognitionPriority(state, 'read/speed', 'Y')).toBeGreaterThan(recognitionPriority(state, 'read/speed', 'E'))
  })

  it('unknown speed is unbiased: fewer than three timings leave priority accuracy-only', () => {
    let state = newMorseRecognition()
    const stream: RecognitionStream = 'read/speed'
    for (let index = 0; index < 2; index += 1) {
      state = selectRecognitionLetter(state, stream, ['E'], { rng: seeded(index) }).progress
      state = recordRecognitionOutcome(state, stream, 'E', true, {
        independent: true, choices: 4, presentedSequence: state.streams[stream]!.sequence, elapsedMs: 9900,
      })
    }
    const practice: RecognitionStream = 'read/practice'
    let plain = newMorseRecognition()
    for (let index = 0; index < 2; index += 1) {
      plain = selectRecognitionLetter(plain, practice, ['E'], { rng: seeded(index) }).progress
      plain = recordRecognitionOutcome(plain, practice, 'E', true, {
        independent: true, choices: 4, presentedSequence: plain.streams[practice]!.sequence,
      })
    }
    expect(recognitionPriority(state, stream, 'E')).toBe(recognitionPriority(plain, practice, 'E'))
  })

  it('never repeats a glyph back-to-back and invalid (null) timings never count as slow', () => {
    const learner: Learner = (_glyph, draw) => ({ correct: true, elapsedMs: draw % 2 ? null : 800 })
    const rng = seeded(3)
    let state = newMorseRecognition()
    const asked: MorseLetter[] = []
    for (let draw = 0; draw < 120; draw += 1) {
      const selected = selectRecognitionLetter(state, 'listen/speed@12', ROSTER, { rng, recent: asked.slice(-2) })
      state = selected.progress
      const glyph = selected.letter!
      const answer = learner(glyph, draw)
      state = recordRecognitionOutcome(state, 'listen/speed@12', glyph, answer.correct, {
        independent: true, choices: 4, presentedSequence: state.streams['listen/speed@12']!.sequence, elapsedMs: answer.elapsedMs,
      })
      asked.push(glyph)
    }
    expect(asked.every((glyph, index) => !index || glyph !== asked[index - 1])).toBe(true)
    for (const glyph of ROSTER) {
      const samples = state.streams['listen/speed@12']!.characters[glyph]?.recentCorrectMs ?? []
      expect(samples.every(ms => ms === 800)).toBe(true)
    }
    // Read is untouched by Listen answers.
    expect(state.streams['read/speed']).toBeUndefined()
  })
})
