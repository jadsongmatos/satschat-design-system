// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import type { RadioOption } from '#/components/storybook/radio-group'
import { RadioGroup } from '#/components/storybook/radio-group'

const options: Array<RadioOption> = [
  { value: 'a', label: 'Option A' },
  { value: 'b', label: 'Option B' },
]

afterEach(() => {
  cleanup()
})

describe('RadioGroup', () => {
  it('renders the group label', () => {
    render(<RadioGroup label="Choose" name="choice" options={options} />)
    expect(screen.getByText('Choose')).toBeTruthy()
  })

  it('renders all option labels', () => {
    render(<RadioGroup label="Pick" name="pick" options={options} />)
    expect(screen.getByText('Option A')).toBeTruthy()
    expect(screen.getByText('Option B')).toBeTruthy()
  })

  it('renders radio inputs with the given name', () => {
    render(<RadioGroup label="Pick" name="test-name" options={options} />)
    const radios = document.querySelectorAll('input[type="radio"]')
    expect(radios.length).toBe(2)
    radios.forEach((r) => expect(r.getAttribute('name')).toBe('test-name'))
  })

  it('checks the matching option when value is provided', () => {
    render(<RadioGroup label="Pick" name="pick" options={options} value="a" />)
    const radios = document.querySelectorAll('input[type="radio"]')
    expect(radios[0].checked).toBe(true)
    expect(radios[1].checked).toBe(false)
  })

  it('calls onChange when a radio is selected', () => {
    const handleChange = vi.fn()
    render(
      <RadioGroup
        label="Pick"
        name="pick"
        options={options}
        onChange={handleChange}
      />,
    )
    const radio = document.querySelector('input[value="b"]') as HTMLInputElement
    fireEvent.click(radio)
    expect(handleChange).toHaveBeenCalledWith('b')
  })

  it('applies custom className', () => {
    const { container } = render(
      <RadioGroup
        label="Pick"
        name="pick"
        options={options}
        className="my-group"
      />,
    )
    expect(container.querySelector('.my-group')).toBeTruthy()
  })

  it('renders with no value selected by default', () => {
    render(<RadioGroup label="Pick" name="pick" options={options} />)
    const radios = document.querySelectorAll('input[type="radio"]')
    expect(radios[0].checked).toBe(false)
    expect(radios[1].checked).toBe(false)
  })
})
