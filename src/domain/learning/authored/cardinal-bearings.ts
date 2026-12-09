import type { Curriculum, LessonStep } from '../stages'
import type { Visual } from '../../visual/visual'

/**
 * #323 Compass Bearings lessons. DRAFTED, NOT REGISTERED: not in `AUTHORED`
 * (generatedCurriculum.ts), so the generated lessons stay in use until the
 * owner approves registration.
 *
 * The eight scored items are compass point → clockwise bearing from north,
 * north as 0°. Lessons restate the topic's own overview (clockwise from north,
 * 45° spacing, 360° is the same direction as 0° but outside the eight values)
 * and draw each point with the existing `angle-dial` figure at that bearing.
 * The test checks every degree and every dial against the scored answers.
 * Reading a dial back to a point name is formative only; it adds no Test item.
 */
export const COMPASS_POINTS = [
  { ordinal: 1, name: 'North', degrees: 0 },
  { ordinal: 2, name: 'Northeast', degrees: 45 },
  { ordinal: 3, name: 'East', degrees: 90 },
  { ordinal: 4, name: 'Southeast', degrees: 135 },
  { ordinal: 5, name: 'South', degrees: 180 },
  { ordinal: 6, name: 'Southwest', degrees: 225 },
  { ordinal: 7, name: 'West', degrees: 270 },
  { ordinal: 8, name: 'Northwest', degrees: 315 },
] as const

type Point = typeof COMPASS_POINTS[number]
const point = (name: Point['name']): Point => COMPASS_POINTS.find(entry => entry.name === name)!
const itemId = (entry: Point) => `cardinal-bearings-item-${String(entry.ordinal).padStart(2, '0')}`
const deg = (entry: Point) => `${entry.degrees}°`

function dial(entry: Point, labelled: boolean): Visual {
  return {
    source: { kind: 'figure', figure: { kind: 'angle-dial', quadrantGuides: true, arc: entry.degrees > 0, pointers: [{ bearing: entry.degrees }] } },
    alt: labelled
      ? `Compass dial with one ray at ${deg(entry)}, ${entry.name.toLowerCase()}, measured clockwise from north.`
      : `Compass dial with one ray at ${deg(entry)}, measured clockwise from north.`,
  }
}

/** Neighbours on the rose and the opposite point: the usual slips. */
function nearby(entry: Point): Point[] {
  const at = (offset: number) => COMPASS_POINTS[(entry.ordinal - 1 + offset + 8) % 8]!
  return [at(4), at(2), at(-2)]
}

function show(stage: string, entry: Point, cue: string): LessonStep {
  return {
    id: `${stage}-show-${entry.ordinal}`, kind: 'show', itemId: itemId(entry),
    title: `${entry.name} — ${deg(entry)}`, body: cue, visual: dial(entry, true),
  }
}

function toDegrees(stage: string, entry: Point, kind = 'choose'): LessonStep {
  return {
    id: `${stage}-${kind}-${entry.ordinal}`, kind: 'choose', itemId: itemId(entry),
    prompt: `What bearing is ${entry.name}?`,
    options: [deg(entry), ...nearby(entry).map(deg)], answer: deg(entry),
    explain: `Bearings are measured clockwise from north: ${entry.name} is ${deg(entry)}.`,
  }
}

function readDial(stage: string, entry: Point): LessonStep {
  return {
    id: `${stage}-read-${entry.ordinal}`, kind: 'choose', itemId: itemId(entry),
    prompt: 'Which compass point does this ray show?',
    options: [entry.name, ...nearby(entry).map(other => other.name)], answer: entry.name,
    explain: `The ray is at ${deg(entry)} clockwise from north: ${entry.name}.`,
    visual: dial(entry, false),
  }
}

const N = point('North'), NE = point('Northeast'), E = point('East'), SE = point('Southeast')
const S = point('South'), SW = point('Southwest'), W = point('West'), NW = point('Northwest')

export const cardinalBearingsCurriculum: Curriculum = {
  stages: [
    {
      id: 'four-anchors', title: 'Four Anchors',
      steps: [
        show('four-anchors', N, 'Bearings start at north, 0°, and are measured clockwise.'),
        show('four-anchors', E, 'A quarter turn clockwise from north: 90°.'),
        show('four-anchors', S, 'Half a turn from north: 180°.'),
        show('four-anchors', W, 'Three quarters of a turn clockwise from north: 270°.'),
        ...[N, E, S, W].map(entry => toDegrees('four-anchors', entry)),
        {
          id: 'four-anchors-contrast-3', kind: 'contrast', itemIds: [itemId(E), itemId(W)], answerItemId: itemId(E),
          prompt: 'Which point is 90°?', explain: 'Clockwise from north, East comes first at 90°; West is 270°.',
        },
        { id: 'four-anchors-summary', kind: 'summary', text: 'North 0°, East 90°, South 180°, West 270°: always clockwise from north.' },
        { id: 'four-anchors-checkpoint', kind: 'checkpoint', itemIds: [N, E, S, W].map(itemId) },
      ],
    },
    {
      id: 'between-the-anchors', title: 'Between the Anchors',
      steps: [
        show('between-the-anchors', NE, 'Halfway between North and East: 45°.'),
        show('between-the-anchors', SE, 'Halfway between East and South: 135°.'),
        show('between-the-anchors', SW, 'Halfway between South and West: 225°.'),
        show('between-the-anchors', NW, 'Halfway between West and North: 315°.'),
        ...[NE, SE, SW, NW].map(entry => toDegrees('between-the-anchors', entry)),
        {
          id: 'between-the-anchors-contrast-6', kind: 'contrast', itemIds: [itemId(SE), itemId(SW)], answerItemId: itemId(SW),
          prompt: 'Which point is 225°?', explain: 'Southwest is 225°, past South; Southeast is 135°, before it.',
        },
        { id: 'between-the-anchors-summary', kind: 'summary', text: 'The eight points are spaced 45° apart.' },
        { id: 'between-the-anchors-checkpoint', kind: 'checkpoint', itemIds: [NE, SE, SW, NW, E, W].map(itemId) },
      ],
    },
    {
      id: 'around-the-rose', title: 'Around the Rose',
      steps: [
        ...[SE, NW, W, NE].map(entry => readDial('around-the-rose', entry)),
        ...[SW, E, NW, S].map(entry => toDegrees('around-the-rose', entry, 'mix')),
        {
          id: 'around-the-rose-full-turn', kind: 'choose', itemId: itemId(N),
          prompt: 'A full 360° turn from north points which way?',
          options: ['North', 'South', 'East', 'West'], answer: 'North',
          explain: '360° is the same direction as 0°: North. This topic writes north as 0°.',
        },
        { id: 'around-the-rose-summary', kind: 'summary', text: 'Read clockwise from north; 360° is north again, written here as 0°.' },
        { id: 'around-the-rose-checkpoint', kind: 'checkpoint', itemIds: COMPASS_POINTS.map(itemId) },
      ],
    },
  ],
}
