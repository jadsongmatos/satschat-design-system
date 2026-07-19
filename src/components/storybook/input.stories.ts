import { fn } from 'storybook/test'

import { Input } from './input'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Form/Input',
  component: Input,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { onChange: fn() },
} satisfies Meta<typeof Input>

/* Export default usado por: ./input.stories.test.ts */
export default meta
type Story = StoryObj<typeof meta>

/* Export Default usado por: ./input.stories.test.ts */
export const Default: Story = {
  args: {
    label: 'Email Address',
    id: 'email',
    placeholder: 'Enter your email',
  },
}

/* Export Required usado por: ./input.stories.test.ts */
export const Required: Story = {
  args: {
    label: 'First Name',
    id: 'firstName',
    placeholder: 'John',
    required: true,
  },
}

/* Export WithValue usado por: ./input.stories.test.ts */
export const WithValue: Story = {
  args: {
    label: 'Last Name',
    id: 'lastName',
    value: 'Doe',
    placeholder: 'Enter last name',
  },
}

/* Export Password usado por: ./input.stories.test.ts */
export const Password: Story = {
  args: {
    label: 'Encryption Password',
    id: 'password',
    variant: 'password',
    placeholder: 'At least 6 characters',
    showToggle: true,
  },
}

/* Export Number usado por: ./input.stories.test.ts */
export const Number: Story = {
  args: {
    label: 'Budget (msat)',
    id: 'budget',
    variant: 'number',
    value: '50000',
    min: 1,
  },
}
