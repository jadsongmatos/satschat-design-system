import { describe, expect, it } from 'vitest'
import { Button } from './button'
import * as stories from '#/components/storybook/button.stories'

describe('button.stories', () => {
  it('exports a default meta with component reference to Button', () => {
    expect(stories.default.component).toBe(Button)
  })

  it('has title Form/Button', () => {
    expect(stories.default.title).toBe('Form/Button')
  })

  it('exports Primary story with variant primary', () => {
    expect(stories.Primary.args.variant).toBe('primary')
    expect(stories.Primary.args.children).toBe('Primary Button')
  })

  it('exports Secondary story with variant secondary', () => {
    expect(stories.Secondary.args.variant).toBe('secondary')
  })

  it('exports Danger story with variant danger', () => {
    expect(stories.Danger.args.variant).toBe('danger')
  })

  it('exports Small story with size small', () => {
    expect(stories.Small.args.size).toBe('small')
  })

  it('exports Medium story with size medium', () => {
    expect(stories.Medium.args.size).toBe('medium')
  })

  it('exports Large story with size large', () => {
    expect(stories.Large.args.size).toBe('large')
  })

  it('exports Disabled story with disabled true', () => {
    expect(stories.Disabled.args.disabled).toBe(true)
  })
})
