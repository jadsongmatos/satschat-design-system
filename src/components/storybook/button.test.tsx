// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Button } from '#/components/storybook/button'

afterEach(() => {
  cleanup()
})

describe('Button', () => {
  it('renders with children text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeTruthy()
  })

  it('renders as a button element by default', () => {
    render(<Button>Test</Button>)
    const button = screen.getByRole('button')
    expect(button.tagName).toBe('BUTTON')
  })

  it('calls onClick when clicked', () => {
    const handleClick = vi.fn()
    render(<Button onClick={handleClick}>Click</Button>)
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).toHaveBeenCalledOnce()
  })

  it('does not call onClick when disabled', () => {
    const handleClick = vi.fn()
    render(
      <Button onClick={handleClick} disabled>
        Click
      </Button>,
    )
    fireEvent.click(screen.getByRole('button'))
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('applies primary variant styles by default', () => {
    render(<Button>Primary</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('bg-blue-600')
  })

  it('applies secondary variant styles', () => {
    render(<Button variant="secondary">Secondary</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('bg-gray-200')
  })

  it('applies danger variant styles', () => {
    render(<Button variant="danger">Danger</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('bg-red-600')
  })

  it('applies medium size by default', () => {
    render(<Button>Medium</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('px-4 py-2')
  })

  it('applies small size styles', () => {
    render(<Button size="small">Small</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('px-3 py-1.5')
  })

  it('applies large size styles', () => {
    render(<Button size="large">Large</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('px-6 py-3')
  })

  it('applies disabled styles', () => {
    render(<Button disabled>Disabled</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('disabled:opacity-50')
    expect(button.hasAttribute('disabled')).toBe(true)
  })

  it('sets button type to "button" by default', () => {
    render(<Button>Test</Button>)
    expect(screen.getByRole('button').getAttribute('type')).toBe('button')
  })

  it('sets button type to "submit" when specified', () => {
    render(<Button type="submit">Submit</Button>)
    expect(screen.getByRole('button').getAttribute('type')).toBe('submit')
  })

  it('appends custom className', () => {
    render(<Button className="my-custom">Custom</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('my-custom')
  })

  it('includes focus ring styles', () => {
    render(<Button>Focus</Button>)
    const button = screen.getByRole('button')
    expect(button.className).toContain('focus:ring-2')
  })
})
