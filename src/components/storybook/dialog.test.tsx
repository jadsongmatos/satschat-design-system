// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render } from '@testing-library/react'
import { Dialog } from '#/components/storybook/dialog'

afterEach(() => {
  cleanup()
})

describe('Dialog', () => {
  it('renders the title', () => {
    render(<Dialog title="Test Title">Content</Dialog>)
    expect(document.querySelector('h2')?.textContent).toBe('Test Title')
  })

  it('renders children content', () => {
    render(<Dialog title="Title">Hello World</Dialog>)
    expect(document.body.textContent).toContain('Hello World')
  })

  it('does not render footer when not provided', () => {
    render(<Dialog title="Title">Content</Dialog>)
    expect(document.querySelector('.bg-gray-50')).toBeFalsy()
  })

  it('renders footer when provided', () => {
    render(
      <Dialog title="Title" footer={<button>Confirm</button>}>
        Content
      </Dialog>,
    )
    expect(document.querySelector('.bg-gray-50')).toBeTruthy()
    expect(document.body.textContent).toContain('Confirm')
  })

  it('applies custom className', () => {
    render(
      <Dialog title="Title" className="my-dialog">
        Content
      </Dialog>,
    )
    const outerDiv = document.querySelector('.my-dialog')
    expect(outerDiv).toBeTruthy()
  })

  it('has rounded and shadow styles on the outer container', () => {
    render(<Dialog title="Title">Content</Dialog>)
    const container = document.querySelector('.rounded-xl.shadow-2xl')
    expect(container).toBeTruthy()
  })

  it('renders title in a header section with border', () => {
    render(<Dialog title="My Dialog">Content</Dialog>)
    const header = document.querySelector('.border-b')
    expect(header).toBeTruthy()
    expect(header?.querySelector('h2')?.textContent).toBe('My Dialog')
  })
})
