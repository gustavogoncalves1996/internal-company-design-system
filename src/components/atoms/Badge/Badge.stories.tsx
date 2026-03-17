import type { Meta, StoryObj } from '@storybook/react';
import { Badge } from './Badge';

const meta: Meta<typeof Badge> = {
  title: 'Atoms/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['default', 'primary', 'success', 'warning', 'error', 'info'] },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    dot: { control: 'boolean' },
    pill: { control: 'boolean' },
    children: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: { children: 'Default', variant: 'default' },
};

export const Primary: Story = {
  args: { children: 'Primary', variant: 'primary' },
};

export const Success: Story = {
  args: { children: 'Ativo', variant: 'success' },
};

export const Warning: Story = {
  args: { children: 'Pendente', variant: 'warning' },
};

export const Error: Story = {
  args: { children: 'Erro', variant: 'error' },
};

export const Info: Story = {
  args: { children: 'Info', variant: 'info' },
};

export const ComDot: Story = {
  args: { children: 'Online', variant: 'success', dot: true },
};

export const Small: Story = {
  args: { children: 'Pequeno', size: 'sm' },
};

export const Large: Story = {
  args: { children: 'Grande', size: 'lg' },
};

export const SemPill: Story = {
  args: { children: 'Quadrado', pill: false },
};
