import { describe, expect, it } from 'vitest'
import { Dialog } from './dialog'
import * as stories from '#/components/storybook/dialog.stories'

describe('dialog.stories', () => {
  it('exports a default meta with component reference to Dialog', () => {
    expect(stories.default.component).toBe(Dialog)
  })

  it('has title Form/Dialog', () => {
    expect(stories.default.title).toBe('Form/Dialog')
  })

  it('exports Default story with title prop', () => {
    expect(stories.Default.args.title).toBe('User Profile')
  })

  it('exports WithFooter story with footer prop', () => {
    expect(stories.WithFooter.args.footer).toBeTruthy()
    expect(stories.WithFooter.args.title).toBe('Confirm Action')
  })

  it('exports Form story with title Create Account', () => {
    expect(stories.Form.args.title).toBe('Create Account')
    expect(stories.Form.args.footer).toBeTruthy()
  })
})
