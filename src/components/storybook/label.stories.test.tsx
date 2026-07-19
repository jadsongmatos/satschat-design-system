import { describe, expect, it } from 'vitest'
import { Label } from './label'
import * as stories from '#/components/storybook/label.stories'

describe('label.stories', () => {
  it('exports a default meta with component reference to Label', () => {
    expect(stories.default.component).toBe(Label)
  })

  it('has title Form/Label', () => {
    expect(stories.default.title).toBe('Form/Label')
  })

  it('exports Default story', () => {
    expect(stories.Default.args.children).toBe('Email Address')
  })

  it('exports Required story using required flag', () => {
    expect(stories.Required.args.required).toBe(true)
  })

  it('exports Danger story using danger flag', () => {
    expect(stories.Danger.args.danger).toBe(true)
  })
})
