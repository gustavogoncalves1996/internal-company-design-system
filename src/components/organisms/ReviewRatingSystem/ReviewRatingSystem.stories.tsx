import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ReviewRatingSystem } from './ReviewRatingSystem';

const meta: Meta<typeof ReviewRatingSystem> = {
  title: 'Organisms/ReviewRatingSystem',
  component: ReviewRatingSystem,
  tags: ['autodocs'],
  argTypes: {
    loading: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof ReviewRatingSystem>;

const distribution = [
  { stars: 5, count: 120 },
  { stars: 4, count: 85 },
  { stars: 3, count: 30 },
  { stars: 2, count: 10 },
  { stars: 1, count: 5 },
];

const reviews = [
  {
    id: '1',
    author: 'Maria Silva',
    avatar: 'https://i.pravatar.cc/48?img=1',
    rating: 5,
    date: '15/01/2026',
    comment: 'Produto excelente! Superou todas as expectativas. Recomendo fortemente.',
    verified: true,
    helpfulCount: 12,
  },
  {
    id: '2',
    author: 'João Santos',
    avatar: 'https://i.pravatar.cc/48?img=3',
    rating: 4,
    date: '10/01/2026',
    comment: 'Boa qualidade, mas a entrega demorou um pouco mais do que o esperado.',
    verified: true,
    helpfulCount: 5,
  },
  {
    id: '3',
    author: 'Ana Costa',
    rating: 3,
    date: '05/01/2026',
    comment: 'Produto ok, nada excepcional. Cumpre o básico.',
    verified: false,
    helpfulCount: 2,
  },
];

export const Default: Story = {
  args: {
    averageRating: 4.3,
    totalReviews: 250,
    distribution,
    reviews,
    onHelpful: (id) => alert(`Útil: ${id}`),
  },
};

export const AvaliacaoAlta: Story = {
  args: {
    averageRating: 4.9,
    totalReviews: 1200,
    distribution: [
      { stars: 5, count: 950 },
      { stars: 4, count: 200 },
      { stars: 3, count: 30 },
      { stars: 2, count: 15 },
      { stars: 1, count: 5 },
    ],
    reviews: reviews.slice(0, 1),
  },
};

export const Loading: Story = {
  args: {
    averageRating: 0,
    totalReviews: 0,
    distribution: [],
    reviews: [],
    loading: true,
  },
};
