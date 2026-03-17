import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { BarChart, LineChart, PieChart, StatCard } from './Chart';

const meta: Meta = {
  title: 'Organisms/Chart',
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj;

const barData = [
  { label: 'Jan', value: 120 },
  { label: 'Fev', value: 200 },
  { label: 'Mar', value: 150 },
  { label: 'Abr', value: 280 },
  { label: 'Mai', value: 220 },
  { label: 'Jun', value: 310 },
];

const pieData = [
  { label: 'Eletrônicos', value: 35, color: '#6366F1' },
  { label: 'Moda', value: 25, color: '#14B8A6' },
  { label: 'Casa', value: 20, color: '#F97316' },
  { label: 'Esportes', value: 12, color: '#EAB308' },
  { label: 'Outros', value: 8, color: '#A1A1AA' },
];

export const GraficoDeBarras: Story = {
  render: () => (
    <div style={{ maxWidth: 600 }}>
      <BarChart data={barData} height={250} showValues showLabels animate />
    </div>
  ),
};

export const BarrasHorizontais: Story = {
  render: () => (
    <div style={{ maxWidth: 600 }}>
      <BarChart data={barData} height={300} horizontal showValues showLabels />
    </div>
  ),
};

export const GraficoDeLinha: Story = {
  render: () => (
    <div style={{ maxWidth: 600 }}>
      <LineChart data={barData} height={250} showDots showArea animate />
    </div>
  ),
};

export const GraficoDePizza: Story = {
  render: () => (
    <div style={{ maxWidth: 400 }}>
      <PieChart data={pieData} size={280} showLabels showLegend animate />
    </div>
  ),
};

export const Donut: Story = {
  render: () => (
    <div style={{ maxWidth: 400 }}>
      <PieChart data={pieData} size={280} donut showLegend animate />
    </div>
  ),
};

export const CardDeEstatistica: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 16, maxWidth: 900 }}>
      <StatCard title="Receita" value="R$ 45.890" change={12.5} changeLabel="vs mês anterior" icon={<span>💰</span>} />
      <StatCard title="Pedidos" value="856" change={-3.2} changeLabel="vs mês anterior" icon={<span>📦</span>} />
      <StatCard title="Clientes" value="2.431" change={8.1} changeLabel="novos este mês" icon={<span>👥</span>} />
      <StatCard title="Avaliação" value="4.8" changeLabel="média geral" icon={<span>⭐</span>} />
    </div>
  ),
};
