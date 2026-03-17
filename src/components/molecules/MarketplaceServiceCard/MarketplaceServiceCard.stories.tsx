import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { MarketplaceServiceCard } from './MarketplaceServiceCard';

const meta: Meta<typeof MarketplaceServiceCard> = {
  title: 'Molecules/MarketplaceServiceCard',
  component: MarketplaceServiceCard,
  tags: ['autodocs'],
  argTypes: {
    loading: { control: 'boolean' },
    verified: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof MarketplaceServiceCard>;

export const Default: Story = {
  args: {
    avatar: 'https://i.pravatar.cc/100?img=12',
    providerName: 'Maria Silva',
    providerTitle: 'Designer UX/UI',
    title: 'Redesign de Interface Completo',
    description: 'Redesign completo do app com pesquisa de usuário, wireframes e protótipos interativos.',
    price: 'R$ 150,00',
    priceUnit: 'por hora',
    rating: 4.9,
    reviewCount: 87,
    duration: '2 semanas',
    verified: true,
    onBook: () => alert('Reservar!'),
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
};

export const SemVerificacao: Story = {
  args: {
    avatar: 'https://i.pravatar.cc/100?img=15',
    providerName: 'João Santos',
    providerTitle: 'Desenvolvedor Full-Stack',
    title: 'Desenvolvimento de API REST',
    price: 'R$ 200,00',
    priceUnit: 'por hora',
    rating: 4.3,
    reviewCount: 23,
    verified: false,
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
};

export const Loading: Story = {
  args: {
    avatar: '',
    providerName: '',
    title: '',
    price: '',
    loading: true,
  },
  decorators: [(Story) => <div style={{ maxWidth: 360 }}><Story /></div>],
};
