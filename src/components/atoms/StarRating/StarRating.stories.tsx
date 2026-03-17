import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { StarRating } from './StarRating';

const meta: Meta<typeof StarRating> = {
  title: 'Atoms/StarRating',
  component: StarRating,
  tags: ['autodocs'],
  argTypes: {
    value: { control: { type: 'range', min: 0, max: 5, step: 0.5 } },
    max: { control: 'number' },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
    showValue: { control: 'boolean' },
    reviewCount: { control: 'number' },
    interactive: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof StarRating>;

export const Default: Story = {
  args: { value: 4 },
};

export const MeiaEstrela: Story = {
  args: { value: 3.5, showValue: true },
};

export const ComContagem: Story = {
  args: { value: 4.5, showValue: true, reviewCount: 128 },
};

export const Pequeno: Story = {
  args: { value: 5, size: 'sm' },
};

export const Grande: Story = {
  args: { value: 3, size: 'lg', showValue: true },
};

export const Interativo: Story = {
  render: function InteractiveRating() {
    const [rating, setRating] = useState(3);
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <StarRating value={rating} interactive onChange={setRating} size="lg" showValue />
        <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>
          Avaliação selecionada: {rating} ★
        </span>
      </div>
    );
  },
};

export const Vazio: Story = {
  args: { value: 0, showValue: true },
};
