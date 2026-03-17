import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Footer } from './Footer';

const meta: Meta<typeof Footer> = {
  title: 'Organisms/Footer',
  component: Footer,
  tags: ['autodocs'],
  parameters: { layout: 'fullscreen' },
  argTypes: {
    newsletter: { control: 'boolean' },
    copyright: { control: 'text' },
  },
};

export default meta;
type Story = StoryObj<typeof Footer>;

const defaultColumns = [
  {
    title: 'Produto',
    links: [
      { label: 'Recursos', href: '/recursos' },
      { label: 'Preços', href: '/precos' },
      { label: 'Integrações', href: '/integracoes' },
      { label: 'API', href: '/api' },
    ],
  },
  {
    title: 'Empresa',
    links: [
      { label: 'Sobre', href: '/sobre' },
      { label: 'Blog', href: '/blog' },
      { label: 'Carreiras', href: '/carreiras' },
      { label: 'Contato', href: '/contato' },
    ],
  },
  {
    title: 'Suporte',
    links: [
      { label: 'Central de Ajuda', href: '/ajuda' },
      { label: 'Documentação', href: '/docs' },
      { label: 'Status', href: '/status' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacidade', href: '/privacidade' },
      { label: 'Termos', href: '/termos' },
      { label: 'Licenças', href: '/licencas' },
    ],
  },
];

const socials = [
  { label: 'Twitter', href: 'https://twitter.com', icon: <span>𝕏</span> },
  { label: 'GitHub', href: 'https://github.com', icon: <span>⌨</span> },
  { label: 'LinkedIn', href: 'https://linkedin.com', icon: <span>in</span> },
];

export const Default: Story = {
  args: {
    brand: { name: 'Acme Inc', description: 'Construindo o futuro do e-commerce.' },
    columns: defaultColumns,
    socials,
    copyright: '© 2026 Acme Inc. Todos os direitos reservados.',
  },
};

export const ComNewsletter: Story = {
  args: {
    brand: { name: 'Marketplace', description: 'A melhor plataforma de marketplace.' },
    columns: defaultColumns.slice(0, 2),
    socials,
    copyright: '© 2026 Marketplace.',
    newsletter: true,
  },
};

export const Minimalista: Story = {
  args: {
    copyright: '© 2026 Empresa Ltda.',
    socials,
  },
};
