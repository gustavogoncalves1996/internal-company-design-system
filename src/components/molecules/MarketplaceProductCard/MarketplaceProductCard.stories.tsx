import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MarketplaceProductCard } from './MarketplaceProductCard';

const meta: Meta<typeof MarketplaceProductCard> = {
  title: 'Molecules/MarketplaceProductCard',
  component: MarketplaceProductCard,
  tags: ['autodocs'],
  argTypes: {
    stock: { control: 'select', options: ['in-stock', 'low-stock', 'out-of-stock'] },
    loading: { control: 'boolean' },
    favorited: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof MarketplaceProductCard>;

export const Default: Story = {
  args: {
    image: 'https://picsum.photos/400/400',
    title: 'Tênis Running Pro Max',
    price: 'R$ 399,90',
    originalPrice: 'R$ 499,90',
    discountBadge: '-20%',
    stock: 'in-stock',
    rating: 4.5,
    reviewCount: 128,
    seller: 'Nike Store',
    onAddToCart: () => alert('Adicionado!'),
  },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
};

export const EstoqueBaixo: Story = {
  args: {
    image: 'https://picsum.photos/400/401',
    title: 'Fone Bluetooth Premium',
    price: 'R$ 189,90',
    stock: 'low-stock',
    rating: 4.2,
    reviewCount: 56,
  },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
};

export const Esgotado: Story = {
  args: {
    image: 'https://picsum.photos/400/402',
    title: 'Smartwatch Ultra',
    price: 'R$ 1.299,00',
    stock: 'out-of-stock',
    rating: 4.8,
    reviewCount: 312,
  },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
};

export const Favoritado: Story = {
  args: {
    image: 'https://picsum.photos/400/403',
    title: 'Mochila Urbana',
    price: 'R$ 149,90',
    favorited: true,
    rating: 4.1,
    reviewCount: 45,
    onToggleFavorite: () => alert('Toggle favorito'),
  },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
};

export const Loading: Story = {
  args: {
    image: '',
    title: '',
    price: '',
    loading: true,
  },
  decorators: [(Story) => <div style={{ maxWidth: 320 }}><Story /></div>],
};
