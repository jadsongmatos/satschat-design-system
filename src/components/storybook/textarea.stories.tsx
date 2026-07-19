import { fn } from 'storybook/test'

import { Textarea } from './textarea'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Form/Textarea',
  component: Textarea,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { onChange: fn() },
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: 'Message',
    id: 'message',
    placeholder: 'Type your message...',
    rows: 4,
  },
}

export const WithValue: Story = {
  args: {
    label: 'Pre-defined Message',
    id: 'preMessage',
    value: 'Hi! Let’s chat on SatsChat.',
    placeholder: 'Write a short invitation...',
    rows: 4,
    maxLength: 300,
  },
}

export const NoLabel: Story = {
  args: {
    id: 'notes',
    placeholder: 'Notes',
    rows: 3,
  },
}
