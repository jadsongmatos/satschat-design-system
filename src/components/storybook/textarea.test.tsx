// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Textarea } from './textarea'

afterEach(() => {
  cleanup()
})

describe('Textarea', () => {
  it('renders with label', () => {
    render(<Textarea label="Message" id="message" />)
    expect(screen.getByText('Message')).toBeTruthy()
  })

  it('renders textarea element', () => {
    render(<Textarea label="Message" id="message" />)
    expect(document.querySelector('textarea')).toBeTruthy()
  })

  it('respects row count', () => {
    render(<Textarea id="message" rows={6} />)
    const textarea = document.querySelector('textarea') as HTMLTextAreaElement
    expect(textarea.rows).toBe(6)
  })

  it('respects value and onChange', () => {
    const onChange = vi.fn()
    render(<Textarea id="message" value="hello" onChange={onChange} />)
    const textarea = document.querySelector('textarea') as HTMLTextAreaElement
    fireEvent.change(textarea, { target: { value: 'hi' } })
    expect(onChange).toHaveBeenCalledWith('hi')
    expect(textarea.value).toBe('hello')
  })

  it('renders with required flag', () => {
    render(<Textarea id="message" required />)
    const textarea = document.querySelector('textarea') as HTMLTextAreaElement
    expect(textarea.required).toBe(true)
  })

  it('applies resize-none class', () => {
    render(<Textarea id="message" />)
    const textarea = document.querySelector('textarea') as HTMLTextAreaElement
    expect(textarea.className).toContain('resize-none')
  })

  it('respects disabled flag', () => {
    render(<Textarea id="message" disabled />)
    const textarea = document.querySelector('textarea') as HTMLTextAreaElement
    expect(textarea.disabled).toBe(true)
  })

  it('appends custom className to wrapper', () => {
    const { container } = render(<Textarea id="message" className="my-extra" />)
    expect(container.querySelector('div.my-extra')).toBeTruthy()
  })
})
