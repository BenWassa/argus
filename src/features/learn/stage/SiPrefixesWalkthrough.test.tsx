// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { seedLibrary } from '../../../domain/library/catalogSeed'
import { siPrefixesCurriculum } from '../../../domain/learning/authored/si-prefixes'
import { StageRunner } from './StageRunner'

/** #325: the drafted SI curriculum plays end to end in the real runner before it is registered. */
afterEach(cleanup)
const topic = seedLibrary().topics.find(entry => entry.id === 'si-prefixes')!
const byId = new Map(topic.items.map(item => [item.id!, item]))
const itemFace = (id: string) => ({ front: byId.get(id)!.prompt, back: byId.get(id)!.answer })
const click = (name: string) => fireEvent.click(screen.getByRole('button', { name }))

describe('#325 SI prefixes walkthrough', () => {
  it.each(siPrefixesCurriculum.stages.map(stage => [stage.id, stage] as const))('%s can be completed', (_id, stage) => {
    const onFinish = vi.fn()
    render(<StageRunner stage={stage} itemFace={itemFace} itemFor={id => byId.get(id)} onFinish={onFinish} onExit={vi.fn()} />)
    for (const [index, step] of stage.steps.entries()) {
      const last = index === stage.steps.length - 1
      const go = () => click(last ? 'Finish lesson' : 'Continue')
      switch (step.kind) {
        case 'choose': click(step.answer); go(); break
        case 'contrast': click(itemFace(step.answerItemId).front); go(); break
        case 'checkpoint':
          for (const id of step.itemIds) {
            expect(screen.getByRole('heading', { name: itemFace(id).front })).toBeTruthy()
            click('Reveal'); expect(screen.getByText(itemFace(id).back)).toBeTruthy(); click('Got it')
          }
          go(); break
        default: go()
      }
    }
    expect(onFinish).toHaveBeenCalledWith(stage.id)
  })
})
