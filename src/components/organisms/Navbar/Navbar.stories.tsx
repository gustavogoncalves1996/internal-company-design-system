import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Navbar } from './Navbar';
import { Button } from '../../atoms/Button';

const meta: Meta<typeof Navbar> = {
  title: 'Organisms/Navbar',
  component: Navbar,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    sticky: { control: 'boolean' },
    transparent: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Navbar>;

const defaultItems = [
  { label: 'Produtos', href: '/produtos' },
  {
    label: 'Soluções',
    children: [
      { label: 'Enterprise', href: '/enterprise', description: 'Para grandes empresas' },
      { label: 'Startup', href: '/startup', description: 'Para startups' },
      { label: 'Freelancer', href: '/freelancer', description: 'Para profissionais' },
    ],
  },
  { label: 'Preços', href: '/precos' },
  { label: 'Sobre', href: '/sobre' },
];

export const Default: Story = {
  args: {
    brand: { name: 'Acme Inc', href: '/' },
    items: defaultItems,
    actions: <Button variant="primary" size="sm">Começar</Button>,
  },
};

export const ComLogo: Story = {
  args: {
    brand: { name: 'Marketplace', logo: 'https://via.placeholder.com/32', href: '/' },
    items: defaultItems,
    actions: <Button variant="primary" size="sm">Entrar</Button>,
  },
};

export const Transparente: Story = {
  args: {
    brand: { name: 'Acme Inc', href: '/' },
    items: defaultItems,
    transparent: true,
    actions: <Button variant="outline" size="sm">Login</Button>,
  },
  decorators: [(Story) => (
    <div style={{ background: 'linear-gradient(135deg, #6366F1, #8B5CF6)', minHeight: 300, paddingTop: 0 }}>
      <Story />
      <div style={{ padding: '80px 40px', color: '#fff' }}>
        <h1>Hero Section</h1>
        <p>Conteúdo sobre o fundo gradiente.</p>
      </div>
    </div>
  )],
};

export const SemSticky: Story = {
  args: {
    brand: { name: 'Acme Inc', href: '/' },
    items: defaultItems.slice(0, 2),
    sticky: false,
  },
};
