import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { Card, BlogCard, ProductCard, InfoCard } from './Card';
import { Button } from '../../atoms/Button';

const meta: Meta<typeof Card> = {
  title: 'Molecules/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    variant: { control: 'select', options: ['flat', 'outlined', 'elevated'] },
    hoverable: { control: 'boolean' },
    fullWidth: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: { variant: 'elevated' },
  render: (args) => (
    <Card {...args} style={{ maxWidth: 360 }}>
      <Card.Header title="Título do Card" subtitle="Subtítulo descritivo" />
      <Card.Body>
        <p>Conteúdo do card com informações detalhadas sobre o item.</p>
      </Card.Body>
      <Card.Footer>
        <Button variant="primary" size="sm">Ação</Button>
      </Card.Footer>
    </Card>
  ),
};

export const Flat: Story = {
  render: () => (
    <Card variant="flat" style={{ maxWidth: 360 }}>
      <Card.Header title="Card Flat" />
      <Card.Body><p>Sem sombra, fundo neutro.</p></Card.Body>
    </Card>
  ),
};

export const Outlined: Story = {
  render: () => (
    <Card variant="outlined" style={{ maxWidth: 360 }}>
      <Card.Header title="Card Outlined" />
      <Card.Body><p>Borda visível, sem sombra.</p></Card.Body>
    </Card>
  ),
};

export const Hoverable: Story = {
  render: () => (
    <Card variant="elevated" hoverable style={{ maxWidth: 360 }}>
      <Card.Header title="Card Hoverable" subtitle="Passe o mouse para ver o efeito" />
      <Card.Body><p>Efeito de elevação ao passar o mouse.</p></Card.Body>
    </Card>
  ),
};

export const ComImagem: Story = {
  render: () => (
    <Card variant="elevated" style={{ maxWidth: 360 }}>
      <Card.Image src="https://picsum.photos/400/200" alt="Imagem placeholder" />
      <Card.Header title="Card com Imagem" subtitle="Foto ilustrativa" />
      <Card.Body><p>Conteúdo abaixo da imagem.</p></Card.Body>
    </Card>
  ),
};

export const BlogCardStory: Story = {
  name: 'Blog Card',
  render: () => (
    <BlogCard
      image="https://picsum.photos/400/220"
      title="Como Escalar Design Systems"
      excerpt="Um mergulho profundo em estratégias de componentização e governança de tokens..."
      author="João Silva"
      date="Mar 2026"
    />
  ),
};

export const ProductCardStory: Story = {
  name: 'Product Card',
  render: () => (
    <ProductCard
      image="https://picsum.photos/400/300"
      title="Tênis Running Pro"
      price="R$ 399,90"
      originalPrice="R$ 499,90"
      rating={4.5}
    />
  ),
};

export const InfoCardStory: Story = {
  name: 'Info Card',
  render: () => (
    <InfoCard
      title="Entrega Rápida"
      description="Receba seu pedido em até 24 horas nas principais capitais."
      icon={<span style={{ fontSize: 24 }}>🚚</span>}
    />
  ),
};
