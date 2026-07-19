import { fn } from 'storybook/test'

import { Combobox } from './combobox'
import type { Meta, StoryObj } from '@storybook/react-vite'

const SAMPLE_OPTIONS = [
  { value: 'react', label: 'React' },
  { value: 'vue', label: 'Vue' },
  { value: 'svelte', label: 'Svelte' },
  { value: 'solid', label: 'Solid' },
  { value: 'qwik', label: 'Qwik' },
]

const meta = {
  title: 'Form/Combobox',
  component: Combobox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: {
    options: SAMPLE_OPTIONS,
    value: '',
    onValueChange: fn(),
    placeholder: 'Select a framework',
  },
} satisfies Meta<typeof Combobox>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithValue: Story = {
  args: {
    value: 'vue',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
  },
}
