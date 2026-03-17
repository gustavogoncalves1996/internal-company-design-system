import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Statistic } from './Statistic';

const meta: Meta<typeof Statistic> = {
  title: 'Molecules/Statistic',
  component: Statistic,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text' },
    value: { control: 'text' },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
};

export default meta;
type Story = StoryObj<typeof Statistic>;

export const Default: Story = {
  args: { label: 'Vendas Totais', value: '1.234' },
};

export const ComPrefixo: Story = {
  args: { label: 'Receita', value: '45.890', prefix: 'R$' },
};

export const ComSufixo: Story = {
  args: { label: 'Usuários', value: '12.5', suffix: 'mil' },
};

export const TendenciaSubindo: Story = {
  args: {
    label: 'Vendas do mês',
    value: '3.456',
    prefix: 'R$',
    trend: { value: 12.5, direction: 'up' as const },
  },
};

export const TendenciaDescendo: Story = {
  args: {
    label: 'Cancelamentos',
    value: '23',
    trend: { value: 8.3, direction: 'down' as const },
  },
};

export const Pequeno: Story = {
  args: { label: 'Itens', value: '42', size: 'sm' },
};

export const Grande: Story = {
  args: { label: 'Total de clientes', value: '89.432', size: 'lg' },
};

export const GridDeEstatisticas: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 16 }}>
      <Statistic label="Vendas" value="1.234" prefix="R$" trend={{ value: 12, direction: 'up' }} />
      <Statistic label="Pedidos" value="856" trend={{ value: 5, direction: 'up' }} />
      <Statistic label="Clientes" value="432" trend={{ value: 3, direction: 'down' }} />
      <Statistic label="Avaliação" value="4.8" suffix="/ 5" />
    </div>
  ),
};
