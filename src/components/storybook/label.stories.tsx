import { fn } from 'storybook/test'

import { Label } from './label'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Form/Label',
  component: Label,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    children: 'Email Address',
    htmlFor: 'email',
  },
}

export const Required: Story = {
  args: {
    children: 'First Name',
    htmlFor: 'firstName',
    required: true,
  },
}

export const Danger: Story = {
  args: {
    children: 'Private Key (nsec) - KEEP SECRET',
    danger: true,
  },
}
