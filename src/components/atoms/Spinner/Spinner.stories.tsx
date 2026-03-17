import type { Meta, StoryObj } from '@storybook/react';
import { Spinner } from './Spinner';

const meta: Meta<typeof Spinner> = {
  title: 'Atoms/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  argTypes: {
    size: { control: 'select', options: ['xs', 'sm', 'md', 'lg', 'xl'] },
    color: { control: 'select', options: ['primary', 'secondary', 'white', 'current'] },
    label: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = {
  args: { size: 'md', color: 'primary' },
};

export const ExtraPequeno: Story = {
  args: { size: 'xs' },
};

export const Pequeno: Story = {
  args: { size: 'sm' },
};

export const Grande: Story = {
  args: { size: 'lg' },
};

export const ExtraGrande: Story = {
  args: { size: 'xl' },
};

export const Secondary: Story = {
  args: { color: 'secondary' },
};

export const Branco: Story = {
  args: { color: 'white' },
  parameters: {
    backgrounds: { default: 'dark' },
  },
  decorators: [
    (Story) => (
      <div style={{ background: '#1f2937', padding: 32, borderRadius: 8 }}>
        <Story />
      </div>
    ),
  ],
};
