import type { Curriculum, LessonStep } from '../stages'
import { RADIOTELEPHONY_NUMBERS } from '../../library/catalogSeed'

/**
 * #324 Radio Numbers lessons, ported from draft PR #332 to the current lesson
 * rules. DRAFTED, NOT REGISTERED: not in `AUTHORED`, so the generated lessons
 * stay in use until the owner approves registration.
 *
 * The 13 spoken forms are read from the catalog (ISED RIC-22 §4.3, printed
 * spelling and hyphenation). The "Digits on Air" stage restates the topic's own
 * Learn bullets on grouping (75, 5,800, 11,000, 121.5) as written practice; it
 * adds no Test item and claims nothing about hearing or saying the forms.
 */
const FORMS = RADIOTELEPHONY_NUMBERS.map(([token, spoken], index) => ({ token, spoken, ordinal: index + 1 }))
type Form = typeof FORMS[number]
const at = (token: string): Form => FORMS.find(entry => entry.token === token)!
const itemId = (entry: Form) => `radiotelephony-numbers-item-${String(entry.ordinal).padStart(2, '0')}`

/** The ordinary English word, where it differs from the printed radio form: the usual slip. */
const PLAIN: Record<string, string> = {
  '0': 'ZERO', '1': 'ONE', '2': 'TWO', '3': 'THREE', '4': 'FOUR', '5': 'FIVE',
  '7': 'SEVEN', '8': 'EIGHT', '9': 'NINE', Decimal: 'DECIMAL', Hundred: 'HUNDRED', Thousand: 'THOUSAND',
}

function choose(stage: string, entry: Form, packet: readonly Form[], kind = 'choose'): LessonStep {
  const others = packet.filter(other => other.token !== entry.token).map(other => other.spoken)
  // Fill from the nearest other forms when the packet is short (SIX has no plain-English slip).
  const nearest = FORMS.filter(other => other.token !== entry.token)
    .sort((a, b) => Math.abs(a.ordinal - entry.ordinal) - Math.abs(b.ordinal - entry.ordinal) || a.ordinal - b.ordinal)
    .map(other => other.spoken)
  const options = [...new Set([entry.spoken, ...(PLAIN[entry.token] ? [PLAIN[entry.token]!] : []), ...others, ...nearest])].slice(0, 4)
  return {
    id: `${stage}-${kind}-${entry.ordinal}`, kind: 'choose', itemId: itemId(entry),
    prompt: `How is ${entry.token} written for radio?`, options, answer: entry.spoken,
    explain: `RIC-22 prints ${entry.token} as ${entry.spoken}.`,
  }
}

const PACKETS = [
  { id: 'zero-to-three', title: 'Zero to Three', tokens: ['0', '1', '2', '3'], review: [] as string[], takeaway: 'ZE-RO, WUN, TOO, TREE: fixed forms, not ordinary spellings.' },
  { id: 'four-to-six', title: 'Four to Six', tokens: ['4', '5', '6'], review: ['3', '0'], takeaway: 'FOW-er, FIFE, SIX. Five is FIFE.' },
  { id: 'seven-to-nine', title: 'Seven to Nine', tokens: ['7', '8', '9'], review: ['5', '3'], takeaway: 'SEV-en, AIT, NIN-er.' },
  { id: 'number-markers', title: 'Number Markers', tokens: ['Decimal', 'Hundred', 'Thousand'], review: ['9', '4'], takeaway: 'DAY-SEE-MAL, HUN-dred and TOU-SAND mark the decimal point, hundreds and thousands.' },
]

export const radiotelephonyNumbersCurriculum: Curriculum = {
  stages: [
    ...PACKETS.map(packet => {
      const entries = packet.tokens.map(at)
      const steps: LessonStep[] = entries.map(entry => ({
        id: `${packet.id}-show-${entry.ordinal}`, kind: 'show', itemId: itemId(entry),
        title: `${entry.token} — ${entry.spoken}`, body: `RIC-22 prints ${entry.token} as ${entry.spoken}.`,
      }))
      for (const entry of entries) steps.push(choose(packet.id, entry, entries))
      for (const token of packet.review) steps.push(choose(packet.id, at(token), [at(token), ...entries], 'review'))
      steps.push({ id: `${packet.id}-summary`, kind: 'summary', text: packet.takeaway })
      steps.push({ id: `${packet.id}-checkpoint`, kind: 'checkpoint', itemIds: [...entries, ...packet.review.map(at)].map(itemId) })
      return { id: packet.id, title: packet.title, steps }
    }),
    {
      id: 'digits-on-air', title: 'Digits on Air',
      steps: [
        {
          id: 'digits-on-air-show', kind: 'show', title: 'Say digits separately',
          body: 'Except whole thousands, say digits separately: 75 is “seven five”; 5,800 is “five eight zero zero”. Whole thousands: digits then “thousand”; 11,000 is “one one thousand”. Use “decimal”: 121.5 is “one two one decimal five”.',
        },
        {
          id: 'digits-on-air-75', kind: 'choose', itemId: itemId(at('7')),
          prompt: 'How is 75 said on air?', options: ['seven five', 'seventy-five', 'seven zero five', 'seven fife hundred'],
          answer: 'seven five', explain: 'Except whole thousands, digits are said separately: 75 is “seven five”.',
        },
        {
          id: 'digits-on-air-5800', kind: 'choose', itemId: itemId(at('Hundred')),
          prompt: 'How is 5,800 said on air?', options: ['five eight zero zero', 'five thousand eight hundred', 'fifty-eight hundred', 'five eight hundred'],
          answer: 'five eight zero zero', explain: '5,800 is not a whole thousand, so each digit is said: “five eight zero zero”.',
        },
        {
          id: 'digits-on-air-11000', kind: 'complete', itemId: itemId(at('Thousand')),
          before: '11,000 is said “one one', after: '”.', options: ['thousand', 'zero zero zero', 'hundred', 'decimal'],
          answer: 'thousand', explain: 'Whole thousands are said as the digits, then “thousand”: “one one thousand”.',
        },
        {
          id: 'digits-on-air-1215', kind: 'complete', itemId: itemId(at('Decimal')),
          before: '121.5 is said “one two one', after: 'five”.', options: ['decimal', 'point', 'thousand', 'and'],
          answer: 'decimal', explain: 'Use “decimal”: 121.5 is “one two one decimal five”.',
        },
        { id: 'digits-on-air-summary', kind: 'summary', text: 'Digits separately, “thousand” for whole thousands, “decimal” for the point. Grouping is practice, not scored.' },
        { id: 'digits-on-air-checkpoint', kind: 'checkpoint', itemIds: ['3', '5', '9', 'Decimal', 'Thousand'].map(token => itemId(at(token))) },
      ],
    },
  ],
}
