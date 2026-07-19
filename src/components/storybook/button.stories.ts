import { fn } from 'storybook/test'

import { Button } from './button'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Form/Button',
  component: Button,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { onClick: fn() },
} satisfies Meta<typeof Button>

/* Export default usado por: ./button.stories.test.ts */
export default meta
type Story = StoryObj<typeof meta>

/* Export Primary usado por: ./button.stories.test.ts */
export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Primary Button',
  },
}

/* Export Secondary usado por: ./button.stories.test.ts */
export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary Button',
  },
}

/* Export Danger usado por: ./button.stories.test.ts */
export const Danger: Story = {
  args: {
    variant: 'danger',
    children: 'Delete Account',
  },
}

/* Export Small usado por: ./button.stories.test.ts */
export const Small: Story = {
  args: {
    size: 'small',
    children: 'Small Button',
  },
}

/* Export Medium usado por: ./button.stories.test.ts */
export const Medium: Story = {
  args: {
    size: 'medium',
    children: 'Medium Button',
  },
}

/* Export Large usado por: ./button.stories.test.ts */
export const Large: Story = {
  args: {
    size: 'large',
    children: 'Large Button',
  },
}

/* Export Disabled usado por: ./button.stories.test.ts */
export const Disabled: Story = {
  args: {
    variant: 'primary',
    children: 'Disabled Button',
    disabled: true,
  },
}
