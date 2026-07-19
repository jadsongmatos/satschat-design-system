import { describe, expect, it } from 'vitest'
import { Slider } from './slider'
import * as stories from '#/components/storybook/slider.stories'

describe('slider.stories', () => {
  it('exports a default meta with component reference to Slider', () => {
    expect(stories.default.component).toBe(Slider)
  })

  it('has title Form/Slider', () => {
    expect(stories.default.title).toBe('Form/Slider')
  })

  it('exports Default story with value 50', () => {
    expect(stories.Default.args.value).toBe(50)
  })

  it('exports Skill story with value 75', () => {
    expect(stories.Skill.args.value).toBe(75)
  })

  it('exports NoValue story with showValue false', () => {
    expect(stories.NoValue.args.showValue).toBe(false)
  })

  it('exports CustomRange story with custom min/max/step', () => {
    expect(stories.CustomRange.args.min).toBe(1)
    expect(stories.CustomRange.args.max).toBe(20)
    expect(stories.CustomRange.args.step).toBe(1)
  })
})
