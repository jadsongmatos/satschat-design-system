import { fn } from 'storybook/test'

import { RadioGroup } from './radio-group'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Form/RadioGroup',
  component: RadioGroup,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { onChange: fn() },
} satisfies Meta<typeof RadioGroup>

/* Export default usado por: ./radio-group.stories.test.ts */
export default meta
type Story = StoryObj<typeof meta>

/* Export Default usado por: ./radio-group.stories.test.ts */
export const Default: Story = {
  args: {
    label: 'Employment Type',
    name: 'employmentType',
    options: [
      { value: 'full-time', label: 'Full Time' },
      { value: 'part-time', label: 'Part Time' },
    ],
  },
}

/* Export Selected usado por: ./radio-group.stories.test.ts */
export const Selected: Story = {
  args: {
    label: 'Employment Type',
    name: 'employmentType',
    options: [
      { value: 'full-time', label: 'Full Time' },
      { value: 'part-time', label: 'Part Time' },
    ],
    value: 'full-time',
  },
}

/* Export MultipleOptions usado por: ./radio-group.stories.test.ts */
export const MultipleOptions: Story = {
  args: {
    label: 'Subscription Plan',
    name: 'plan',
    options: [
      { value: 'basic', label: 'Basic' },
      { value: 'pro', label: 'Pro' },
      { value: 'enterprise', label: 'Enterprise' },
    ],
    value: 'pro',
  },
}
