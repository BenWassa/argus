import type { Curriculum, LessonStep } from '../stages'

/**
 * #325 SI prefix lessons. DRAFTED, NOT REGISTERED: this curriculum is not in
 * `AUTHORED` (generatedCurriculum.ts), so the app keeps serving the generated
 * SI lessons until the owner approves registration.
 *
 * Each existing scored item is power of ten -> "name (symbol)". The lessons
 * restate only the catalog answers and the topic's own Learn bullets (10³ steps
 * beyond kilo and milli, case-sensitive symbols, da, the micro sign, the 2022
 * additions). No conversion, writing-rule or reverse-recall exercise is added.
 * Authority: BIPM SI Brochure, 9th edition, Table 7, and CGPM 2022 Resolution 3.
 * Item identity: catalogSeed.ts SI_PREFIXES, positions 01–24 (10³⁰ … 10⁻³⁰).
 */
interface Prefix {
  ordinal: number
  power: string
  answer: string
  cue: string
}

interface Ask {
  ordinal: number
  /** Answer-first authoring: three wrong options, by catalog ordinal. */
  distractors: [number, number, number]
}

interface Contrast {
  items: number[]
  answer: number
  prompt: string
  explain: string
}

interface Packet {
  id: string
  title: string
  introduce: Prefix[]
  asks: Ask[]
  review: Ask[]
  contrasts: Contrast[]
  takeaway: string
  checkpoint: number[]
}

/** Exactly the catalog strings, in catalog order. Audited against seedLibrary(). */
export const SI_PREFIX_KEY: readonly { ordinal: number; power: string; answer: string }[] = [
  ['10³⁰', 'quetta (Q)'], ['10²⁷', 'ronna (R)'], ['10²⁴', 'yotta (Y)'], ['10²¹', 'zetta (Z)'],
  ['10¹⁸', 'exa (E)'], ['10¹⁵', 'peta (P)'], ['10¹²', 'tera (T)'], ['10⁹', 'giga (G)'],
  ['10⁶', 'mega (M)'], ['10³', 'kilo (k)'], ['10²', 'hecto (h)'], ['10¹', 'deca (da)'],
  ['10⁻¹', 'deci (d)'], ['10⁻²', 'centi (c)'], ['10⁻³', 'milli (m)'], ['10⁻⁶', 'micro (µ)'],
  ['10⁻⁹', 'nano (n)'], ['10⁻¹²', 'pico (p)'], ['10⁻¹⁵', 'femto (f)'], ['10⁻¹⁸', 'atto (a)'],
  ['10⁻²¹', 'zepto (z)'], ['10⁻²⁴', 'yocto (y)'], ['10⁻²⁷', 'ronto (r)'], ['10⁻³⁰', 'quecto (q)'],
].map(([power, answer], index) => ({ ordinal: index + 1, power, answer }))

const key = (ordinal: number) => SI_PREFIX_KEY[ordinal - 1]!
const prefix = (ordinal: number, cue: string): Prefix => ({ ...key(ordinal), cue })
const ask = (ordinal: number, ...distractors: [number, number, number]): Ask => ({ ordinal, distractors })

