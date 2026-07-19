// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { Input } from './input'

afterEach(() => {
  cleanup()
})

describe('Input', () => {
  it('renders the label text', () => {
    render(<Input label="Email" id="email" />)
    expect(screen.getByText('Email')).toBeTruthy()
  })

  it('renders an input with the given id', () => {
    render(<Input label="Name" id="name" />)
    expect(document.getElementById('name')).toBeTruthy()
  })

  it('renders a text input type by default', () => {
    render(<Input label="Field" id="field" />)
    const input = document.getElementById('field') as HTMLInputElement
    expect(input.type).toBe('text')
  })

  it('renders password type when variant is password', () => {
    render(<Input label="Pwd" id="password" variant="password" />)
    const input = document.getElementById('password') as HTMLInputElement
    expect(input.type).toBe('password')
  })

  it('renders number type when variant is number', () => {
    render(<Input label="Budget" id="budget" variant="number" />)
    const input = document.getElementById('budget') as HTMLInputElement
    expect(input.type).toBe('number')
  })

  it('renders the provided value', () => {
    render(<Input label="Name" id="name" value="John" />)
    const input = document.getElementById('name') as HTMLInputElement
    expect(input.value).toBe('John')
  })

  it('calls onChange with the new value', () => {
    const handleChange = vi.fn()
    render(<Input label="Name" id="name" onChange={handleChange} />)
    const input = document.getElementById('name') as HTMLInputElement
    fireEvent.change(input, { target: { value: 'Jane' } })
    expect(handleChange).toHaveBeenCalledWith('Jane')
  })

  it('renders placeholder when provided', () => {
    render(<Input label="Email" id="email" placeholder="Enter email" />)
    const input = document.getElementById('email') as HTMLInputElement
    expect(input.placeholder).toBe('Enter email')
  })

  it('shows required asterisk when required is true', () => {
    render(<Input label="Name" id="name" required />)
    expect(screen.getByText('*')).toBeTruthy()
  })

  it('does not show asterisk when required is false', () => {
    render(<Input label="Name" id="name" />)
    expect(screen.queryByText('*')).toBeFalsy()
  })

  it('associates label with input via htmlFor', () => {
    render(<Input label="Email" id="email-field" />)
    const label = screen.getByText('Email')
    expect(label.getAttribute('for')).toBe('email-field')
  })

  it('applies custom className', () => {
    const { container } = render(
      <Input label="Name" id="name" className="my-input" />,
    )
    expect(container.querySelector('.my-input')).toBeTruthy()
  })

  it('honors disabled', () => {
    render(<Input label="Email" id="email" disabled />)
    const input = document.getElementById('email') as HTMLInputElement
    expect(input.disabled).toBe(true)
  })

  it('honors readOnly', () => {
    render(<Input label="Npub" id="npub" readOnly value="abc" />)
    const input = document.getElementById('npub') as HTMLInputElement
    expect(input.readOnly).toBe(true)
  })

  it('renders min and max attributes for number variant', () => {
    render(
      <Input label="Budget" id="budget" variant="number" min={1} max={1000} />,
    )
    const input = document.getElementById('budget') as HTMLInputElement
    expect(input.min).toBe('1')
    expect(input.max).toBe('1000')
  })

  it('toggles input visibility when showToggle is set', () => {
    render(<Input label="Pwd" id="pwd" variant="password" showToggle />)
    const input = document.getElementById('pwd') as HTMLInputElement
    expect(input.type).toBe('password')
    const toggleBtn = screen.getByRole('button')
    fireEvent.click(toggleBtn)
    expect(input.type).toBe('text')
  })
})
