import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { VendorProfileBox } from './VendorProfileBox';

const meta: Meta<typeof VendorProfileBox> = {
  title: 'Organisms/VendorProfileBox',
  component: VendorProfileBox,
  tags: ['autodocs'],
  decorators: [(Story) => <div style={{ maxWidth: 400 }}><Story /></div>],
  argTypes: {
    verified: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof VendorProfileBox>;

const otherProducts = [
  { id: '1', title: 'Camiseta Premium', image: 'https://picsum.photos/120/120?random=10', price: 89.90 },
  { id: '2', title: 'Calça Jogger', image: 'https://picsum.photos/120/120?random=11', price: 129.90 },
  { id: '3', title: 'Tênis Sport', image: 'https://picsum.photos/120/120?random=12', price: 249.90 },
];

export const Default: Story = {
  args: {
    name: 'Loja TechStyle',
    avatar: 'https://i.pravatar.cc/80?img=8',
    description: 'Especializada em moda e acessórios de alta qualidade. Entrega para todo o Brasil.',
    rating: 4.8,
    totalReviews: 1243,
    totalSales: 5800,
    responseTime: '< 1 hora',
    memberSince: 'Jan 2022',
    verified: true,
    location: 'São Paulo, SP',
    otherProducts,
    onViewStore: () => alert('Ver loja'),
    onContactVendor: () => alert('Contatar vendedor'),
    onProductClick: (id) => alert(`Produto: ${id}`),
  },
};

export const SemVerificacao: Story = {
  args: {
    name: 'Bazar do João',
    avatar: 'https://i.pravatar.cc/80?img=12',
    description: 'Produtos variados com preços acessíveis.',
    rating: 3.9,
    totalReviews: 87,
    totalSales: 320,
    memberSince: 'Set 2024',
    verified: false,
  },
};

export const ComProdutos: Story = {
  args: {
    name: 'Fashion Store BR',
    avatar: 'https://i.pravatar.cc/80?img=5',
    description: 'Sua loja de moda favorita!',
    rating: 4.5,
    totalReviews: 560,
    totalSales: 2100,
    responseTime: '< 2 horas',
    memberSince: 'Mar 2023',
    verified: true,
    location: 'Rio de Janeiro, RJ',
    otherProducts,
    onProductClick: (id) => alert(`Clicou no produto: ${id}`),
  },
};

export const Loading: Story = {
  args: {
    name: '',
    avatar: '',
    rating: 0,
    totalReviews: 0,
    totalSales: 0,
    loading: true,
  },
};