const PACKETS: readonly Packet[] = [
  {
    id: 'everyday-anchors', title: 'Everyday Anchors',
    introduce: [
      prefix(10, 'Kilo is 10³. Its symbol is lower-case k: one of three multiples that are not capitals.'),
      prefix(9, 'Mega is 10⁶, capital M. Capital M is mega; lower-case m is milli.'),
      prefix(15, 'Milli is 10⁻³, lower-case m. Sub-multiples use lower case.'),
      prefix(16, 'Micro is 10⁻⁶. Its symbol is µ, the micro sign, not a Latin u.'),
    ],
    asks: [ask(10, 9, 15, 16), ask(9, 15, 10, 16), ask(15, 9, 16, 10), ask(16, 15, 9, 10)],
    review: [],
    contrasts: [
      { items: [9, 15], answer: 9, prompt: 'Which power is mega (M)?', explain: 'Capital M is mega, 10⁶; lower-case m is milli, 10⁻³.' },
      { items: [15, 16], answer: 16, prompt: 'Which power is micro (µ)?', explain: 'Micro (µ) is 10⁻⁶, one 10³ step below milli (m) at 10⁻³.' },
    ],
    takeaway: 'Symbols are case-sensitive: M (mega) is not m (milli).',
    checkpoint: [10, 9, 15, 16],
  },
  {
    id: 'increasing-magnitudes', title: 'Increasing Magnitudes',
    introduce: [
      prefix(8, 'Giga is 10⁹, capital G: one 10³ step above mega.'),
      prefix(7, 'Tera is 10¹², capital T.'),
      prefix(6, 'Peta is 10¹⁵, capital P.'),
      prefix(5, 'Exa is 10¹⁸, capital E.'),
    ],
    asks: [ask(8, 7, 9, 6), ask(7, 8, 6, 5), ask(6, 5, 7, 8), ask(5, 6, 7, 8)],
    review: [ask(9, 8, 15, 10), ask(10, 9, 8, 15)],
    contrasts: [
      { items: [8, 7], answer: 7, prompt: 'Which power is tera (T)?', explain: 'Tera (T) is 10¹², one 10³ step above giga (G) at 10⁹.' },
      { items: [6, 5], answer: 5, prompt: 'Which power is exa (E)?', explain: 'Exa (E) is 10¹⁸, one 10³ step above peta (P) at 10¹⁵.' },
    ],
    takeaway: 'Above kilo, each prefix is 10³ larger: kilo, mega, giga, tera, peta, exa.',
    checkpoint: [8, 7, 6, 5, 9],
  },
  {
    id: 'largest-multiples', title: 'Largest Multiples',
    introduce: [
      prefix(4, 'Zetta is 10²¹, capital Z.'),
      prefix(3, 'Yotta is 10²⁴, capital Y.'),
      prefix(2, 'Ronna is 10²⁷, capital R. It was added in 2022.'),
      prefix(1, 'Quetta is 10³⁰, capital Q. It was added in 2022 and is the largest prefix.'),
    ],
    asks: [ask(4, 3, 5, 2), ask(3, 4, 2, 1), ask(2, 1, 3, 4), ask(1, 2, 3, 4)],
    review: [ask(5, 4, 6, 7), ask(7, 8, 6, 5)],
    contrasts: [
      { items: [1, 2], answer: 1, prompt: 'Which power is quetta (Q)?', explain: 'Quetta (Q) is 10³⁰; ronna (R) is 10²⁷. Both were added in 2022.' },
      { items: [3, 4], answer: 3, prompt: 'Which power is yotta (Y)?', explain: 'Yotta (Y) is 10²⁴; zetta (Z) is 10²¹.' },
    ],
    takeaway: 'Ronna and quetta, added in 2022, extend the 10³ steps to 10³⁰.',
    checkpoint: [4, 3, 2, 1, 5],
  },
  {
    id: 'small-submultiples', title: 'Small Submultiples',
    introduce: [
      prefix(17, 'Nano is 10⁻⁹, lower-case n: one 10³ step below micro.'),
      prefix(18, 'Pico is 10⁻¹², lower-case p. Capital P is peta, 10¹⁵.'),
      prefix(19, 'Femto is 10⁻¹⁵, lower-case f.'),
      prefix(20, 'Atto is 10⁻¹⁸, lower-case a.'),
    ],
    asks: [ask(17, 18, 16, 19), ask(18, 6, 17, 19), ask(19, 20, 18, 17), ask(20, 19, 5, 18)],
    review: [ask(16, 17, 15, 9), ask(1, 24, 2, 3)],
    contrasts: [
      { items: [18, 6], answer: 18, prompt: 'Which power is pico (p)?', explain: 'Lower-case p is pico, 10⁻¹²; capital P is peta, 10¹⁵.' },
      { items: [19, 20], answer: 20, prompt: 'Which power is atto (a)?', explain: 'Atto (a) is 10⁻¹⁸, one 10³ step below femto (f) at 10⁻¹⁵.' },
    ],
    takeaway: 'Below milli, each prefix is 10³ smaller: milli, micro, nano, pico, femto, atto.',
    checkpoint: [17, 18, 19, 20, 6],
  },
  {
    id: 'smallest-submultiples', title: 'Smallest Submultiples',
    introduce: [
      prefix(21, 'Zepto is 10⁻²¹, lower-case z.'),
      prefix(22, 'Yocto is 10⁻²⁴, lower-case y.'),
      prefix(23, 'Ronto is 10⁻²⁷, lower-case r. It was added in 2022.'),
      prefix(24, 'Quecto is 10⁻³⁰, lower-case q. It was added in 2022 and is the smallest prefix.'),
    ],
    asks: [ask(21, 22, 20, 4), ask(22, 21, 3, 23), ask(23, 2, 24, 22), ask(24, 1, 23, 22)],
    review: [ask(18, 6, 17, 19), ask(20, 19, 21, 18)],
    contrasts: [
      { items: [24, 1], answer: 24, prompt: 'Which power is quecto (q)?', explain: 'Lower-case q is quecto, 10⁻³⁰; capital Q is quetta, 10³⁰.' },
      { items: [23, 2], answer: 23, prompt: 'Which power is ronto (r)?', explain: 'Lower-case r is ronto, 10⁻²⁷; capital R is ronna, 10²⁷.' },
    ],
    takeaway: 'Each 2022 pair mirrors its multiple: R and r, Q and q. Case decides the direction.',
    checkpoint: [21, 22, 23, 24, 1],
  },
  {
    id: 'near-the-base', title: 'Near the Base',
    introduce: [
      prefix(12, 'Deca is 10¹. Its symbol da is the only one with two letters.'),
      prefix(11, 'Hecto is 10², lower-case h.'),
      prefix(13, 'Deci is 10⁻¹, lower-case d.'),
      prefix(14, 'Centi is 10⁻², lower-case c.'),
    ],
    asks: [ask(12, 13, 11, 14), ask(11, 12, 14, 10), ask(13, 12, 14, 15), ask(14, 11, 13, 15)],
    review: [ask(10, 11, 9, 15), ask(15, 14, 13, 16)],
    contrasts: [
      { items: [12, 13], answer: 12, prompt: 'Which power is deca (da)?', explain: 'Deca (da) is 10¹; deci (d) is 10⁻¹.' },
      { items: [11, 14], answer: 14, prompt: 'Which power is centi (c)?', explain: 'Centi (c) is 10⁻²; hecto (h) is 10².' },
    ],
    takeaway: 'Between kilo and milli, prefixes step by one power: hecto, deca, deci, centi.',
    checkpoint: [12, 11, 13, 14, 10],
  },
  {
    id: 'mixed-magnitudes', title: 'Mixed Magnitudes',
    introduce: [],
    asks: [
      ask(9, 15, 8, 10), ask(15, 9, 16, 14), ask(6, 18, 5, 7), ask(18, 6, 17, 19),
      ask(1, 24, 2, 3), ask(24, 1, 23, 22), ask(12, 13, 11, 10), ask(16, 15, 17, 9),
    ],
    review: [],
    contrasts: [
      { items: [9, 15, 16], answer: 16, prompt: 'Which power is micro (µ)?', explain: 'Micro (µ) is 10⁻⁶; mega (M) is 10⁶ and milli (m) is 10⁻³.' },
    ],
    takeaway: 'Read the case first: capitals are multiples except da, h and k.',
    checkpoint: [9, 15, 6, 18, 1, 24, 12, 13, 16, 2, 23, 14],
  },
]

