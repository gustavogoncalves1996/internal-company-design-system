import type { Meta, StoryObj } from '@storybook/react';
import { Breadcrumbs } from './Breadcrumbs';

const meta: Meta<typeof Breadcrumbs> = {
  title: 'Molecules/Breadcrumbs',
  component: Breadcrumbs,
  tags: ['autodocs'],
  argTypes: {
    separator: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Breadcrumbs>;

export const Default: Story = {
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Produtos', href: '/produtos' },
      { label: 'Eletrônicos', href: '/produtos/eletronicos' },
      { label: 'Smartphone X Pro' },
    ],
  },
};

export const SeparadorCustom: Story = {
  args: {
    items: [
      { label: 'Home', href: '/' },
      { label: 'Categoria', href: '/categoria' },
      { label: 'Item atual' },
    ],
    separator: '›',
  },
};

export const ComSeta: Story = {
  args: {
    items: [
      { label: 'Início', href: '/' },
      { label: 'Painel', href: '/painel' },
      { label: 'Configurações' },
    ],
    separator: '→',
  },
};

export const DoisItens: Story = {
  args: {
    items: [
      { label: 'Voltar', href: '/' },
      { label: 'Página atual' },
    ],
  },
};
