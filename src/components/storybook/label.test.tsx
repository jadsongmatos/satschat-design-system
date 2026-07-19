// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import { Label } from './label'

afterEach(() => {
  cleanup()
})

describe('Label', () => {
  it('renders the children', () => {
    render(<Label>Email</Label>)
    expect(screen.getByText('Email')).toBeTruthy()
  })

  it('renders a red asterisk when required', () => {
    render(<Label required>Email</Label>)
    expect(screen.getByText('*')).toBeTruthy()
  })

  it('renders with danger styles when danger prop is set', () => {
    render(<Label danger>Secret</Label>)
    const el = screen.getByText('Secret')
    expect(el.className).toContain('text-red-500')
  })

  it('associates with htmlFor when provided', () => {
    render(
      <div>
        <Label htmlFor="email">Email Address</Label>
        <input id="email" />
      </div>,
    )
    const label = screen.getByText('Email Address')
    expect(label.getAttribute('for')).toBe('email')
  })
})
