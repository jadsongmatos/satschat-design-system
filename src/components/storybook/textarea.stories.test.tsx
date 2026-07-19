import { describe, expect, it } from 'vitest'
import { Textarea } from './textarea'
import * as stories from '#/components/storybook/textarea.stories'

describe('textarea.stories', () => {
  it('exports a default meta with component reference to Textarea', () => {
    expect(stories.default.component).toBe(Textarea)
  })

  it('has title Form/Textarea', () => {
    expect(stories.default.title).toBe('Form/Textarea')
  })

  it('exports Default story with label', () => {
    expect(stories.Default.args.label).toBe('Message')
  })

  it('exports WithValue story with maxLength 300', () => {
    expect(stories.WithValue.args.maxLength).toBe(300)
  })

  it('exports NoLabel story with rows 3', () => {
    expect(stories.NoLabel.args.rows).toBe(3)
  })
})
