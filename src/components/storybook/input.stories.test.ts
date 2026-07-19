import { describe, expect, it } from 'vitest'
import { Input } from './input'
import * as stories from '#/components/storybook/input.stories'

describe('input.stories', () => {
  it('exports a default meta with component reference to Input', () => {
    expect(stories.default.component).toBe(Input)
  })

  it('has title Form/Input', () => {
    expect(stories.default.title).toBe('Form/Input')
  })

  it('exports Default story', () => {
    expect(stories.Default.args.label).toBe('Email Address')
    expect(stories.Default.args.id).toBe('email')
  })

  it('exports Required story with required true', () => {
    expect(stories.Required.args.required).toBe(true)
  })

  it('exports WithValue story with value', () => {
    expect(stories.WithValue.args.value).toBe('Doe')
  })

  it('exports Password story using showToggle', () => {
    expect(stories.Password.args.variant).toBe('password')
    expect(stories.Password.args.showToggle).toBe(true)
  })

  it('exports Number story using variant number with min', () => {
    expect(stories.Number.args.variant).toBe('number')
    expect(stories.Number.args.min).toBe(1)
  })
})
