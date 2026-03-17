import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Accordion } from './Accordion';

const meta: Meta<typeof Accordion> = {
  title: 'Molecules/Accordion',
  component: Accordion,
  tags: ['autodocs'],
  argTypes: {
    allowMultiple: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Accordion>;

const faqItems = [
  { title: 'O que é o Design System?', content: 'É uma coleção de componentes reutilizáveis com padrões consistentes para construir interfaces.' },
  { title: 'Como instalar?', content: 'Execute npm install @company/design-system e importe os componentes necessários.' },
  { title: 'Suporta dark mode?', content: 'Sim! O sistema de temas inclui paletas para modo claro e escuro automaticamente.' },
  { title: 'Posso customizar os temas?', content: 'Com certeza. Use o MultiTenantProvider para injetar suas próprias paletas de cores e tokens.' },
];

export const Default: Story = {
  args: { items: faqItems },
};

export const MultiploAberto: Story = {
  args: { items: faqItems, allowMultiple: true },
};

export const ComItemAberto: Story = {
  args: { items: faqItems, defaultOpenIndex: [0] },
};

export const ComItemDesabilitado: Story = {
  args: {
    items: [
      ...faqItems,
      { title: 'Recurso em breve (desabilitado)', content: 'Em desenvolvimento.', disabled: true },
    ],
  },
};
