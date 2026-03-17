import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Tabs } from './Tabs';

const meta: Meta<typeof Tabs> = {
  title: 'Molecules/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['underline', 'pills', 'enclosed'] },
    fullWidth: { control: 'boolean' },
    defaultIndex: { control: 'number' },
  },
};

export default meta;
type Story = StoryObj<typeof Tabs>;

const sampleTabs = [
  { label: 'Visão Geral', content: <p>Conteúdo da visão geral do produto.</p> },
  { label: 'Especificações', content: <p>Detalhes técnicos e especificações.</p> },
  { label: 'Avaliações', content: <p>Avaliações dos clientes.</p> },
];

export const Underline: Story = {
  args: { tabs: sampleTabs, variant: 'underline' },
};

export const Pills: Story = {
  args: { tabs: sampleTabs, variant: 'pills' },
};

export const Enclosed: Story = {
  args: { tabs: sampleTabs, variant: 'enclosed' },
};

export const FullWidth: Story = {
  args: { tabs: sampleTabs, fullWidth: true },
};

export const ComBadge: Story = {
  args: {
    tabs: [
      { label: 'Mensagens', content: <p>Suas mensagens.</p>, badge: '3' },
      { label: 'Notificações', content: <p>Suas notificações.</p>, badge: '12' },
      { label: 'Configurações', content: <p>Configurações da conta.</p> },
    ],
  },
};

export const ComDesabilitado: Story = {
  args: {
    tabs: [
      { label: 'Ativa', content: <p>Tab ativa.</p> },
      { label: 'Desabilitada', content: <p>Conteúdo.</p>, disabled: true },
      { label: 'Outra ativa', content: <p>Outra tab.</p> },
    ],
  },
};
