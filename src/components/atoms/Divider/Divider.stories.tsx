import type { Meta, StoryObj } from '@storybook/react';
import { Divider } from './Divider';

const meta: Meta<typeof Divider> = {
  title: 'Atoms/Divider',
  component: Divider,
  tags: ['autodocs'],
  argTypes: {
    orientation: { control: 'select', options: ['horizontal', 'vertical'] },
    variant: { control: 'select', options: ['solid', 'dashed', 'dotted'] },
    spacing: { control: 'select', options: ['none', 'sm', 'md', 'lg'] },
    label: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Divider>;

export const Default: Story = {
  args: { orientation: 'horizontal', variant: 'solid', spacing: 'md' },
};

export const Tracejado: Story = {
  args: { variant: 'dashed' },
};

export const Pontilhado: Story = {
  args: { variant: 'dotted' },
};

export const ComLabel: Story = {
  args: { label: 'OU', variant: 'solid' },
};

export const SemEspacamento: Story = {
  args: { spacing: 'none' },
};

export const EspacamentoGrande: Story = {
  args: { spacing: 'lg' },
};

export const Vertical: Story = {
  args: { orientation: 'vertical' },
  decorators: [
    (Story) => (
      <div style={{ display: 'flex', alignItems: 'center', gap: 16, height: 60 }}>
        <span>Item A</span>
        <Story />
        <span>Item B</span>
      </div>
    ),
  ],
};
