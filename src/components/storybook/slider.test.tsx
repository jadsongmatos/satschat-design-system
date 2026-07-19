// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Slider } from '#/components/storybook/slider'

afterEach(() => {
  cleanup()
})

describe('Slider', () => {
  it('renders the label', () => {
    render(<Slider label="Volume" id="vol" />)
    expect(screen.getByText('Volume')).toBeTruthy()
  })

  it('renders a range input with the given id', () => {
    render(<Slider label="Volume" id="vol" />)
    const input = document.getElementById('vol') as HTMLInputElement
    expect(input.type).toBe('range')
  })

  it('defaults value to 0', () => {
    render(<Slider label="Vol" id="vol" />)
    const input = document.getElementById('vol') as HTMLInputElement
    expect(input.value).toBe('0')
  })

  it('renders with the provided value', () => {
    render(<Slider label="Vol" id="vol" value={75} />)
    const input = document.getElementById('vol') as HTMLInputElement
    expect(input.value).toBe('75')
  })

  it('shows the value by default', () => {
    render(<Slider label="Vol" id="vol" value={50} />)
    expect(screen.getByText('50')).toBeTruthy()
  })

  it('hides the value when showValue is false', () => {
    render(<Slider label="Vol" id="vol" value={50} showValue={false} />)
    expect(screen.queryByText('50')).toBeFalsy()
  })

  it('calls onChange with the new numeric value', () => {
    const handleChange = vi.fn()
    render(<Slider label="Vol" id="vol" onChange={handleChange} />)
    const input = document.getElementById('vol') as HTMLInputElement
    fireEvent.change(input, { target: { value: '30' } })
    expect(handleChange).toHaveBeenCalledWith(30)
  })

  it('renders min and max labels', () => {
    render(<Slider label="Vol" id="vol" min={10} max={90} value={50} />)
    expect(screen.getByText('10')).toBeTruthy()
    expect(screen.getByText('90')).toBeTruthy()
  })

  it('sets min, max, step attributes on input', () => {
    render(<Slider label="Vol" id="vol" min={1} max={20} step={2} />)
    const input = document.getElementById('vol') as HTMLInputElement
    expect(input.min).toBe('1')
    expect(input.max).toBe('20')
    expect(input.step).toBe('2')
  })

  it('associates label with input via htmlFor', () => {
    render(<Slider label="Volume" id="vol-slider" />)
    const label = screen.getByText('Volume')
    expect(label.getAttribute('for')).toBe('vol-slider')
  })

  it('applies custom className', () => {
    const { container } = render(
      <Slider label="Vol" id="vol" className="my-slider" />,
    )
    expect(container.querySelector('.my-slider')).toBeTruthy()
  })
})
