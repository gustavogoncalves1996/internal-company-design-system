import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { ProductGallery } from './ProductGallery';

const meta: Meta<typeof ProductGallery> = {
  title: 'Organisms/ProductGallery',
  component: ProductGallery,
  tags: ['autodocs'],
  argTypes: {
    zoomEnabled: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
};

export default meta;
type Story = StoryObj<typeof ProductGallery>;

const media = [
  { id: '1', type: 'image' as const, src: 'https://picsum.photos/800/800?random=1', alt: 'Frente' },
  { id: '2', type: 'image' as const, src: 'https://picsum.photos/800/800?random=2', alt: 'Lateral' },
  { id: '3', type: 'image' as const, src: 'https://picsum.photos/800/800?random=3', alt: 'Traseira' },
  { id: '4', type: 'image' as const, src: 'https://picsum.photos/800/800?random=4', alt: 'Detalhe' },
];

export const Default: Story = {
  args: { media },
  decorators: [(Story) => <div style={{ maxWidth: 600 }}><Story /></div>],
};

export const SemZoom: Story = {
  args: { media, zoomEnabled: false },
  decorators: [(Story) => <div style={{ maxWidth: 600 }}><Story /></div>],
};

export const Loading: Story = {
  args: { media: [], loading: true },
  decorators: [(Story) => <div style={{ maxWidth: 600 }}><Story /></div>],
};

export const ImagemUnica: Story = {
  args: { media: [media[0]] },
  decorators: [(Story) => <div style={{ maxWidth: 600 }}><Story /></div>],
};
