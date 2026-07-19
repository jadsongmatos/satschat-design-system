import { describe, expect, it } from 'vitest'
import { RadioGroup } from './radio-group'
import * as stories from '#/components/storybook/radio-group.stories'

describe('radio-group.stories', () => {
  it('exports a default meta with component reference to RadioGroup', () => {
    expect(stories.default.component).toBe(RadioGroup)
  })

  it('has title Form/RadioGroup', () => {
    expect(stories.default.title).toBe('Form/RadioGroup')
  })

  it('exports Default story with options', () => {
    expect(stories.Default.args.options.length).toBe(2)
    expect(stories.Default.args.label).toBe('Employment Type')
  })

  it('exports Selected story with value', () => {
    expect(stories.Selected.args.value).toBe('full-time')
  })

  it('exports MultipleOptions story with 3 options', () => {
    expect(stories.MultipleOptions.args.options.length).toBe(3)
    expect(stories.MultipleOptions.args.value).toBe('pro')
  })
})