const itemId = (ordinal: number) => `si-prefixes-item-${String(ordinal).padStart(2, '0')}`
const explanations = new Map(PACKETS.flatMap(packet => packet.introduce).map(entry => [entry.ordinal, entry.cue] as const))

function choose(stage: string, kind: 'choose' | 'review' | 'mix', item: Ask): LessonStep {
  const target = key(item.ordinal)
  const options = [target.answer, ...item.distractors.map(ordinal => key(ordinal).answer)]
  return {
    id: `${stage}-${kind}-${item.ordinal}`, kind: 'choose', itemId: itemId(item.ordinal),
    prompt: `Which prefix is ${target.power}?`,
    options, answer: target.answer,
    explain: `${target.power} is ${target.answer}. ${explanations.get(item.ordinal) ?? ''}`.trim(),
  }
}

export const siPrefixesLessonKey = PACKETS

export const siPrefixesCurriculum: Curriculum = {
  stages: PACKETS.map(packet => {
    const steps: LessonStep[] = []
    for (const entry of packet.introduce) steps.push({
      id: `${packet.id}-show-${entry.ordinal}`, kind: 'show', itemId: itemId(entry.ordinal),
      title: `${entry.power} — ${entry.answer}`, body: entry.cue,
    })
    const mix = packet.introduce.length === 0
    for (const item of packet.asks) steps.push(choose(packet.id, mix ? 'mix' : 'choose', item))
    for (const item of packet.review) steps.push(choose(packet.id, 'review', item))
    for (const contrast of packet.contrasts) steps.push({
      id: `${packet.id}-contrast-${contrast.answer}`, kind: 'contrast',
      itemIds: contrast.items.map(itemId), answerItemId: itemId(contrast.answer),
      prompt: contrast.prompt, explain: contrast.explain,
    })
    steps.push({ id: `${packet.id}-summary`, kind: 'summary', text: packet.takeaway })
    steps.push({ id: `${packet.id}-checkpoint`, kind: 'checkpoint', itemIds: packet.checkpoint.map(itemId) })
    return { id: packet.id, title: packet.title, steps }
  }),
}
