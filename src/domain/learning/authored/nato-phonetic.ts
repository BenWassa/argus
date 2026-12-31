import type { Curriculum, LessonStep } from '../stages'
import { NATO } from '../../library/catalogSeed'

/**
 * #324 NATO Alphabet lessons, ported from draft PR #332 to the current lesson
 * rules. DRAFTED, NOT REGISTERED: not in `AUTHORED`, so the generated lessons
 * stay in use until the owner approves registration.
 *
 * Every code word is read from the catalog's NATO list. Lessons restate the
 * topic's own overview: one standard code word per letter, official spellings
 * Alfa and Juliett, so letters are distinguished in voice communication. The
 * spelling exercises are written only; no pronunciation or listening claim.
 */
const LETTERS = NATO.map((word, index) => ({ letter: String.fromCharCode(65 + index), word, ordinal: index + 1 }))
type Letter = typeof LETTERS[number]
const at = (letter: string): Letter => LETTERS[letter.charCodeAt(0) - 65]!
const itemId = (entry: Letter) => `nato-phonetic-item-${String(entry.ordinal).padStart(2, '0')}`

/** Common misspellings the topic warns about by naming the official forms. */
const MISSPELLINGS: Record<string, string> = { A: 'Alpha', J: 'Juliet' }

function note(entry: Letter): string {
  if (entry.letter === 'A') return 'The official spelling is Alfa, with an f.'
  if (entry.letter === 'J') return 'The official spelling is Juliett, with two t’s.'
  return `${entry.letter} is ${entry.word}.`
}

function choose(stage: string, entry: Letter, packet: readonly Letter[], kind = 'choose'): LessonStep {
  const others = packet.filter(other => other.letter !== entry.letter).map(other => other.word)
  const options = [entry.word, ...(MISSPELLINGS[entry.letter] ? [MISSPELLINGS[entry.letter]!] : []), ...others].slice(0, 4)
  return {
    id: `${stage}-${kind}-${entry.letter.toLowerCase()}`, kind: 'choose', itemId: itemId(entry),
    prompt: `Which code word is ${entry.letter}?`, options, answer: entry.word,
    explain: `${entry.letter} is ${entry.word}.${MISSPELLINGS[entry.letter] ? ` ${note(entry)}` : ''}`,
  }
}

const PACKETS = [
  { id: 'letters-a-to-e', title: 'Letters A to E', letters: 'ABCDE', review: '' },
  { id: 'letters-f-to-j', title: 'Letters F to J', letters: 'FGHIJ', review: 'AD' },
  { id: 'letters-k-to-n', title: 'Letters K to N', letters: 'KLMN', review: 'JG' },
  { id: 'letters-o-to-r', title: 'Letters O to R', letters: 'OPQR', review: 'MK' },
  { id: 'letters-s-to-v', title: 'Letters S to V', letters: 'STUV', review: 'QP' },
  { id: 'letters-w-to-z', title: 'Letters W to Z', letters: 'WXYZ', review: 'UV' },
] as const

/** Written spelling: each word uses distinct letters so the order blocks stay distinct. */
export const NATO_SPELLINGS = ['MAP', 'RADIO', 'WINDY', 'QUICK', 'FOX', 'JUMP'] as const

export const natoPhoneticCurriculum: Curriculum = {
  stages: [
    ...PACKETS.map(packet => {
      const entries = [...packet.letters].map(at)
      const steps: LessonStep[] = entries.map(entry => ({
        id: `${packet.id}-show-${entry.letter.toLowerCase()}`, kind: 'show', itemId: itemId(entry),
        title: `${entry.letter} — ${entry.word}`, body: note(entry),
      }))
      for (const entry of entries) steps.push(choose(packet.id, entry, entries))
      for (const letter of packet.review) steps.push(choose(packet.id, at(letter), [at(letter), ...entries], 'review'))
      steps.push({ id: `${packet.id}-summary`, kind: 'summary', text: packet.id === 'letters-a-to-e' ? 'One code word per letter. Write Alfa with an f.' : `${entries[0]!.letter} to ${entries.at(-1)!.letter}: ${entries.map(entry => entry.word).join(', ')}.` })
      steps.push({ id: `${packet.id}-checkpoint`, kind: 'checkpoint', itemIds: [...entries, ...[...packet.review].map(at)].map(itemId) })
      return { id: packet.id, title: packet.title, steps }
    }),
    {
      id: 'spell-it-out', title: 'Spell It Out',
      steps: [
        ...NATO_SPELLINGS.map((word): LessonStep => ({
          id: `spell-it-out-${word.toLowerCase()}`, kind: 'order', itemId: itemId(at(word[0]!)),
          prompt: `Spell ${word} in code words.`,
          blocks: [...word].map(letter => at(letter).word),
          explain: `${word} is ${[...word].map(letter => at(letter).word).join(' ')}.`,
        })),
        { id: 'spell-it-out-summary', kind: 'summary', text: 'Code words keep letters distinct when they are spoken. Written practice only.' },
        { id: 'spell-it-out-checkpoint', kind: 'checkpoint', itemIds: [...'AJXWQYIE'].map(letter => itemId(at(letter))) },
      ],
    },
  ],
}
