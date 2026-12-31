import type { LearnSection } from '../learning/content'
import type { Visual } from '../visual/visual'

const BEAUFORT_PANEL_ROWS = [
  ['0–3', 'Calm → gentle breeze', 'Mostly smooth water develops ripples, then small wavelets. Leaves and grasses begin to move, but conditions remain settled.', 'ripples · small wavelets · light vegetation movement', '0-3', 'Rocky lighthouse coast in calm to light-breeze conditions, with smooth water and only small ripples.'],
  ['4–6', 'Moderate → strong breeze', 'Whitecaps become common, waves grow noticeably larger and exposed vegetation moves continuously. Conditions are clearly windy.', 'frequent whitecaps · larger waves · sustained movement', '4-6', 'The same lighthouse coast under moderate to strong breeze, with frequent whitecaps and wind-bent grasses.'],
  ['7–9', 'Near gale → strong gale', 'The sea becomes rough. Foam is blown along the surface, spray increases and trees or larger branches are visibly affected.', 'breaking waves · streaking foam · spray · difficult walking', '7-9', 'The same lighthouse coast in near-gale to strong-gale conditions, with rough breaking seas, blown spray and bent vegetation.'],
  ['10–12', 'Storm → hurricane force', 'Very high seas, dense spray and severe wind effects dominate the scene. Visibility can deteriorate sharply and structural damage becomes possible.', 'very high waves · airborne spray · poor visibility · damage risk', '10-12', 'The same lighthouse coast in storm to hurricane-force conditions, with very rough seas, dense spray, rain and reduced visibility.'],
] as const

export type BeaufortPanelRange = typeof BEAUFORT_PANEL_ROWS[number][4]

/** One approved #129 panel, unchanged. It illustrates a range of forces, never one force. */
export function beaufortPanel(range: BeaufortPanelRange): Visual {
  const row = BEAUFORT_PANEL_ROWS.find(entry => entry[4] === range)!
  return {
    source: { kind: 'image', src: `/media/beaufort/beaufort-${range}.avif`, width: 700, height: 300 },
    alt: row[5],
    assetId: `beaufort-${range}`,
    credit: 'Illustrative artwork supplied for Argus, approved Beaufort guide set (#129).',
  }
}

/** Approved #129 artwork. These scenes illustrate ranges, never exact forces. */
export const beaufortVisualGuide: LearnSection = {
  heading: 'Read the wind at a glance',
  blocks: [
    { type: 'paragraph', text: 'The Beaufort scale describes wind through its visible effects. Move from calm conditions to hurricane-force winds and watch how the sea, vegetation and coastline change.' },
    { type: 'paragraph', text: 'These illustrations build intuition; a still image cannot diagnose an exact Beaufort force. Test asks only the force names and knot ranges.' },
    {
      type: 'entries',
      presentation: 'visual-guide',
      entries: BEAUFORT_PANEL_ROWS.map(([marker, title, text, cues, range]) => ({
        marker, title,
        fields: [{ label: 'Visible effects', text }, { label: 'Look for', text: cues }],
        visual: beaufortPanel(range),
      })),
    },
  ],
}
