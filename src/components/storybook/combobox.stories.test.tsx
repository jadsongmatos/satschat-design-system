import { describe, expect, it } from 'vitest'
import { Combobox } from './combobox'
import * as stories from '#/components/storybook/combobox.stories'

describe('combobox.stories', () => {
  it('exports a default meta with component reference to Combobox', () => {
    expect(stories.default.component).toBe(Combobox)
  })

  it('has title Form/Combobox', () => {
    expect(stories.default.title).toBe('Form/Combobox')
  })

  it('exports Default story with sample options', () => {
    expect(stories.default.args?.options.length).toBe(5)
    expect(stories.default.args?.placeholder).toBe('Select a framework')
  })

  it('exports WithValue story with preset value', () => {
    expect(stories.WithValue.args?.value).toBe('vue')
  })

  it('exports Disabled story with disabled true', () => {
    expect(stories.Disabled.args?.disabled).toBe(true)
  })
})
