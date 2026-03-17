import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Skeleton } from './Skeleton';

const meta: Meta<typeof Skeleton> = {
  title: 'Atoms/Skeleton',
  component: Skeleton,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['text', 'circular', 'rectangular'] },
    width: { control: 'text' },
    height: { control: 'text' },
    lines: { control: 'number' },
    animate: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Skeleton>;

export const TextoUmaLinha: Story = {
  args: { variant: 'text', width: '100%' },
};

export const TextoMultilinhas: Story = {
  args: { variant: 'text', lines: 3, width: '100%' },
};

export const Circular: Story = {
  args: { variant: 'circular', width: 48, height: 48 },
};

export const Retangular: Story = {
  args: { variant: 'rectangular', width: '100%', height: 200 },
};

export const SemAnimacao: Story = {
  args: { variant: 'text', lines: 2, animate: false },
};

export const CardSkeleton: Story = {
  render: () => (
    <div style={{ width: 320, padding: 16, borderRadius: 12, border: '1px solid #e5e7eb' }}>
      <Skeleton variant="rectangular" width="100%" height={180} />
      <div style={{ marginTop: 12, display: 'flex', gap: 8, alignItems: 'center' }}>
        <Skeleton variant="circular" width={32} height={32} />
        <Skeleton variant="text" width="60%" />
      </div>
      <div style={{ marginTop: 8 }}>
        <Skeleton variant="text" lines={2} width="100%" />
      </div>
    </div>
  ),
};
