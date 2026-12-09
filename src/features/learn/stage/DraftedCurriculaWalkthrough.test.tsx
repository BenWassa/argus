// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { seedLibrary } from '../../../domain/library/catalogSeed'
import { siPrefixesCurriculum } from '../../../domain/learning/authored/si-prefixes'
import { cafRankEquivalenciesCurriculum } from '../../../domain/learning/authored/caf-rank-equivalencies'
import { beaufortWindScaleCurriculum } from '../../../domain/learning/authored/beaufort-wind-scale'
import { cardinalBearingsCurriculum } from '../../../domain/learning/authored/cardinal-bearings'
import { natoPhoneticCurriculum } from '../../../domain/learning/authored/nato-phonetic'
import { radiotelephonyNumbersCurriculum } from '../../../domain/learning/authored/radiotelephony-numbers'
import { signalFlagsCurriculum } from '../../../domain/learning/authored/signal-flags'
import type { Curriculum } from '../../../domain/learning/stages'
import { StageRunner } from './StageRunner'

/** #322/#323/#324/#325: drafted, unregistered curricula play end to end in the real runner before registration. */
afterEach(cleanup)
const topics = seedLibrary().topics
const byId = new Map(topics.flatMap(topic => topic.items).map(item => [item.id!, item]))
const itemFace = (id: string) => ({ front: byId.get(id)!.prompt, back: byId.get(id)!.answer })
const DRAFTS: [string, Curriculum][] = [['si-prefixes', siPrefixesCurriculum], ['caf-rank-equivalencies', cafRankEquivalenciesCurriculum], ['beaufort-wind-scale', beaufortWindScaleCurriculum], ['cardinal-bearings', cardinalBearingsCurriculum], ['nato-phonetic', natoPhoneticCurriculum], ['radiotelephony-numbers', radiotelephonyNumbersCurriculum], ['signal-flags', signalFlagsCurriculum]]
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

describe('drafted, unregistered curricula walkthrough', () => {
  it.each(DRAFTS.flatMap(([topic, curriculum]) => curriculum.stages.map(stage => [`${topic}/${stage.id}`, stage] as const)))('%s can be completed', (_id, stage) => {
    const onFinish = vi.fn()
    render(<StageRunner stage={stage} itemFace={itemFace} itemFor={id => byId.get(id)} onFinish={onFinish} onExit={vi.fn()} />)
    for (const [index, step] of stage.steps.entries()) {
      const last = index === stage.steps.length - 1
      const go = () => click(last ? 'Finish lesson' : 'Continue')
      switch (step.kind) {
        case 'choose': click(step.answer); go(); break
        case 'complete': click(step.answer); go(); break
        case 'order': for (const block of step.blocks) click(block); click('Check order'); go(); break
        case 'contrast': click(itemFace(step.answerItemId).front); go(); break
        case 'checkpoint':
          for (const id of step.itemIds) {
            expect(screen.getByRole('heading', { name: byId.get(id)!.stimulus ? 'Which one is this?' : itemFace(id).front })).toBeTruthy()
            click('Reveal'); expect(screen.getByText(itemFace(id).back)).toBeTruthy(); click('Got it')
          }
          go(); break
        default: go()
      }
    }
    expect(onFinish).toHaveBeenCalledWith(stage.id)
  })
})
