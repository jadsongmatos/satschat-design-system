// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render } from '@testing-library/react'
import { Combobox } from './combobox'
import type { ComboboxOption } from './combobox'

const OPTIONS: Array<ComboboxOption> = [
  { value: 'http://localhost:8085', label: 'Projeto (localhost:8085)' },
  { value: 'https://node.example.com', label: 'Example Node' },
]

afterEach(() => {
  cleanup()
})

describe('Combobox', () => {
  it('renders an input element', () => {
    render(
      <Combobox
        options={OPTIONS}
        value=""
        onValueChange={() => {}}
        placeholder="Select URL"
      />,
    )
    expect(document.querySelector('input')).toBeTruthy()
  })

  it('passes placeholder prop to the input', () => {
    render(
      <Combobox
        options={OPTIONS}
        value=""
        onValueChange={() => {}}
        placeholder="Type a URL"
      />,
    )
    const input = document.querySelector('input') as HTMLInputElement
    expect(input.placeholder).toBe('Type a URL')
  })

  it('reflects controlled value in the input', () => {
    render(
      <Combobox
        options={OPTIONS}
        value="http://localhost:8085"
        onValueChange={() => {}}
      />,
    )
    const input = document.querySelector('input') as HTMLInputElement
    expect(input.value).toBe('http://localhost:8085')
  })

  it('calls onValueChange when typing in the input', () => {
    const onValueChange = vi.fn()
    render(
      <Combobox
        options={OPTIONS}
        value=""
        onValueChange={onValueChange}
        placeholder="Type a URL"
      />,
    )
    const input = document.querySelector('input') as HTMLInputElement
    fireEvent.change(input, { target: { value: 'https://custom.node.io' } })
    expect(onValueChange).toHaveBeenCalledWith('https://custom.node.io')
  })

  it('renders a chevron icon indicator', () => {
    const { container } = render(
      <Combobox options={OPTIONS} value="" onValueChange={() => {}} />,
    )
    const svg = container.querySelector('svg')
    expect(svg).toBeTruthy()
  })

  it('applies rounded-xl class to the input', () => {
    render(<Combobox options={OPTIONS} value="" onValueChange={() => {}} />)
    const input = document.querySelector('input') as HTMLInputElement
    expect(input.className).toContain('rounded-xl')
  })

  it('renders without crashing with empty options', () => {
    render(<Combobox options={[]} value="" onValueChange={() => {}} />)
    expect(document.querySelector('input')).toBeTruthy()
  })

  it('updates input value when prop changes', () => {
    const { rerender } = render(
      <Combobox
        options={OPTIONS}
        value="http://localhost:8085"
        onValueChange={() => {}}
      />,
    )
    let input = document.querySelector('input') as HTMLInputElement
    expect(input.value).toBe('http://localhost:8085')

    rerender(
      <Combobox
        options={OPTIONS}
        value="https://node.example.com"
        onValueChange={() => {}}
      />,
    )
    input = document.querySelector('input') as HTMLInputElement
    expect(input.value).toBe('https://node.example.com')
  })

  it('passes disabled prop to the input', () => {
    render(
      <Combobox options={OPTIONS} value="" onValueChange={() => {}} disabled />,
    )
    const input = document.querySelector('input') as HTMLInputElement
    expect(input.disabled).toBe(true)
  })

  it('appends custom className to the wrapper', () => {
    const { container } = render(
      <Combobox
        options={OPTIONS}
        value=""
        onValueChange={() => {}}
        className="my-custom"
      />,
    )
    const wrapper = container.querySelector('div.my-custom')
    expect(wrapper).toBeTruthy()
  })

  it('appends custom inputClassName to the input', () => {
    render(
      <Combobox
        options={OPTIONS}
        value=""
        onValueChange={() => {}}
        inputClassName="extra-class"
      />,
    )
    const input = document.querySelector('input') as HTMLInputElement
    expect(input.className).toContain('extra-class')
  })
})
